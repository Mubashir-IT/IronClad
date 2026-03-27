import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-footer text-gray py-[60px] pb-5 text-center">
      <div className="container mx-auto px-5">
        <div className="flex flex-col items-center gap-5 mb-10">
          <Link to="/" className="text-[2rem] font-extrabold text-white font-heading flex items-center gap-2.5">
            <i className="fa-solid fa-helmet-safety text-primary"></i> IRONCLAD
          </Link>
          <p className="text-sm font-normal text-gray mt-1.5">Building the future with precision and integrity.</p>
          
          <div className="flex gap-5 mt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary hover:-translate-y-1 transition-all duration-300">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary hover:-translate-y-1 transition-all duration-300">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary hover:-translate-y-1 transition-all duration-300">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-secondary hover:-translate-y-1 transition-all duration-300">
              <i className="fa-brands fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-5 text-[0.85rem]">
          <p>&copy; {new Date().getFullYear()} Ironclad Construction. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;