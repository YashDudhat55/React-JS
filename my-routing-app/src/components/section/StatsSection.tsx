export default function StatsSection() {
    return (
        <section className="bg-indigo-50 border-b border-indigo-100 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {[
                        { value: "15k+", label: "Students" },
                        { value: "60+", label: "Programs" },
                        { value: "800+", label: "Faculty" },
                        { value: "25+", label: "Years of Excellence" }
                    ].map((stat, idx) => (
                        <div
                            key={idx}
                            className="p-6 rounded-2xl bg-transparent hover:bg-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default border border-transparent hover:border-indigo-100"
                        >
                            <p className="text-4xl font-extrabold text-indigo-700">{stat.value}</p>
                            <p className="text-sm font-medium text-gray-600 mt-1 uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}