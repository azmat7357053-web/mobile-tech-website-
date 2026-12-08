import { useState } from 'react';

const products = [
  {
    brand: 'Apple',
    name: 'iPhone 15 Pro Max',
    details: 'A17 Pro chip, 256GB, Titanium',
    price: '$1,099',
    was: '$1,299',
    label: '-15%',
    labelColor: 'bg-red-500',
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80',
    alt: 'iPhone 15 Pro Max in titanium finish',
  },
  {
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra',
    details: 'Snapdragon 8 Gen 3, 512GB',
    price: '$1,199',
    was: '$1,399',
    label: 'New',
    labelColor: 'bg-green-500',
    rating: '5.0',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&q=80',
    alt: 'Samsung Galaxy S24 Ultra',
  },
  {
    brand: 'Google',
    name: 'Pixel 8 Pro',
    details: 'Tensor G3, 256GB, Obsidian',
    price: '$899',
    was: '$999',
    label: '-10%',
    labelColor: 'bg-orange-500',
    rating: '4.0',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80',
    alt: 'Google Pixel 8 Pro in obsidian',
  },
  {
    brand: 'OnePlus',
    name: 'OnePlus 12',
    details: 'Snapdragon 8 Gen 3, 256GB',
    price: '$799',
    was: '$899',
    label: 'Hot',
    labelColor: 'bg-purple-500',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80',
    alt: 'OnePlus 12',
  },
];

const brands = ['All', 'Apple', 'Samsung', 'Google', 'OnePlus'];

export default function Featured() {
  const [activeBrand, setActiveBrand] = useState('All');
  const shownProducts = activeBrand === 'All'
    ? products
    : products.filter((product) => product.brand === activeBrand);

  return (
    <section id="products" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">Featured Smartphones</h2>
          <p className="mx-auto max-w-2xl text-gray-600">
            Handpicked top-rated devices with the best performance, cameras, and battery life.
          </p>
        </div>
        <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Filter featured smartphones by brand">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              role="tab"
              aria-selected={activeBrand === brand}
              aria-controls="featured-products"
              className={`rounded-full border px-6 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 ${
                activeBrand === brand
                  ? 'border-blue-600 bg-blue-600 text-white shadow-md'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
              }`}
              onClick={() => setActiveBrand(brand)}
            >
              {brand}
            </button>
          ))}
        </div>
        <div id="featured-products" role="tabpanel" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shownProducts.map((product) => (
            <article key={product.brand} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:shadow-2xl">
              <div className="relative overflow-hidden bg-gray-100">
                <span className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-xs font-bold text-white ${product.labelColor}`}>
                  {product.label}
                </span>
                <button
                  type="button"
                  className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-md transition hover:text-red-500"
                  aria-label={`Add ${product.name} to wishlist`}
                >
                  <i className="fa-regular fa-heart" aria-hidden="true" />
                </button>
                <img src={product.image} alt={product.alt} className="h-56 w-full object-cover transition duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">{product.brand}</span>
                  <span className="text-xs text-yellow-500" aria-label={`Rated ${product.rating} out of 5`}>
                    <i className="fa-solid fa-star" aria-hidden="true" /> {product.rating}
                  </span>
                </div>
                <h3 className="mb-1 text-lg font-bold">{product.name}</h3>
                <p className="mb-3 text-sm text-gray-500">{product.details}</p>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                  <span className="ml-2 text-sm text-gray-400 line-through">{product.was}</span>
                </div>
                <button type="button" className="flex w-full items-center justify-center rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-700">
                  <i className="fa-solid fa-cart-plus mr-2" aria-hidden="true" />
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
