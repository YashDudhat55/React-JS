export default function FeaturesSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hover:text-indigo-600 transition-colors cursor-default">
                        Why Choose SY University?
                    </h2>
                    <p className="text-lg text-gray-600">
                        We provide an environment where academic excellence meets real-world application.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { icon: "🎓", title: "Top-Ranked Programs", desc: "Our curriculum is rigorously designed by industry experts to ensure you are career-ready from day one." },
                        { icon: "🌍", title: "Global Community", desc: "Join students from over 80 countries. Experience a diverse, inclusive, and truly international campus." },
                        { icon: "🚀", title: "Innovation Hub", desc: "Access cutting-edge research labs, startup incubators, and funding opportunities to launch your ideas." }
                    ].map((feature, idx) => (
                        <div
                            key={idx}
                            className="group bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-indigo-300 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-700 transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}