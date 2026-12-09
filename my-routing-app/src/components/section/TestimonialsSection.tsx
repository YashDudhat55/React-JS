export default function TestimonialsSection() {
    const testimonials = [
        { name: "Sarah Jenkins", role: "Computer Science, '24", quote: "The faculty here truly care about your success. The hands-on projects gave me the confidence to land my dream job.", avatar: "https://i.pravatar.cc/150?img=1" },
        { name: "Michael Chen", role: "MBA, '23", quote: "The global network at SY University is unmatched. I've made connections that will last a lifetime.", avatar: "https://i.pravatar.cc/150?img=3" },
        { name: "Aisha Patel", role: "Engineering, '25", quote: "The innovation hub allowed me to work on real-world problems. It's more than just a degree; it's an experience.", avatar: "https://i.pravatar.cc/150?img=5" },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
                    What Our Students Say
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <div
                            key={idx}
                            className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                        >
                            <div className="text-indigo-100 text-7xl absolute top-2 right-6 font-serif group-hover:text-indigo-300 transition-colors duration-300">
                                "
                            </div>
                            <p className="text-gray-700 italic mb-6 relative z-10">
                                "{testimonial.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-100 group-hover:border-indigo-500 transition-colors duration-300"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900 group-hover:text-indigo-700 transition-colors">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}