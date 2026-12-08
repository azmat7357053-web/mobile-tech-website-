import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
        <div className="text-center md:text-left">
          <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur-sm">
            New Arrivals 2026
          </span>
          <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
            Get the Latest <span className="text-yellow-300">Smartphones</span> at Best Prices
          </h1>
          <p className="mb-8 max-w-xl text-lg text-blue-100 md:text-xl">
            Explore our premium collection of flagship phones from Apple, Samsung, Google, and more.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <a href="#products" className="rounded-full bg-white px-8 py-3 text-center font-semibold text-blue-700 shadow-lg transition hover:bg-gray-100">
              <i className="fa-solid fa-bag-shopping mr-2" aria-hidden="true" />
              Shop Now
            </a>
            <Link to="/about-us" className="rounded-full border-2 border-white px-8 py-3 text-center font-semibold text-white transition hover:bg-white hover:text-blue-700">
              Learn More
            </Link>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80"
            alt="Latest smartphone on display"
            className="w-full max-w-sm rounded-3xl object-cover shadow-2xl transition duration-500 hover:rotate-0 md:max-w-md md:rotate-3"
          />
        </div>
      </div>
    </section>
  );
}
