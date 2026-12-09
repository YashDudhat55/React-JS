import { Link } from "react-router";

export default function HeroSection() {
    return (
        <section className="relative bg-indigo-900 text-white overflow-hidden group">
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="University Campus"
                    className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-[10s] ease-out"
                />
            </div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
                <span className="text-indigo-300 font-semibold tracking-widest uppercase text-sm mb-4 hover:text-white transition-colors cursor-default">
                    Welcome to SY University
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-3xl leading-tight">
                    Empowering Minds, Shaping the Future
                </h1>
                <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mb-10">
                    Join a community of innovators, thinkers, and leaders. Discover world-class education and endless opportunities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        to="/courses"
                        className="bg-white text-indigo-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-indigo-50 hover:scale-105 hover:shadow-xl transition-all duration-300"
                    >
                        Explore Programs
                    </Link>
                    <Link
                        to="/contact"
                        className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-indigo-900 hover:scale-105 transition-all duration-300"
                    >
                        Book a Campus Tour
                    </Link>
                </div>
            </div>
        </section>
    );
}