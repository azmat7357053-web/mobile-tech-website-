import SiteLayout from '../layouts/SiteLayout.jsx';
import { Link } from 'react-router-dom';
import Faq from '../views/home/Faq.jsx';
import Featured from '../views/home/Featured.jsx';
import Hero from '../views/home/Hero.jsx';

const benefits = [
  { icon: 'fa-truck-fast', title: 'Free Shipping', detail: 'On orders over $500' },
  { icon: 'fa-shield-halved', title: '2 Year Warranty', detail: 'Official warranty' },
  { icon: 'fa-rotate-left', title: '30-Day Returns', detail: 'No questions asked' },
  { icon: 'fa-headset', title: '24/7 Support', detail: 'Always here to help' },
];

export default function Home() {
  return (
    <SiteLayout>
      <main>
        <Hero />
        <section className="border-b border-gray-100 bg-white py-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center md:grid-cols-4 sm:px-6 lg:px-8">
            {benefits.map(({ icon, title, detail }) => (
              <div key={title} className="flex flex-col items-center">
                <i className={`fa-solid ${icon} mb-2 text-3xl text-blue-600`} aria-hidden="true" />
                <h2 className="text-sm font-semibold md:text-base">{title}</h2>
                <p className="text-xs text-gray-500">{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <Featured />
        <Faq />
        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Get Your New Phone?</h2>
            <p className="mb-8 text-lg text-blue-100">Browse our collection and grab your dream smartphone today.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/#products" className="rounded-full bg-white px-8 py-3 font-semibold text-blue-700 shadow-lg transition hover:bg-gray-100">
                <i className="fa-solid fa-bag-shopping mr-2" aria-hidden="true" />
                Shop Now
              </Link>
              <Link to="/contact-us" className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-blue-700">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
