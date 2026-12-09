export default function CoursesPage() {
    const courses = [
        { name: "Computer Science", level: "Undergraduate", duration: "4 Years", icon: "💻" },
        { name: "Business Administration", level: "Postgraduate", duration: "2 Years", icon: "📊" },
        { name: "Mechanical Engineering", level: "Undergraduate", duration: "4 Years", icon: "⚙️" },
        { name: "Data Science", level: "Postgraduate", duration: "2 Years", icon: "📈" },
        { name: "Psychology", level: "Undergraduate", duration: "3 Years", icon: "🧠" },
        { name: "Public Health", level: "Postgraduate", duration: "2 Years", icon: "🏥" },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">

            {/* 🌟 NEW BLUE HERO SECTION (Matches your About Page) */}
            <div className="bg-indigo-900 py-20 text-center text-white">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Academic Programs</h1>
                <p className="text-lg text-indigo-200 max-w-2xl mx-auto px-4">
                    Discover a wide range of undergraduate and postgraduate degrees designed to challenge and inspire you.
                </p>
            </div>

            {/* COURSES GRID SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course, idx) => (
                        <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow flex flex-col">
                            <div className="text-4xl mb-4">{course.icon}</div>
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wide">
                                    {course.level}
                                </span>
                                <span className="text-sm text-gray-500 font-medium">{course.duration}</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{course.name}</h3>
                            <p className="text-gray-600 text-sm mb-6 flex-1">
                                Gain comprehensive knowledge and practical skills in {course.name.toLowerCase()} through our expert-led curriculum.
                            </p>
                            <button className="w-full bg-indigo-50 text-indigo-700 font-semibold py-3 rounded-lg hover:bg-indigo-100 transition-colors">
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}