import { Link } from 'react-router';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-orange-100 bg-[#FFF8F0] pt-12 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:gap-12">

          {/* Brand & Description */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <Link
              to="/"
              className="group flex items-center gap-2.5 text-2xl font-extrabold text-[#FF6B35] transition-transform duration-300 hover:scale-105"
            >
              <svg
                className="h-8 w-8 text-[#FF6B35] transition-transform duration-300 group-hover:-rotate-12"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z" />
              </svg>
              <span className="bg-gradient-to-r from-[#FF6B35] to-[#E63946] bg-clip-text text-transparent">
                FoodieHub
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Discover, add, and share your favorite recipes. Bringing delicious food and food lovers together, one dish at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-[#2D1B0E]">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Add Recipe', href: '/add' },
                { name: 'View Menu', href: '/view' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group flex items-center text-sm font-medium text-gray-600 transition-colors duration-300 hover:text-[#FF6B35]"
                  >
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-gray-300 transition-all duration-300 group-hover:bg-[#FF6B35] group-hover:scale-150" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-[#2D1B0E]">Categories</h3>
            <ul className="space-y-3">
              {['Fast Food', 'Main Course', 'Desserts', 'Beverages'].map((category) => (
                <li key={category}>
                  <Link
                    to="/view"
                    className="group flex items-center text-sm font-medium text-gray-600 transition-colors duration-300 hover:text-[#FF6B35]"
                  >
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-gray-300 transition-all duration-300 group-hover:bg-[#FF6B35] group-hover:scale-150" />
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-[#2D1B0E]">Stay Hungry</h3>
            <p className="mb-4 text-sm text-gray-600">
              Subscribe to get the latest recipes and offers!
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-xl border-2 border-orange-100 bg-white px-4 py-2.5 text-sm text-[#2D1B0E] outline-none transition-all duration-300 focus:border-[#FF6B35] focus:shadow-md"
                required
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#E63946] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-orange-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-400/60 active:scale-95"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-orange-200/60 pt-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-500">
            © {currentYear} FoodieHub. All rights reserved.
          </p>

          <div className="flex gap-4">
            {/* Social Icons with Hover Effects */}
            <a href="#" aria-label="Facebook" className="group rounded-full bg-orange-100 p-2 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF6B35] hover:shadow-md">
              <svg className="h-5 w-5 text-[#FF6B35] transition-colors group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a href="#" aria-label="Twitter" className="group rounded-full bg-orange-100 p-2 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF6B35] hover:shadow-md">
              <svg className="h-5 w-5 text-[#FF6B35] transition-colors group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram" className="group rounded-full bg-orange-100 p-2 transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF6B35] hover:shadow-md">
              <svg className="h-5 w-5 text-[#FF6B35] transition-colors group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}