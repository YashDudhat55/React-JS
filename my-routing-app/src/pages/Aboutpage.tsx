export default function Aboutpage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-indigo-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About SY University</h1>
        <p className="text-lg text-indigo-200 max-w-2xl mx-auto px-4">
          Learn more about our history, mission, and the people who make SY University a special place.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">A Legacy of Excellence Since 1995</h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-lg">
              Founded in 1995, SY University has grown into one of the region's most respected institutions of higher learning.
              We are committed to academic excellence, groundbreaking research, and fostering a diverse and inclusive community.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Our campus spans over 200 acres and features state-of-the-art facilities, including modern lecture halls,
              research laboratories, a comprehensive library, and vibrant student centers.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-indigo-50 p-4 rounded-xl text-center">
                <p className="text-3xl font-bold text-indigo-700">15,000+</p>
                <p className="text-sm font-medium text-gray-600 mt-1">Students Enrolled</p>
              </div>
              <div className="bg-indigo-50 p-4 rounded-xl text-center">
                <p className="text-3xl font-bold text-indigo-700">800+</p>
                <p className="text-sm font-medium text-gray-600 mt-1">Expert Faculty</p>
              </div>
            </div>
          </div>

          {/* Image Container */}
          <div className="relative">
            <div className="rounded-2xl shadow-xl overflow-hidden w-full h-[500px] bg-indigo-100">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop"
                alt="Students on campus"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-gray-100 hidden md:block">
              <p className="text-indigo-600 font-bold text-lg">Ranked #1</p>
              <p className="text-gray-600 text-sm">for Student Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission / Vision */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <h3 className="text-xl font-bold text-indigo-700 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To provide transformative education that empowers students to become global citizens, critical thinkers, and ethical leaders.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <h3 className="text-xl font-bold text-indigo-700 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be a globally recognized university known for innovation, inclusivity, and a profound positive impact on society.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
            <h3 className="text-xl font-bold text-indigo-700 mb-4">Our Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrity, curiosity, respect, and a relentless commitment to making a positive difference in the world.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}