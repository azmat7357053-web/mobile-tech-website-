import { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout.jsx';

const inputClass = 'w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500';

function FormField({ id, label, type = 'text', placeholder, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">{label}</label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

export default function Register() {
  const [accountType, setAccountType] = useState('personal');
  const [notice, setNotice] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setNotice('Account registration is not connected to an account service yet.');
  }

  return (
    <SiteLayout>
      <main className="flex min-h-[70vh] items-center justify-center px-4 py-20">
        <section className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-8 shadow-xl md:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl text-blue-600">
              <i className="fa-solid fa-user-plus" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Create an Account</h1>
            <p className="mt-2 text-gray-500">Choose your account type and get started</p>
          </div>

          <div role="tablist" aria-label="Account type" aria-orientation="horizontal" className="mb-7 flex gap-2 rounded-xl bg-gray-100 p-1">
            {[
              { key: 'personal', label: 'Personal', icon: 'fa-user' },
              { key: 'business', label: 'Business', icon: 'fa-briefcase' },
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                id={`tab-${key}`}
                type="button"
                role="tab"
                aria-controls={`panel-${key}`}
                aria-selected={accountType === key}
                tabIndex={accountType === key ? 0 : -1}
                onClick={() => {
                  setAccountType(key);
                  setNotice('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    setAccountType(key === 'personal' ? 'business' : 'personal');
                  }
                }}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 ${
                  accountType === key ? 'bg-white text-blue-700 shadow' : 'text-gray-600 hover:text-blue-700'
                }`}
              >
                <i className={`fa-solid ${icon}`} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          <section id="panel-personal" role="tabpanel" aria-labelledby="tab-personal" hidden={accountType !== 'personal'}>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <FormField id="name" label="Full Name" placeholder="John Doe" autoComplete="name" />
              <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" />
              <FormField id="password" label="Password" type="password" placeholder="Create a password" autoComplete="new-password" />
              <FormField id="confirm_password" label="Confirm Password" type="password" placeholder="Confirm your password" autoComplete="new-password" />
              <div className="flex items-start">
                <input id="terms" name="terms" type="checkbox" required className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
                </label>
              </div>
              <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700">
                Create Personal Account
              </button>
            </form>
          </section>

          <section id="panel-business" role="tabpanel" aria-labelledby="tab-business" hidden={accountType !== 'business'}>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <FormField id="company_name" label="Company Name" placeholder="Acme Inc." autoComplete="organization" />
              <FormField id="business_email" label="Work Email" type="email" placeholder="you@company.com" autoComplete="email" />
              <FormField id="business_name" label="Your Full Name" placeholder="John Doe" autoComplete="name" />
              <FormField id="business_password" label="Password" type="password" placeholder="Create a password" autoComplete="new-password" />
              <div className="flex items-start">
                <input id="business_terms" name="business_terms" type="checkbox" required className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label htmlFor="business_terms" className="ml-2 text-sm text-gray-600">
                  I agree to the <a href="#" className="text-blue-600 hover:underline">Business Terms</a> and <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
                </label>
              </div>
              <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700">
                Create Business Account
              </button>
            </form>
          </section>

          {notice && <p className="mt-4 text-sm text-amber-700" role="status">{notice}</p>}
          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">Sign in here</Link>
          </p>
        </section>
      </main>
    </SiteLayout>
  );
}
