import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import toast from "react-hot-toast";
export default function Login() {
    const [formData, setFormData] = useState({ email: "", password: "" })
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    async function handleSubmit(e) {
        e.preventDefault();
        if (!formData.email || !formData.password) {
            return toast.error("Please give all the inputs")
        }
        try {
            const res = await axios.post("http://localhost:8000/api/v1/user/login", { ...formData })
            toast.success(res?.data?.message);
            localStorage.setItem("token", res.data.token)
            setFormData({ email: "", password: '' })
            navigate("/")
        } catch (error) {
            return toast.error(error?.response?.data?.message)
            // console.log(error?.response?.data?.message)
        }
        }
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <h2 className="text-3xl font-bold text-center text-slate-800 mb-6">
                    Login
                </h2>

                <form action="" className="relative">
                    <input type="email"
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Email"
                        required
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />

                    <input
                        type={showPassword ? "text" : "password"}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Password"
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>

                    <button onClick={handleSubmit} className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition">
                        Login
                    </button>
                </form>

                <div className="flex justify-between mt-4 text-sm">
                    <Link to="/forgot-password" className="text-indigo-600 hover:underline">
                        Forgot Password?
                    </Link>
                    <div className="flex flex-row justify-between">
                        <p>Don't have an account?</p>
                        <Link to="/signup" className="text-indigo-600 hover:underline ms-1">
                            Signup
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
}
