import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // If not on home page, always show solid background
  const navClass = isHome && !isScrolled 
    ? 'bg-transparent py-5' 
    : 'bg-secondary py-4 shadow-lg';

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    if (!isHome) return; // If not home, standard link behavior handles it (or we need to redirect to home#id)
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navClass}`}>
      <div className="container mx-auto px-5 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold text-white font-heading flex items-center gap-2.5">
          <i className="fa-solid fa-helmet-safety text-primary"></i> IRONCLAD
        </Link>
        
        <div className="md:hidden flex flex-col gap-1.5 cursor-pointer" onClick={toggleMenu}>
          <span className={`w-8 h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-8 h-0.5 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-8 h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </div>

        <ul className={`md:flex gap-8 items-center ${isMenuOpen ? 'absolute top-full left-0 w-full bg-secondary p-5 flex flex-col' : 'hidden'}`}>
          <li>
            {isHome ? (
              <a href="#home" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors" onClick={() => scrollToSection('home')}>Home</a>
            ) : (
              <Link to="/" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors">Home</Link>
            )}
          </li>
          <li>
            {isHome ? (
              <a href="#about" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors" onClick={() => scrollToSection('about')}>About</a>
            ) : (
              <Link to="/#about" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors">About</Link>
            )}
          </li>
          <li>
            {isHome ? (
              <a href="#services" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors" onClick={() => scrollToSection('services')}>Services</a>
            ) : (
              <Link to="/#services" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors">Services</Link>
            )}
          </li>
          <li>
            {isHome ? (
              <a href="#careers" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors" onClick={() => scrollToSection('careers')}>Careers</a>
            ) : (
              <Link to="/#careers" className="text-white font-semibold text-sm uppercase hover:text-primary transition-colors">Careers</Link>
            )}
          </li>
          <li>
            {isHome ? (
              <a href="#contact" className="bg-primary text-secondary px-5 py-2.5 rounded-sm font-heading font-semibold uppercase hover:bg-white hover:text-secondary transition-colors inline-block" onClick={() => scrollToSection('contact')}>Contact Us</a>
            ) : (
              <Link to="/#contact" className="bg-primary text-secondary px-5 py-2.5 rounded-sm font-heading font-semibold uppercase hover:bg-white hover:text-secondary transition-colors inline-block">Contact Us</Link>
            )}
          </li>
           <li><Link to="/admin/login" className="text-gray-400 text-xs uppercase hover:text-white transition-colors">Admin</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
