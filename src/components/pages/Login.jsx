import { useState } from 'react';
import { Link } from 'react-router-dom';
import SiteLayout from '../layouts/SiteLayout.jsx';

export default function Login() {
  const [notice, setNotice] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setNotice('Sign-in is not connected to an account service yet.');
  }

  return (
    <SiteLayout>
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-16">
        <section className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-lg sm:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
            <p className="mt-2 text-gray-600">Sign in to your MobiTech account</p>
          </div>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="login-email">Email address</label>
              <input
                autoComplete="email"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                id="login-email"
                name="email"
                required
                type="email"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor="login-password">Password</label>
              <input
                autoComplete="current-password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                id="login-password"
                name="password"
                required
                type="password"
              />
            </div>
            <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              Sign In
            </button>
            {notice && <p className="text-sm text-amber-700" role="status">{notice}</p>}
          </form>
          <p className="mt-6 text-center text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link className="font-semibold text-blue-600 hover:text-blue-700" to="/register">Sign up</Link>
          </p>
        </section>
      </main>
    </SiteLayout>
  );
}
