import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 border-t border-gray-700 text-gray-300 px-6 py-10 ">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Brand Section */}
                <div className="text-center md:text-left">
                    <h3 className="text-xl font-bold text-white">NoteMaster</h3>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                        Build. Secure. Launch. <br />
                        Web & Cybersecurity Solutions.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
                    <Link to="/" className="hover:text-purple-400 transition">Home</Link>
                    <Link to="/about" className="hover:text-purple-400 transition">About</Link>
                    <Link to="/profile" className="hover:text-purple-400 transition">Contact</Link>
                </div>

                {/* Contact / Social */}
                <div className="text-center md:text-left">
                    <p className="text-sm mb-3">
                        Email:
                        <a
                            href="mailto:simanchalasgd2005@gmail.com"
                            className="block mt-1 hover:text-pink-400 transition break-all"
                        >
                            simanchalasgd2005@gmail.com
                        </a>
                    </p>

                    <div className="flex justify-center md:justify-start gap-5 text-2xl">
                        <a
                            href="https://www.instagram.com/smart__boy__simanchala/"
                            className="hover:text-blue-500 transition"
                        >
                            🌐
                        </a>
                        <a href="#" className="hover:text-pink-500 transition">
                            📷
                        </a>
                        <a
                            href="https://x.com/i/flow/login"
                            className="hover:text-blue-300 transition"
                        >
                            🐦
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Copy */}
            <div className="mt-10 text-center text-sm text-gray-500">
                © {year} Simanchala Sahu. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
