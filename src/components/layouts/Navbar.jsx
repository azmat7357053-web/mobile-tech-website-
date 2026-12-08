import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact' },
  { href: '/login', label: 'Sign In' },
  { href: '/register', label: 'Sign Up' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center text-2xl font-bold text-blue-600">
            <i className="fa-solid fa-mobile-screen-button mr-2" aria-hidden="true" />
            MobiTech
          </Link>
          <div className="hidden items-center space-x-8 md:flex">
            {links.map(({ href, label }) => (
              <NavLink
                key={href}
                to={href}
                end={href === '/'}
                className={({ isActive }) => `${isActive ? 'border-b-2 border-blue-600 pb-1 font-semibold text-blue-600' : 'text-gray-600 transition hover:text-blue-600'} ${href === '/register' ? 'rounded-full bg-blue-600 px-5 py-2 text-white shadow-md hover:bg-blue-700 hover:text-white' : ''}`}
              >
                {label}
              </NavLink>
            ))}
            <a href="#" className="relative text-gray-600 hover:text-blue-600" aria-label="Cart, 3 items">
              <i className="fa-solid fa-cart-shopping text-xl" aria-hidden="true" />
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">3</span>
            </a>
          </div>
          <button
            id="mobile-menu-btn"
            type="button"
            className="text-gray-600 focus:outline-none md:hidden"
            aria-label="Toggle mobile menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`${isMenuOpen ? 'block' : 'hidden'} border-t border-gray-100 bg-white md:hidden`}>
        <div className="space-y-1 px-4 py-3">
          {links.map(({ href, label }) => (
            <NavLink
              key={href}
              to={href}
              end={href === '/'}
              className={({ isActive }) => `block rounded px-3 py-2 ${isActive ? 'bg-blue-50 font-semibold text-blue-600' : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
