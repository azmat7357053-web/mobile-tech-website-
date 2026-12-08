import { Link } from 'react-router-dom';
import Navbar from './Navbar.jsx';

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <div className="bg-gray-900 px-4 py-2 text-center text-xs text-white sm:text-sm">
        <i className="fa-solid fa-truck-fast mr-2 text-blue-400" aria-hidden="true" />
        Free Shipping on all orders over $500!
        <span className="hidden sm:inline"> | Use code <strong className="text-blue-400">MOBI10</strong> for 10% off.</span>
      </div>
      <Navbar />
      {children}
      <footer className="bg-gray-900 pb-8 pt-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-4">
            <div>
              <Link to="/" className="mb-4 block text-2xl font-bold text-blue-400">
                <i className="fa-solid fa-mobile-screen-button mr-2" aria-hidden="true" />
                MobiTech
              </Link>
              <p className="mb-4 text-gray-400">Your trusted partner for the latest smartphones and accessories.</p>
              <div className="flex space-x-4" aria-label="Social links">
                <a href="#" className="text-gray-400 transition hover:text-white" aria-label="Facebook"><i className="fa-brands fa-facebook-f" aria-hidden="true" /></a>
                <a href="#" className="text-gray-400 transition hover:text-white" aria-label="Twitter"><i className="fa-brands fa-twitter" aria-hidden="true" /></a>
                <a href="#" className="text-gray-400 transition hover:text-white" aria-label="Instagram"><i className="fa-brands fa-instagram" aria-hidden="true" /></a>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-semibold">Shop</h2>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/#products" className="transition hover:text-blue-400">Smartphones</Link></li>
                <li><Link to="/#products" className="transition hover:text-blue-400">Deals</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-semibold">Company</h2>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/about-us" className="transition hover:text-blue-400">About Us</Link></li>
                <li><Link to="/contact-us" className="transition hover:text-blue-400">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-semibold">Contact Info</h2>
              <ul className="space-y-2 text-gray-400">
                <li><i className="fa-solid fa-location-dot mr-3 text-blue-400" aria-hidden="true" />123 Mobile Street, Tech City</li>
                <li><a href="mailto:support@mobitech.com"><i className="fa-solid fa-envelope mr-3 text-blue-400" aria-hidden="true" />support@mobitech.com</a></li>
                <li><a href="tel:+1234567890"><i className="fa-solid fa-phone mr-3 text-blue-400" aria-hidden="true" />+1 234 567 890</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between border-t border-gray-800 pt-8 text-sm text-gray-500 md:flex-row">
            <p>© 2026 MobiTech. All rights reserved. Founded by M. Azmat Abbas.</p>
            <div className="mt-4 flex space-x-6 md:mt-0">
              <a href="#" className="transition hover:text-blue-400">Privacy Policy</a>
              <a href="#" className="transition hover:text-blue-400">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
