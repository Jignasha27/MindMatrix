
import React, { useState } from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'AI Portfolio', id: 'ai-portfolio' },
    { name: 'Brand', id: 'personal-brand' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavigation = (id: string) => {
    onNavigate(id);
    setIsOpen(false); // Close menu on navigation
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white bg-opacity-80 backdrop-blur-sm shadow-md py-4 px-6 md:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 
          className="text-xl sm:text-2xl font-bold text-gray-800 cursor-pointer"
          onClick={() => handleNavigation('home')}
        >
          Jignasha Degda
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-6 lg:space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`text-gray-700 hover:text-indigo-600 transition-colors duration-300 font-medium relative 
                ${currentPage === item.id ? 'text-indigo-600 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-indigo-600 after:scale-x-100' : 'after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-full after:bg-indigo-600 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100'}`}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-white bg-opacity-95 backdrop-blur-sm flex flex-col items-center justify-center space-y-8 md:hidden transition-opacity duration-300 ease-in-out">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`text-3xl font-bold text-gray-800 hover:text-indigo-600 transition-colors duration-300 
                ${currentPage === item.id ? 'text-indigo-600' : ''}`}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
