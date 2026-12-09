import { NavLink, Link } from "react-router";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 shadow-sm font-sans">

            {/* 1. TOP BAR (Contact Info & Portal) */}
            <div className="bg-gray-900 text-gray-300 text-xs py-2 hidden md:block">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="flex space-x-6">
                        <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                            📞 +1 (555) 123-4567
                        </span>
                        <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                            ✉️ info@syuniversity.edu
                        </span>
                    </div>
                    <div className="flex space-x-4 font-medium">
                        <Link to="/contact" className="hover:text-white transition-colors">Student Portal</Link>
                        <span className="text-gray-600">|</span>
                        <Link to="/contact" className="hover:text-white transition-colors">Alumni</Link>
                    </div>
                </div>
            </div>

            {/* 2. MAIN NAVBAR */}
            <div className="bg-white/95 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">

                        {/* LOGO SECTION (Now with SY inside the box) */}
                        <Link to="/" className="flex items-center gap-4 group">

                            {/* The Blue Box with "SY" */}
                            <div className="bg-indigo-600 text-white w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black shadow-md group-hover:bg-indigo-700 group-hover:scale-105 group-hover:shadow-lg transition-all duration-300">
                                SY
                            </div>

                            {/* Brand Text */}
                            <div className="flex flex-col">
                                <span className="text-2xl font-black text-gray-900 tracking-tight leading-none group-hover:text-indigo-700 transition-colors duration-300">
                                    University
                                </span>
                                <span className="text-[10px] text-gray-500 font-bold tracking-[0.2em] uppercase mt-1">
                                    Excellence in Education
                                </span>
                            </div>
                        </Link>

                        {/* DESKTOP NAVIGATION */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `text-sm font-bold transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-indigo-600 after:transition-all after:duration-300 ${isActive ? "text-indigo-600 after:w-full" : "text-gray-600 hover:text-indigo-600 after:w-0 hover:after:w-full"
                                    }`
                                }
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    `text-sm font-bold transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-indigo-600 after:transition-all after:duration-300 ${isActive ? "text-indigo-600 after:w-full" : "text-gray-600 hover:text-indigo-600 after:w-0 hover:after:w-full"
                                    }`
                                }
                            >
                                About
                            </NavLink>

                            <NavLink
                                to="/courses"
                                className={({ isActive }) =>
                                    `text-sm font-bold transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-indigo-600 after:transition-all after:duration-300 ${isActive ? "text-indigo-600 after:w-full" : "text-gray-600 hover:text-indigo-600 after:w-0 hover:after:w-full"
                                    }`
                                }
                            >
                                Courses
                            </NavLink>

                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    `text-sm font-bold transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:bg-indigo-600 after:transition-all after:duration-300 ${isActive ? "text-indigo-600 after:w-full" : "text-gray-600 hover:text-indigo-600 after:w-0 hover:after:w-full"
                                    }`
                                }
                            >
                                Contact
                            </NavLink>
                        </nav>

                        {/* RIGHT SIDE (Search & CTA Buttons) */}
                        <div className="hidden lg:flex items-center gap-6">
                            {/* Search Icon */}
                            <button className="text-gray-500 hover:text-indigo-600 transition-transform hover:scale-110">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>

                            {/* Login Button */}
                            <Link to="/contact" className="text-sm font-bold text-gray-600 hover:text-indigo-600 transition-colors">
                                Log In
                            </Link>

                            {/* Apply Button */}
                            <Link
                                to="/contact"
                                className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-indigo-700 hover:scale-105 hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300"
                            >
                                Apply Now
                            </Link>
                        </div>

                        {/* MOBILE MENU BUTTON */}
                        <div className="lg:hidden flex items-center">
                            <button className="text-gray-600 hover:text-indigo-600 focus:outline-none p-2">
                                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </header>
    );
}