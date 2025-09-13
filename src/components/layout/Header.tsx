import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header 
      className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] shadow-md fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.div 
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
            animate={{ 
              rotateY: [0, 360],
            }}
            transition={{ 
              repeat: Infinity,
              repeatType: "loop",
              duration: 10,
              ease: "linear" 
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12zm-1-5a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zm1-3a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
            </svg>
          </motion.div>
          <h1 className="text-white text-xl font-bold">CallBot Pro</h1>
        </motion.div>
        
        <div className="hidden md:flex space-x-6">
          {['Dashboard', 'Missions', 'Voix', 'Intégrations', 'Statistiques', 'Support'].map((item) => (
            <motion.a
              key={item}
              href="#"
              className="text-white hover:text-blue-100 font-medium"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            className="hidden md:flex items-center space-x-1 bg-white text-[#007BFF] px-4 py-1.5 rounded-full font-medium text-sm"
            whileHover={{ scale: 1.05, backgroundColor: "#f0f9ff" }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Nouvelle Mission</span>
          </motion.button>
          
          {/* Menu hamburger pour mobile */}
          <motion.button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <motion.div
          className="bg-[#007BFF] md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-3">
            {['Dashboard', 'Missions', 'Voix', 'Intégrations', 'Statistiques', 'Support'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="block py-2 text-white hover:text-blue-100 font-medium"
                whileTap={{ scale: 0.98 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              className="flex items-center space-x-1 bg-white text-[#007BFF] px-4 py-1.5 rounded-full font-medium text-sm my-2"
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Nouvelle Mission</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
