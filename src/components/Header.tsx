import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMemory, FaUser, FaBook, FaHome, FaBars, FaTimes } from 'react-icons/fa';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { name: 'Accueil', icon: <FaHome /> },
    { name: 'Biographies', icon: <FaBook /> },
    { name: 'Souvenirs', icon: <FaMemory /> },
    { name: 'Compte', icon: <FaUser /> },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white bg-opacity-90 shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaMemory className="text-2xl md:text-3xl mr-2 text-[#7B1FA2]" />
          <h1 className={`text-xl md:text-2xl font-bold ${scrolled ? 'text-[#7B1FA2]' : 'text-white'}`}>
            MémoiresFamiliales
          </h1>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <motion.a
              key={index}
              href="#"
              className={`flex items-center text-sm font-medium hover:text-[#40E0D0] ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-1">{link.icon}</span>
              {link.name}
            </motion.a>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-[#7B1FA2] hover:bg-[#6A1B9A] text-white rounded-full font-medium text-sm transition-all duration-300"
          >
            Connexion
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={toggleMobileMenu}
            className={`p-2 focus:outline-none ${scrolled ? 'text-gray-800' : 'text-white'}`}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="container mx-auto px-4 py-3">
            {navLinks.map((link, index) => (
              <motion.a
                key={index}
                href="#"
                className="flex items-center py-3 text-gray-800 border-b border-gray-200"
                whileTap={{ scale: 0.95 }}
              >
                <span className="mr-3 text-[#7B1FA2]">{link.icon}</span>
                {link.name}
              </motion.a>
            ))}
            <div className="py-3">
              <button className="w-full py-2 bg-[#7B1FA2] hover:bg-[#6A1B9A] text-white rounded-full font-medium text-sm transition-all duration-300">
                Connexion
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
