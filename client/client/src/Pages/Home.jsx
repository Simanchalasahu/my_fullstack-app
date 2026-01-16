import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    function handleGetStarted() {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("To know more Do Login")
            return navigate("/login");
        }
        return navigate("/dashboard");
    }

    return (
        <div className="w-full min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-black">

            {/* HERO */}
            <section className="relative flex flex-col items-center justify-center text-center px-5 pt-32 pb-24">

                {/* Glow background */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-20 left-1/2 -translate-x-1/2 
                        w-[300px] h-[300px] sm:w-[420px] sm:h-[420px]
                        bg-indigo-600/20 rounded-full blur-3xl" />
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-6
                    bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400
                    text-transparent bg-clip-text">
                    Your Notes. <br className="sm:hidden" />
                    Organized & Secure.
                </h1>

                <p className="text-slate-300 text-sm sm:text-lg max-w-xl mb-10">
                    Create, edit, and manage your notes in one secure place.
                    Fast, simple, and accessible from anywhere.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <button
                        onClick={handleGetStarted}
                        className="w-full sm:w-auto px-8 py-3 rounded-xl
                        bg-indigo-600 hover:bg-indigo-700
                        text-white font-semibold transition">
                        Get Started
                    </button>

                    <button
                        onClick={handleGetStarted}
                        className="w-full sm:w-auto px-8 py-3 rounded-xl
                        border border-slate-600 text-slate-200
                        hover:bg-slate-800 transition">
                        View My Notes
                    </button>
                </div>
            </section>

            {/* FEATURES */}
            <section className="px-5 pb-24 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Create */}
                <div className="bg-slate-800/70 backdrop-blur
                    border border-indigo-500/30 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-indigo-400 mb-2">
                        ✍️ Create Notes
                    </h3>
                    <p className="text-slate-300 text-sm">
                        Quickly add notes with a clean and distraction-free editor.
                    </p>
                </div>

                {/* Update */}
                <div className="bg-slate-800/70 backdrop-blur
                    border border-purple-500/30 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-purple-400 mb-2">
                        🛠 Edit Anytime
                    </h3>
                    <p className="text-slate-300 text-sm">
                        Update your notes whenever ideas change or evolve.
                    </p>
                </div>

                {/* Delete */}
                <div className="bg-slate-800/70 backdrop-blur
                    border border-pink-500/30 rounded-2xl p-6">
                    <h3 className="text-lg font-semibold text-pink-400 mb-2">
                        🔒 Secure & Manage
                    </h3>
                    <p className="text-slate-300 text-sm">
                        Your notes stay private, secure, and easy to manage.
                    </p>
                </div>

            </section>
        </div>
    );
}

export default Home;
