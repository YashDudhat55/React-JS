import { Link } from "react-router";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Column */}
                    <div>
                        <h2 className="text-2xl font-extrabold text-white mb-4">SY University</h2>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Empowering minds and shaping the future through world-class education, research, and innovation.
                        </p>
                        <div className="flex space-x-4">
                            <span className="bg-gray-800 p-2 rounded-full cursor-pointer hover:bg-indigo-600 transition-colors text-white">Fb</span>
                            <span className="bg-gray-800 p-2 rounded-full cursor-pointer hover:bg-indigo-600 transition-colors text-white">Tw</span>
                            <span className="bg-gray-800 p-2 rounded-full cursor-pointer hover:bg-indigo-600 transition-colors text-white">Ig</span>
                            <span className="bg-gray-800 p-2 rounded-full cursor-pointer hover:bg-indigo-600 transition-colors text-white">In</span>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
                            <li><Link to="/courses" className="hover:text-indigo-400 transition-colors">Academic Programs</Link></li>
                            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Admissions</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="text-indigo-400 mt-1">📍</span>
                                <span>123 University Avenue, Knowledge City, SY 12345</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-indigo-400 mt-1">📞</span>
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-indigo-400 mt-1">✉️</span>
                                <span>info@syuniversity.edu</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} SY University. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}