import { useState } from 'react';
import SiteLayout from '../layouts/SiteLayout.jsx';

const faqs = [
  {
    question: 'Are your phones brand new and original?',
    answer: 'Yes! Every phone we sell is 100% brand new, sealed, and comes with an official manufacturer warranty.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery takes 2–4 business days. Express delivery is available for 24-hour shipment.',
  },
  {
    question: 'Do you offer installment plans?',
    answer: 'Yes, we offer flexible 3, 6, and 12-month installment plans on selected smartphones.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy on unopened items. For warranty claims, contact our support team.',
  },
];

const fieldClass = 'w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500';

export default function Contact() {
  const [activeFaq, setActiveFaq] = useState(0);

  function handleFaqKeyDown(event, index) {
    let nextIndex;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % faqs.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + faqs.length) % faqs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = faqs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveFaq(nextIndex);
    document.getElementById(`faq-tab-${nextIndex + 1}`)?.focus();
  }

  return (
    <SiteLayout>
      <main>
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Contact Us</h1>
            <p className="mx-auto max-w-2xl text-lg text-blue-100">
              Have a question about a phone or your order? Send us a message and we&apos;ll get back within 24 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
            {[
              { icon: 'fa-location-dot', title: 'Visit Our Store', first: '123 Mobile Street', second: 'Tech City, TC 10001' },
              { icon: 'fa-envelope', title: 'Email Us', first: 'support@mobitech.com', second: 'azmat@mobitech.com' },
              { icon: 'fa-phone', title: 'Call Us', first: '+1 234 567 890', second: 'Mon-Sat, 9am-8pm' },
            ].map(({ icon, title, first, second }) => (
              <article key={title} className="rounded-2xl border border-gray-100 bg-gray-50 p-8 text-center transition hover:shadow-lg">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-600">
                  <i className={`fa-solid ${icon}`} aria-hidden="true" />
                </div>
                <h2 className="mb-2 text-xl font-bold">{title}</h2>
                <p className="text-gray-600">{first}<br />{second}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg md:p-10 lg:col-span-2">
                <h2 className="mb-2 text-3xl font-bold">Send Us a Message</h2>
                <p className="mb-8 text-gray-500">Fill out the form and we&apos;ll get back to you shortly.</p>
                <form action="https://formspree.io/f/xaengvpj" method="POST" className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-700">Full Name</label>
                      <input id="contact-name" name="name" type="text" required placeholder="John Doe" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
                      <input id="contact-email" name="email" type="email" required placeholder="john@example.com" className={fieldClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-gray-700">Phone Number</label>
                      <input id="contact-phone" name="phone" type="tel" placeholder="+1 234 567 890" className={fieldClass} />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-gray-700">Subject</label>
                      <select id="contact-subject" name="subject" required defaultValue="" className={fieldClass}>
                        <option value="" disabled>Select a topic</option>
                        <option>Product Inquiry</option>
                        <option>Order Support</option>
                        <option>Warranty Claim</option>
                        <option>Bulk Purchase</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-700">Message</label>
                    <textarea id="contact-message" name="message" rows="5" required placeholder="Write your message here..." className={`${fieldClass} resize-none`} />
                  </div>
                  <button type="submit" className="w-full rounded-full bg-blue-600 px-10 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 md:w-auto">
                    Send Message <i className="fa-solid fa-paper-plane ml-2" aria-hidden="true" />
                  </button>
                </form>
              </div>

              <aside className="space-y-6">
                <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                  <h2 className="mb-4 flex items-center text-lg font-bold">
                    <i className="fa-solid fa-clock mr-2 text-blue-600" aria-hidden="true" />Business Hours
                  </h2>
                  <ul className="space-y-3 text-sm">
                    <li className="flex justify-between"><span className="text-gray-600">Monday - Friday</span><strong>9am - 8pm</strong></li>
                    <li className="flex justify-between"><span className="text-gray-600">Saturday</span><strong>10am - 6pm</strong></li>
                    <li className="flex justify-between"><span className="text-gray-600">Sunday</span><strong className="text-red-500">Closed</strong></li>
                  </ul>
                </section>
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
                  <iframe
                    title="MobiTech store location map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                    loading="lazy"
                    className="h-[250px] w-full border-0"
                  />
                </div>
                <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-md">
                  <h2 className="mb-2 font-bold"><i className="fa-solid fa-headset mr-2" aria-hidden="true" />Need Instant Help?</h2>
                  <p className="mb-4 text-sm text-blue-100">Chat with us on WhatsApp for quick responses.</p>
                  <a href="https://wa.me/1234567890" className="inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-blue-700 transition hover:bg-gray-100">
                    <i className="fa-brands fa-whatsapp mr-1" aria-hidden="true" />Chat Now
                  </a>
                </section>
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Frequently Asked Questions</h2>
              <p className="text-gray-600">Quick answers to common questions.</p>
            </div>
            <div role="tablist" aria-label="Frequently asked questions" aria-orientation="vertical" className="mb-6 flex flex-col gap-2">
              {faqs.map(({ question }, index) => (
                <button
                  key={question}
                  id={`faq-tab-${index + 1}`}
                  type="button"
                  role="tab"
                  aria-controls={`faq-panel-${index + 1}`}
                  aria-selected={activeFaq === index}
                  tabIndex={activeFaq === index ? 0 : -1}
                  onClick={() => setActiveFaq(index)}
                  onKeyDown={(event) => handleFaqKeyDown(event, index)}
                  className={`flex w-full items-center justify-between rounded-xl border px-5 py-4 text-left font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 ${
                    activeFaq === index ? 'border-blue-200 bg-blue-50 text-blue-700' : 'border-gray-100 bg-gray-50 text-gray-800 hover:shadow-md'
                  }`}
                >
                  <span>{question}</span>
                  <i className={`fa-solid fa-chevron-down text-blue-600 transition ${activeFaq === index ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
              ))}
            </div>
            {faqs.map(({ answer, question }, index) => (
              <div
                key={question}
                id={`faq-panel-${index + 1}`}
                role="tabpanel"
                aria-labelledby={`faq-tab-${index + 1}`}
                hidden={activeFaq !== index}
                tabIndex="0"
                className="rounded-xl border border-gray-100 bg-gray-50 p-5"
              >
                <p className="text-sm text-gray-600">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
