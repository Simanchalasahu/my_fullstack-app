import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateNotes() {
    const [formData, setFormData] = useState({ title: "", data: "" });

    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.title || !formData.data) {
            return toast.error("Provide All Inputs")
        }
        const token = localStorage.getItem("token")
        try {
            const res = await axios.post("http://localhost:8000/api/v1/note/create", { ...formData }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success(res?.data?.message)
            setFormData({ title: "", data: "" })
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
        }
    }

    return (
        <div className="max-w-xl mx-auto px-4 py-6 sm:py-10">
            <h2 className="text-xl sm:text-2xl font-bold mb-4">
                Create New Note
            </h2>

            <input
                className="w-full border rounded p-3 mb-4 text-base"
                placeholder="Title"
                onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                }
                value={formData.title}
                required
            />

            <textarea
                className="w-full border rounded p-3 mb-4 text-base"
                rows="5"
                placeholder="Description"
                onChange={(e) =>
                    setFormData({ ...formData, data: e.target.value })
                }
                value={formData.data}
                required
            />

            <button
                className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-3 rounded text-base font-medium"
                onClick={handleSubmit}
            >
                Save
            </button>
        </div>
    );
}
