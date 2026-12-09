export default function ContactPage() {
    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Whether you're a prospective student, parent, or partner, we'd love to hear from you.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    {/* Contact Info */}
                    <div className="bg-indigo-900 text-white p-10 md:p-16 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                            <p className="text-indigo-200 mb-10 text-lg">
                                Fill out the form and our admissions team will get back to you within 24 hours.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-indigo-800 p-3 rounded-full text-xl">📍</div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Campus Address</h4>
                                        <p className="text-indigo-200 mt-1">123 University Avenue<br />Knowledge City, SY 12345</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-indigo-800 p-3 rounded-full text-xl">📞</div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Phone</h4>
                                        <p className="text-indigo-200 mt-1">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-indigo-800 p-3 rounded-full text-xl">✉️</div>
                                    <div>
                                        <h4 className="font-semibold text-lg">Email</h4>
                                        <p className="text-indigo-200 mt-1">admissions@syuniversity.edu</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12 flex gap-4">
                            <span className="bg-indigo-800 p-3 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors">📱</span>
                            <span className="bg-indigo-800 p-3 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors">💬</span>
                            <span className="bg-indigo-800 p-3 rounded-full cursor-pointer hover:bg-indigo-700 transition-colors">📸</span>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-10 md:p-16">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                                    <input type="text" id="firstName" placeholder="John" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                                    <input type="text" id="lastName" placeholder="Doe" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <input type="email" id="email" placeholder="john.doe@example.com" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all" />
                            </div>
                            <div>
                                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                                <select id="subject" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white">
                                    <option>General Inquiry</option>
                                    <option>Admissions</option>
                                    <option>Financial Aid</option>
                                    <option>Campus Tour</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                <textarea id="message" rows={4} placeholder="How can we help you?" className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}