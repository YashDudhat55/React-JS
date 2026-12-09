import { Link } from "react-router";

export default function ErrorPage() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4 py-16">
            <div className="max-w-2xl mx-auto text-center">

                {/* Massive 404 Graphic */}
                <h1 className="text-9xl font-black text-indigo-100 mb-4 animate-pulse">
                    404
                </h1>

                {/* Main Message */}
                <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                    Oops! Page Not Found
                </h2>

                {/* Description */}
                <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                    Sorry, the page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
                    Let's get you back on track.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/"
                        className="bg-indigo-600 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-indigo-700 hover:scale-105 hover:shadow-xl hover:shadow-indigo-200 transition-all duration-300"
                    >
                        Back to Home
                    </Link>
                    <Link
                        to="/contact"
                        className="bg-white text-gray-700 border-2 border-gray-200 px-8 py-3.5 rounded-full font-bold text-lg hover:border-indigo-600 hover:text-indigo-600 hover:scale-105 transition-all duration-300"
                    >
                        Contact Support
                    </Link>
                </div>

            </div>
        </div>
    );
}