import founderImage from '../../assets/WhatsApp Image 2026-10-02 at 04.34.42.jpeg';
import { Link } from 'react-router-dom';
import technicalLeadImage from '../../assets/WhatsApp Image 2026-10-02 at 09.20.47.jpeg';
import supportImage from '../../assets/WhatsApp Image 2026-10-02 at 09.22.12.jpeg';
import testimonialImage from '../../assets/WhatsApp Image 2026-10-02 at 09.36.40.jpeg';
import SiteLayout from '../layouts/SiteLayout.jsx';

const milestones = [
  { year: '2020', title: 'Humble Beginnings', detail: 'M. Azmat Abbas opened a small mobile shop with a dream to make quality smartphones accessible to everyone.' },
  { year: '2022', title: 'Going Online', detail: 'Launched our e-commerce platform and expanded delivery nationwide, reaching over 10,000 customers.' },
  { year: '2024', title: 'Expansion', detail: 'Opened 15+ physical stores across the country and partnered with major smartphone brands.' },
  { year: '2026', title: 'Today & Beyond', detail: 'Serving 50,000+ happy customers with a 4.9-star rating. The journey continues.' },
];

const people = [
  {
    name: 'M. Azmat Abbas',
    role: 'Founder & CEO',
    detail: 'Visionary leader with a passion for technology and customer satisfaction.',
    image: founderImage,
    alt: 'M. Azmat Abbas',
  },
  {
    name: 'MR X',
    role: 'Sales Director',
    detail: 'Expert in customer relations and driving business growth.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLFAJEinitquGlvqmpdPjlu78ZB62AJNDiCeb_sJ9g1A&s=10',
    alt: 'Sales Director',
  },
  {
    name: 'OKSHA BAKTAWAR',
    role: 'Technical Lead',
    detail: 'Ensures every device is tested and certified before shipping.',
    image: technicalLeadImage,
    alt: 'Technical Lead',
  },
  {
    name: 'Customer Support',
    role: 'Customer Support',
    detail: 'Available 24/7 to resolve your queries and ensure satisfaction.',
    image: supportImage,
    alt: 'Customer support team member',
  },
];

const testimonials = [
  {
    quote: 'Bought an iPhone 15 Pro Max from MobiTech. Genuine product, fast delivery, and amazing customer support!',
    name: 'TAYYAB ZAHOOR',
    image: testimonialImage,
  },
  {
    quote: 'Best prices in the market! I compared many stores and MobiTech gave me the best deal on my Samsung Galaxy S24 Ultra.',
    name: 'Ayesha Babar',
    image: 'https://i.pravatar.cc/100?img=5',
  },
  {
    quote: 'The team is very knowledgeable and helped me pick the perfect phone for my needs. Free shipping and 2-year warranty!',
    name: 'Sohail Imam',
    image: 'https://i.pravatar.cc/100?img=3',
  },
];

export default function About() {
  return (
    <SiteLayout>
      <main>
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-16 text-white md:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur-sm">
              <i className="fa-solid fa-circle-info mr-2" aria-hidden="true" />
              Our Story
            </span>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">About MobiTech</h1>
            <p className="mx-auto max-w-2xl text-lg text-blue-100">
              Your trusted destination for premium smartphones and accessories, delivering quality and value since 2020.
            </p>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600" />
                <img
                  src={founderImage}
                  alt="M. Azmat Abbas - Founder"
                  className="relative h-[500px] w-full max-w-md rounded-3xl object-cover shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 max-w-[200px] rounded-2xl border border-gray-100 bg-white p-5 shadow-xl">
                  <div className="mb-2 flex items-center">
                    <i className="fa-solid fa-award mr-2 text-2xl text-yellow-500" aria-hidden="true" />
                    <span className="font-bold text-gray-900">5+ Years</span>
                  </div>
                  <p className="text-xs text-gray-500">Experience in Mobile Retail Industry</p>
                </div>
              </div>
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">Meet Our Founder</span>
              <h2 className="mb-4 mt-2 text-4xl font-bold text-gray-900 md:text-5xl">M. Azmat Abbas</h2>
              <p className="mb-6 text-xl font-medium text-blue-600">Founder &amp; CEO, MobiTech</p>
              <p className="mb-6 leading-relaxed text-gray-600">
                “My vision for MobiTech was simple — make the latest smartphones accessible to everyone at honest prices. What started as a small shop has grown into a trusted online destination for thousands of happy customers.”
              </p>
              <p className="mb-8 leading-relaxed text-gray-600">
                With over 5 years of experience in the mobile retail industry, Azmat has built MobiTech on three core principles: <strong>authenticity, affordability, and exceptional customer service</strong>.
              </p>
              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <i className="fa-solid fa-envelope mr-3 text-blue-600" aria-hidden="true" />
                  <div><p className="text-xs text-gray-500">Email</p><a className="text-sm font-medium" href="mailto:azmat@mobitech.com">azmat@mobitech.com</a></div>
                </div>
                <div className="flex items-center rounded-lg border border-gray-100 bg-gray-50 p-3">
                  <i className="fa-solid fa-phone mr-3 text-blue-600" aria-hidden="true" />
                  <div><p className="text-xs text-gray-500">Phone</p><a className="text-sm font-medium" href="tel:+1234567890">+1 234 567 890</a></div>
                </div>
              </div>
              <div className="flex space-x-3" aria-label="Founder social links">
                <a href="#" aria-label="LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-md transition hover:bg-blue-700"><i className="fa-brands fa-linkedin-in" aria-hidden="true" /></a>
                <a href="#" aria-label="Twitter" className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition hover:bg-gray-800"><i className="fa-brands fa-twitter" aria-hidden="true" /></a>
                <a href="#" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white shadow-md transition hover:opacity-90"><i className="fa-brands fa-instagram" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16 text-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              ['fa-users', '50K+', 'Happy Customers'],
              ['fa-mobile-screen', '200+', 'Phone Models'],
              ['fa-store', '15+', 'Store Locations'],
              ['fa-star', '4.9', 'Average Rating'],
            ].map(([icon, value, label]) => (
              <div key={label}>
                <i className={`fa-solid ${icon} mb-3 text-3xl text-yellow-300`} aria-hidden="true" />
                <p className="mb-1 text-4xl font-bold">{value}</p>
                <p className="text-sm text-blue-100">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Mission &amp; Vision</h2>
              <p className="mx-auto max-w-2xl text-gray-600">Driven by passion, guided by trust, and committed to delivering the best mobile experience.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                ['fa-bullseye', 'Our Mission', 'To provide authentic smartphones at the best prices while offering unmatched customer service and after-sales support.', 'from-blue-50 to-indigo-50 border-blue-100', 'bg-blue-600'],
                ['fa-eye', 'Our Vision', 'To become the #1 trusted mobile retailer in the region and expand to serve customers across the entire country by 2030.', 'from-purple-50 to-pink-50 border-purple-100', 'bg-purple-600'],
                ['fa-handshake', 'Our Values', 'Honesty, transparency, and customer-first approach. We treat every customer like family, not just a sale.', 'from-green-50 to-emerald-50 border-green-100', 'bg-green-600'],
              ].map(([icon, title, detail, colors, iconColor]) => (
                <article key={title} className={`rounded-2xl border bg-gradient-to-br p-8 transition hover:shadow-xl ${colors}`}>
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-white ${iconColor}`}>
                    <i className={`fa-solid ${icon}`} aria-hidden="true" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold">{title}</h3>
                  <p className="text-gray-600">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Journey</h2>
              <p className="text-gray-600">Milestones that shaped MobiTech into what it is today.</p>
            </div>
            <ol className="space-y-6 border-l-4 border-blue-200 pl-6">
              {milestones.map(({ year, title, detail }) => (
                <li key={year} className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                  <span className="absolute -left-[2.15rem] top-8 h-4 w-4 rounded-full border-4 border-white bg-blue-600 shadow" aria-hidden="true" />
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-600">{year}</span>
                  <h3 className="mb-2 mt-3 text-lg font-bold">{title}</h3>
                  <p className="text-sm text-gray-600">{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Meet Our Team</h2>
              <p className="text-gray-600">The dedicated people who make MobiTech possible.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {people.map(({ name, role, detail, image, alt }) => (
                <article key={name} className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 text-center shadow-sm transition hover:shadow-xl">
                  <img src={image} alt={alt} className="mx-auto mb-4 h-32 w-32 rounded-full border-4 border-blue-100 object-cover transition group-hover:border-blue-500" />
                  <h3 className="text-lg font-bold">{name}</h3>
                  <p className="mb-3 text-sm font-medium text-blue-600">{role}</p>
                  <p className="mb-4 text-xs text-gray-500">{detail}</p>
                  <div className="flex justify-center space-x-3 text-gray-400">
                    <a href="#" aria-label={`${name} on LinkedIn`} className="transition hover:text-blue-600"><i className="fa-brands fa-linkedin-in" aria-hidden="true" /></a>
                    <a href="#" aria-label={`${name} on Twitter`} className="transition hover:text-blue-600"><i className="fa-brands fa-twitter" aria-hidden="true" /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">What Our Customers Say</h2>
              <p className="text-gray-600">Real reviews from real customers.</p>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map(({ quote, name, image }) => (
                <article key={name} className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-md">
                  <i className="fa-solid fa-quote-left absolute right-6 top-4 text-4xl text-blue-100" aria-hidden="true" />
                  <div className="mb-4 text-yellow-400" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((star) => <i key={star} className="fa-solid fa-star" aria-hidden="true" />)}
                  </div>
                  <p className="relative z-10 mb-6 italic text-gray-700">“{quote}”</p>
                  <div className="flex items-center">
                    <img src={image} alt="" className="mr-4 h-12 w-12 rounded-full object-cover" />
                    <div><h3 className="font-bold text-gray-900">{name}</h3><p className="text-sm text-gray-500">Verified Buyer</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to Get Your New Phone?</h2>
            <p className="mb-8 text-lg text-blue-100">Browse our collection and grab your dream smartphone today.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/#products" className="rounded-full bg-white px-8 py-3 font-semibold text-blue-700 shadow-lg transition hover:bg-gray-100">
                <i className="fa-solid fa-bag-shopping mr-2" aria-hidden="true" />Shop Now
              </Link>
              <Link to="/contact-us" className="rounded-full border-2 border-white px-8 py-3 font-semibold transition hover:bg-white hover:text-blue-700">Contact Us</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
