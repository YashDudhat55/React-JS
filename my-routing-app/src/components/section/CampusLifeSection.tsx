export default function CampusLifeSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 hover:text-indigo-600 transition-colors cursor-default">
                        Experience Campus Life
                    </h2>
                    <p className="text-lg text-gray-600">
                        Beyond the classroom, discover a vibrant community filled with clubs, sports, and lifelong friendships.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    {/* Large Image */}
                    <div className="md:col-span-2 relative group rounded-2xl overflow-hidden h-80 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-indigo-100">
                        <img
                            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop"
                            alt="Library"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                            <h3 className="text-white text-2xl font-bold transform group-hover:-translate-y-2 transition-transform duration-300">
                                Modern Facilities
                            </h3>
                        </div>
                    </div>

                    {/* Small Image */}
                    <div className="relative group rounded-2xl overflow-hidden h-80 cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 bg-indigo-100">
                        <img
                            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=800&auto=format&fit=crop"
                            alt="Students"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                            <h3 className="text-white text-2xl font-bold transform group-hover:-translate-y-2 transition-transform duration-300">
                                Student Clubs
                            </h3>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}