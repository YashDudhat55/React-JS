import { Link } from "react-router";

export default function PopularCoursesSection() {
    const courses = [
        { title: "Computer Science", level: "Undergraduate", duration: "4 Years", icon: "💻" },
        { title: "Business Administration", level: "Postgraduate", duration: "2 Years", icon: "📊" },
        { title: "Mechanical Engineering", level: "Undergraduate", duration: "4 Years", icon: "⚙️" },
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Popular Courses</h2>
                        <p className="text-lg text-gray-600">Explore our most sought-after degree programs.</p>
                    </div>
                    <Link
                        to="/courses"
                        className="mt-4 md:mt-0 text-indigo-600 font-semibold flex items-center gap-1 group hover:text-indigo-800 transition-colors"
                    >
                        View All Courses
                        <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {courses.map((course, idx) => (
                        <div
                            key={idx}
                            className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 hover:border-indigo-100 transition-all duration-300"
                        >
                            <div className="h-32 bg-indigo-600 flex items-center justify-center text-5xl group-hover:bg-indigo-700 transition-colors duration-300">
                                <span className="group-hover:scale-125 group-hover:-translate-y-2 transition-transform duration-300 drop-shadow-md">
                                    {course.icon}
                                </span>
                            </div>
                            <div className="p-6 relative">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wide group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                        {course.level}
                                    </span>
                                    <span className="text-sm text-gray-500 font-medium">{course.duration}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-700 transition-colors">
                                    {course.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                    Gain in-depth knowledge and hands-on experience in the field of {course.title.toLowerCase()}.
                                </p>
                                <Link to="/courses" className="text-indigo-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:text-indigo-800 transition-colors">
                                    Learn More <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}