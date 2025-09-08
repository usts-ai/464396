import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({ 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: 'easeOut' } 
    });
  }, [controls]);

  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Image de fond avec effet parallax */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#7B1FA2]/60 to-[#40E0D0]/60" />
        <motion.div 
          initial={{ scale: 1.2 }}
          animate={{ 
            y: [0, -20, 0],
            scale: [1.2, 1.15, 1.2]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 30,
            ease: "linear"
          }}
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '100%',
            width: '100%'
          }}
        />
      </div>

      <div className="container mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Préservez vos{' '}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#40E0D0] relative inline-block"
            >
              histoires familiales
              <motion.svg
                width="100%"
                height="8"
                viewBox="0 0 300 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute -bottom-2 left-0 w-full"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
              >
                <path
                  d="M1 5.5C57.3333 1.66667 172 -1.6 299 5"
                  stroke="#40E0D0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </motion.span>{' '}
            pour les générations futures
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Une plateforme intuitive pour créer, partager et préserver les récits inspirants 
            des personnes qui ont marqué votre vie.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-[#7B1FA2] text-white rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-[#6A1B9A] transition-all duration-300"
            >
              Démarrer maintenant
              <FaArrowRight size={16} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-full font-medium text-lg hover:bg-white hover:text-[#7B1FA2] transition-all duration-300"
            >
              Comment ça marche
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          >
            <motion.div
              animate={{ 
                y: [0, 12, 0], 
                opacity: [0.4, 1, 0.4] 
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2,
                ease: "easeInOut"
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
