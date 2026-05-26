import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Menu', href: '#menu' },
    { name: 'Lokasi', href: '#lokasi' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 z-50 relative">
            {/* <div className="w-10 h-10 bg-linear-to-tr from-orange-400 to-orange-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xl">J</span>
            </div> */}
            <span className={`font-bold text-xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-slate-800' : 'text-white'}`}>
              Jus <span className="text-orange-500">Buah</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-orange-500' : 'text-white/90 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="#pesan" className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg">
              Pesan via WA
            </a>
          </div>

          {/* Hamburger Icon (Mobile) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 z-50 relative group"
            aria-label="Toggle Menu"
          >
            <span 
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${scrolled || isOpen ? 'bg-slate-800' : 'bg-white'} ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`} 
            />
            <span 
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${scrolled || isOpen ? 'bg-slate-800' : 'bg-white'} ${
                isOpen ? 'opacity-0 translate-x-3' : ''
              }`} 
            />
            <span 
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ease-in-out ${scrolled || isOpen ? 'bg-slate-800' : 'bg-white'} ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`} 
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-0 left-0 w-full bg-white shadow-xl transition-all duration-500 ease-in-out overflow-hidden z-40 ${
          isOpen ? 'max-h-96 opacity-100 pt-20 pb-6' : 'max-h-0 opacity-0 pt-0 pb-0'
        }`}
      >
        <div className="flex flex-col items-center gap-6 px-5">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-slate-800 font-semibold text-lg hover:text-orange-500 w-full text-center py-2 transition-colors border-b border-slate-100 last:border-0"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#pesan" 
            onClick={() => setIsOpen(false)}
            className="w-full text-center mt-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold shadow-md transition-all"
          >
            Pesan via WA
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
