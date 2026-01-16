import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast"
export default function Profile() {
    const [data, setData] = useState({});
    const [editProfile, setEditProfile] = useState(false);
    const [formData, setFormData] = useState({});

    async function fetchData() {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get("http://localhost:8000/api/v1/user", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setData(res?.data?.user);
            setFormData(res?.data?.user); // preload edit form
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            return toast.error(error?.response?.data?.message)
        }
    }
    useEffect(() => {
        fetchData();
    }, []);
    async function handleEdit() {
        const token = localStorage.getItem("token");
        console.log(token)
        try {
            const res = await axios.patch("http://localhost:8000/api/v1/user/editProfile", { ...formData }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            toast.success(res?.data?.message)
            setEditProfile(false)
            fetchData();
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
        }
    }

    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <h2 className="text-3xl font-bold text-slate-800 mb-8">
                My Profile
            </h2>

            <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row gap-6">

                {/* Profile Image */}
                <div className="flex justify-center md:justify-start">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 flex items-center justify-center text-white text-4xl font-bold">
                        {data?.name?.charAt(0)}
                    </div>
                </div>

                {/* Profile Details */}
                <div className="flex-1">
                    {!editProfile ? (
                        <>
                            <h3 className="text-xl font-semibold text-slate-800">
                                {data.name}
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <p className="text-sm text-slate-500">Email</p>
                                    <p className="font-medium">{data.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Gender</p>
                                    <p className="font-medium">{data.gender}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Phone</p>
                                    <p className="font-medium">+91 {data.number}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Date of Birth</p>
                                    <p className="font-medium">{data.dob}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500">Address</p>
                                    <p className="font-medium">{data.address}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setEditProfile(true)}
                                className="mt-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-2 rounded-lg font-semibold"
                            >
                                Edit Profile
                            </button>
                        </>
                    ) : (
                        /* EDIT PROFILE FORM */
                        <form className="space-y-4">
                            <input
                                type="text"
                                className="w-full border rounded-lg px-4 py-2"
                                value={formData.name || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                placeholder="Name"
                            />

                            <select
                                className="w-full border rounded-lg px-4 py-2"
                                value={formData.gender || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, gender: e.target.value })
                                }
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Others">Others</option>
                            </select>

                            <input
                                type="number"
                                className="w-full border rounded-lg px-4 py-2"
                                value={formData.number || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, number: e.target.value })
                                }
                                placeholder="Phone"
                            />

                            <input
                                type="date"
                                className="w-full border rounded-lg px-4 py-2"
                                value={formData.dob || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, dob: e.target.value })
                                }
                            />

                            <input
                                type="text"
                                className="w-full border rounded-lg px-4 py-2"
                                value={formData.address || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, address: e.target.value })
                                }
                                placeholder="Address"
                            />

                            <div className="flex gap-4">
                                <button onClick={handleEdit}
                                    type="button"
                                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold"
                                >
                                    Save
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEditProfile(false)}
                                    className="border px-6 py-2 rounded-lg font-semibold"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
