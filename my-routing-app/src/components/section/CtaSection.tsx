import { Link } from "react-router";

export default function CtaSection() {
    return (
        <section className="bg-indigo-700 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-800 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center z-10">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
                    Ready to Start Your Journey?
                </h2>
                <p className="text-lg text-indigo-100 mb-10 max-w-2xl mx-auto">
                    Applications for the upcoming semester are now open. Take the first step towards a bright future at SY University.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/contact"
                        className="bg-white text-indigo-700 font-bold px-10 py-4 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 hover:bg-gray-50 transition-all duration-300 text-lg"
                    >
                        Apply Now
                    </Link>
                    <Link
                        to="/about"
                        className="bg-indigo-600 text-white border border-indigo-500 font-bold px-10 py-4 rounded-full hover:bg-indigo-500 hover:scale-105 hover:shadow-lg transition-all duration-300 text-lg"
                    >
                        Contact Admissions
                    </Link>
                </div>
            </div>
        </section>
    );
}