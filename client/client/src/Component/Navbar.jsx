import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-slate-900 dark:to-slate-800 text-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

                {/* Brand */}
                <Link className="text-xl font-bold" to="/">NoteMaster</Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6 font-medium">
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/create-notes">Create Notes</Link>
                    <Link to="/profile">Profile</Link>
                    <Link to="/about">About</Link>

                    {/* <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="bg-white dark:bg-slate-700 text-slate-800 dark:text-white px-3 py-1 rounded-lg text-sm"
                    >
                        {darkMode ? "☀ Light" : "🌙 Dark"}
                    </button> */}

                    <Link
                        to="/login"
                        className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg font-semibold"
                    >
                        Login
                    </Link>

                    <Link
                        to="/signup"
                        className="border border-white px-4 py-1.5 rounded-lg font-semibold"
                    >
                        Signup
                    </Link>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-3xl"
                >
                    ☰
                </button>
            </div>

            {/* ✅ FIXED MOBILE MENU */}
            {menuOpen && (
                <div className="md:hidden bg-white dark:bg-slate-900 text-slate-800 dark:text-white px-6 py-6 shadow-lg">

                    {/* Links */}
                    <div className="flex flex-col gap-4 text-lg font-medium">
                        <Link onClick={() => setMenuOpen(false)} to="/">Dashboard</Link>
                        <Link onClick={() => setMenuOpen(false)} to="/create-notes">Create Notes</Link>
                        <Link onClick={() => setMenuOpen(false)} to="/profile">Profile</Link>
                        <Link onClick={() => setMenuOpen(false)} to="/about">About</Link>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex flex-col gap-3">
                        {/* <button
                            onClick={() => {
                                setDarkMode(!darkMode);
                                setMenuOpen(false);
                            }}
                            className="w-full bg-slate-200 dark:bg-slate-700 py-2 rounded-lg text-center"
                        >
                            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
                        </button> */}

                        <Link
                            onClick={() => setMenuOpen(false)}
                            to="/login"
                            className="w-full text-center bg-indigo-600 text-white py-2 rounded-lg font-semibold"
                        >
                            Login
                        </Link>

                        <Link
                            onClick={() => setMenuOpen(false)}
                            to="/signup"
                            className="w-full text-center border border-slate-300 dark:border-slate-600 py-2 rounded-lg font-semibold"
                        >
                            Signup
                        </Link>
                    </div>

                </div>
            )}
        </nav>
    );
}
