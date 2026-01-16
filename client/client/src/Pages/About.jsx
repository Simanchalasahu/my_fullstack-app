export default function About() {
    return (
        <div className="bg-slate-50 min-h-screen py-12 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-800 mb-4">
                        About <span className="text-indigo-600">NoteMaster</span>
                    </h1>
                    <p className="text-slate-600 max-w-3xl mx-auto">
                        NoteMaster is a modern note-taking and productivity platform designed
                        to help users organize their thoughts, tasks, and ideas efficiently.
                    </p>
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">
                            🚀 Our Mission
                        </h3>
                        <p className="text-slate-600">
                            To simplify productivity by providing a clean, fast, and reliable
                            note-taking experience for everyone.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">
                            💡 Why NoteMaster
                        </h3>
                        <p className="text-slate-600">
                            Built with modern technologies like React and Tailwind CSS, ensuring
                            a smooth and responsive user experience.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition">
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">
                            🔒 Secure & Scalable
                        </h3>
                        <p className="text-slate-600">
                            Designed to be secure, scalable, and ready for real-world backend
                            integration.
                        </p>
                    </div>
                </div>

                {/* Tech Stack Section */}
                <div className="bg-white rounded-2xl shadow-md p-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">
                        Technology Stack
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                        <div className="p-4 bg-slate-100 rounded-xl font-medium">
                            React
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl font-medium">
                            Tailwind CSS
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl font-medium">
                            React Router
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl font-medium">
                            Vite
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

// export default function About() {
//   return (
//     <div className="bg-slate-50 dark:bg-slate-900 min-h-screen py-12 px-4">
//       <div className="max-w-6xl mx-auto">

//         {/* Header Section */}
//         <div className="text-center mb-10 md:mb-12">
//           <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white mb-4">
//             About <span className="text-indigo-600">NoteMaster</span>
//           </h1>
//           <p className="text-slate-600 dark:text-slate-300 max-w-3xl mx-auto text-sm md:text-base">
//             NoteMaster is a modern note-taking and productivity platform designed
//             to help users organize their thoughts, tasks, and ideas efficiently.
//           </p>
//         </div>

//         {/* Info Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 hover:shadow-xl transition">
//             <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white mb-2">
//               🚀 Our Mission
//             </h3>
//             <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">
//               To simplify productivity by providing a clean, fast, and reliable
//               note-taking experience for everyone.
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 hover:shadow-xl transition">
//             <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white mb-2">
//               💡 Why NoteMaster
//             </h3>
//             <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">
//               Built with modern technologies like React and Tailwind CSS, ensuring
//               a smooth and responsive user experience.
//             </p>
//           </div>

//           <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 hover:shadow-xl transition">
//             <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white mb-2">
//               🔒 Secure & Scalable
//             </h3>
//             <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base">
//               Designed to be secure, scalable, and ready for real-world backend
//               integration.
//             </p>
//           </div>
//         </div>

//         {/* Tech Stack Section */}
//         <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md p-6 md:p-8">
//           <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white mb-6 text-center">
//             Technology Stack
//           </h2>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 text-center">
//             <div className="p-3 md:p-4 bg-slate-100 dark:bg-slate-700 rounded-xl font-medium text-slate-800 dark:text-white">
//               React
//             </div>
//             <div className="p-3 md:p-4 bg-slate-100 dark:bg-slate-700 rounded-xl font-medium text-slate-800 dark:text-white">
//               Tailwind CSS
//             </div>
//             <div className="p-3 md:p-4 bg-slate-100 dark:bg-slate-700 rounded-xl font-medium text-slate-800 dark:text-white">
//               React Router
//             </div>
//             <div className="p-3 md:p-4 bg-slate-100 dark:bg-slate-700 rounded-xl font-medium text-slate-800 dark:text-white">
//               Vite
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }
