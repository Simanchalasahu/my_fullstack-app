import { data, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import checkPassword from "../utils/passwordCheck";
import axios from "axios"
export default function Signup() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        Fname: "",
        Lname: "",
        number: "",
        dob: "",
        address: "",
        gender: ""
    });

    const [pwdCheck, setPwdCheck] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    async function handleSubmit(e) {
        e.preventDefault();
        console.log(formData)
        if (
            formData.Fname == "" ||
            formData.Lname == "" ||
            formData.password == "" ||
            formData.email == "" ||
            formData.number == "" ||
            formData.dob == "" ||
            formData.address == "" ||
            formData.gender == ""
        ) {
            return toast.error("Please give all the input fields");
        }
        if (formData.number.length < 10 || formData.number.length > 10) {
            return toast.error("Invalid Number");
        }
        const name = formData.Fname + " " + formData.Lname;
        try {
            const res = await axios.post("http://localhost:8000/api/v1/user/signup", { ...formData, name })
            toast.success(res?.data?.message)
            navigate("/login")
            setFormData({
                email: "",
                password: "",
                Fname: "",
                Lname: "",
                number: "",
                dob: "",
                address: "",
                gender: ""
            })
        } catch (error) {
            return toast.error(error?.response?.data?.message)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-center text-slate-800 mb-6">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit}>
                    {/* First Name & Last Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="First Name"
                            type="text"
                            required
                            onChange={(e) =>
                                setFormData({ ...formData, Fname: e.target.value })
                            }
                        />

                        <input
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="Last Name"
                            type="text"
                            required
                            onChange={(e) =>
                                setFormData({ ...formData, Lname: e.target.value })
                            }
                        />
                    </div>

                    <input
                        className="w-full border rounded-lg px-4 py-2 mb-4"
                        placeholder="Email"
                        type="email"
                        required
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                    />

                    {/* Password with Show / Hide (STYLE FIXED) */}
                    <div className="relative mb-1">
                        <input
                            type={showPassword ? "text" : "password"}
                            className="w-full border rounded-lg px-4 py-2 pr-16"
                            placeholder="Password"
                            required
                            onChange={(e) => {
                                const value = e.target.value;
                                setFormData({ ...formData, password: value });
                                checkPassword(value, setPwdCheck);
                            }}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-indigo-600 font-medium"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    {!pwdCheck ? (
                        <p className="text-center text-red-700 mb-3">
                            * Please Give A Strong Password
                        </p>
                    ) : (
                        <p className="text-center text-green-700 mb-3">
                            * Your password is a Strong Password
                        </p>
                    )}

                    <input
                        className="w-full border rounded-lg px-4 py-2 mb-4"
                        placeholder="Number"
                        type="number"
                        required
                        onChange={(e) =>
                            setFormData({ ...formData, number: e.target.value })
                        }
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input
                            className="w-full border rounded-lg px-4 py-2 mb-4"
                            placeholder="Dob"
                            type="date"
                            required
                            onChange={(e) =>
                                setFormData({ ...formData, dob: e.target.value })
                            }
                        />
                        <select onChange={(e) => setFormData({ ...formData, gender: e.target.value })} name="gen" value={formData.gender} className="w-full border rounded-lg px-4 py-2 mb-4">
                            <option value="" disabled> Gender</option>
                            <option value="Male"> Male</option>
                            <option value="Female"> Female</option>
                            <option value="Others"> Others</option>
                        </select>
                    </div>
                    <input
                        className="w-full border rounded-lg px-4 py-2 mb-4"
                        placeholder="Address"
                        type="text"
                        onChange={(e) =>
                            setFormData({ ...formData, address: e.target.value })
                        }
                    />

                    <button className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-2 rounded-lg font-semibold">
                        Signup
                    </button>
                </form>

                <p className="text-center text-sm mt-4">
                    Already have an account?{" "}
                    <Link to="/login" className="text-indigo-600 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
