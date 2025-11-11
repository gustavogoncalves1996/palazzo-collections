import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/property/');

  const scrollToSection = (id: string) => {
    if (isDetailPage) {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const handleLogoClick = () => {
    if (isDetailPage) {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="max-w-[100rem] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={handleLogoClick}
            className="text-2xl font-light tracking-wider hover:text-gray-600 transition-colors"
          >
            PALAZZO COLLECTIONS
          </button>

          <div className="hidden md:flex items-center space-x-16 lg:space-x-24">
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm tracking-wide hover:text-gray-600 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('properties')}
              className="text-sm tracking-wide hover:text-gray-600 transition-colors"
            >
              Properties
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 space-y-4 border-t border-gray-100">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-sm tracking-wide hover:text-gray-600 transition-colors py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('properties')}
              className="block w-full text-left text-sm tracking-wide hover:text-gray-600 transition-colors py-2"
            >
              Properties
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
