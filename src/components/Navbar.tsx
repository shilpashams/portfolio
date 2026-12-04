import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 text-3xl font-bold text-gray-900">
          <img
            src="/ChatGPT_Image_Sep_17,_2026,_01_57_50_PM.png"
            alt="SS Logo"
            className="h-9 w-9 rounded object-cover shadow-sm"
          />
          Shilpa Sharma
        </a>
      </div>
    </nav>
  );
}
