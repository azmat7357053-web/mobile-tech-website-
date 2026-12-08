import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import About from './components/pages/About.jsx';
import Contact from './components/pages/Contact.jsx';
import Home from './components/pages/Home.jsx';
import Login from './components/pages/Login.jsx';
import Register from './components/pages/Register.jsx';
import './App.css';

const pageTitles = {
  '/': 'Home | MobiTech - Buy Latest Smartphones',
  '/about-us': 'About Us | MobiTech - Founded by M. Azmat Abbas',
  '/contact-us': 'Contact Us | MobiTech',
  '/login': 'Sign In | MobiTech',
  '/register': 'Sign Up | MobiTech',
};

function ScrollToRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] || 'MobiTech';
  }, [pathname]);

  return (
    <>
      <ScrollToRoute />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
