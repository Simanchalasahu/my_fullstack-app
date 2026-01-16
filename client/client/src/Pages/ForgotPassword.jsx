import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom"

export default function ForgotPassword() {
    const [otpSent, setOtpSent] = useState(false);
    const [timer, setTimer] = useState(30);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("")
    const [password, setPassword] = useState({ password: "", confPassword: "" })
    // UI steps: email → otp → reset
    const [step, setStep] = useState("email");
    const navigate = useNavigate()
    useEffect(() => {
        if (otpSent && timer > 0) {
            const id = setInterval(() => setTimer(t => t - 1), 1000);
            return () => clearInterval(id);
        }
    }, [otpSent, timer]);

    async function handleOtp() {
        if (!email) return toast.error("please provide email");
        try {
            const res = await axios.post(
                "http://localhost:8000/api/v1/otp/createOtp",
                { email }
            );
            toast.success(res?.data?.message);
            setOtpSent(true);
            setTimer(30);
            setStep("otp");
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message);
        }
    }

    async function handleVerifyOtp() {
        if (!otp) {
            return toast.error("please provide otp")
        }
        try {
            const res = await axios.post("http://localhost:8000/api/v1/otp/verify", { email, otp })
            toast.success(res?.data?.message);
            setStep("reset");
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            toast.error(error?.response?.data?.message)
        }
    }

    async function handleResendOtp() {
        try {
            const res = await axios.post("http://localhost:8000/api/v1/otp/resendOtp", { email })
            toast.success(res?.data?.message);
            setTimer(30);
            setStep("otp");
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            return toast.error(error?.response?.data?.message)
        }

    }
    async function handleChangePassword() {
        if (!password.password || !password.confPassword) {
            return toast.error("Please Provide Your Input Fields")
        }
        try {
            const res = await axios.patch("http://localhost:8000/api/v1/otp/changePassword", { email, ...password })
            toast.success(res?.data?.message)
            navigate("/login")
        } catch (error) {
            if (error?.response?.status == 403) {
                localStorage.removeItem("token")
            }
            return toast.error(error?.response?.data?.message)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

                <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
                    Forgot Password
                </h2>

                {/* EMAIL */}
                {step === "email" && (
                    <div className="flex flex-col items-center">
                        <input
                            className="w-full border rounded-lg px-4 py-2 mb-4 text-sm sm:text-base"
                            placeholder="Email"
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                        />

                        <button
                            onClick={handleOtp}
                            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white py-2 rounded-lg font-semibold"
                        >
                            Send OTP
                        </button>
                        <Link className="text-blue-600 my-2" to={"/login"}>Back To Login ➡️</Link>
                    </div>
                )}

                {/* OTP VERIFY */}
                {step === "otp" && (
                    <>
                        <input
                            className="w-full border rounded-lg px-4 py-2 mb-4 text-sm sm:text-base"
                            placeholder="Enter OTP"
                            required
                            onChange={(e) => setOtp(e.target.value)}
                            value={otp}
                        />

                        <button
                            onClick={handleVerifyOtp}
                            className="w-full bg-indigo-600 text-white py-2 rounded-lg"
                        >
                            Verify OTP
                        </button>
                        <button
                            disabled={timer > 0}
                            onClick={handleResendOtp}
                            className={`w-full text-sm ${timer > 0
                                ? "text-gray-400"
                                : "text-indigo-600 font-medium"
                                }`}
                        >
                            {timer > 0
                                ? `Resend OTP in ${timer}s`
                                : "Resend OTP"}
                        </button>
                    </>
                )}

                {/* RESET PASSWORD */}
                {step === "reset" && (
                    <>
                        <input
                            type="text"
                            className="w-full border rounded-lg px-4 py-2 mb-3 text-sm sm:text-base"
                            placeholder="New Password"
                            required
                            onChange={(e) => setPassword({ ...password, password: e.target.value })}
                            value={password.password}
                        />

                        <input
                            type="password"
                            className="w-full border rounded-lg px-4 py-2 mb-4 text-sm sm:text-base"
                            placeholder="Confirm Password"
                            required
                            onChange={(e) => setPassword({ ...password, confPassword: e.target.value })}
                            value={password.confPassword}
                        />

                        <button onClick={handleChangePassword} className="w-full bg-indigo-600 text-white py-2 rounded-lg mb-3">
                            Reset Password
                        </button>
                    </>
                )}

            </div>
        </div>
    );
}
