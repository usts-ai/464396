import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { biographies } from '../data/mockData';
import { Biography } from '../types';

const BiographyShowcase: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedBiography, setSelectedBiography] = useState<Biography | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const handleViewDetails = (bio: Biography) => {
    setSelectedBiography(bio);
  };

  const handleCloseModal = () => {
    setSelectedBiography(null);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#7B1FA2]">
            Histoires de Vie
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez les biographies inspirantes de personnes qui ont marqué l'histoire de leur famille
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {biographies.map((bio) => (
            <motion.div 
              key={bio.id}
              variants={itemVariants}
              className="relative overflow-hidden rounded-xl shadow-md h-96"
              onMouseEnter={() => setHoveredId(bio.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="absolute inset-0">
                <motion.img 
                  src={bio.imageUrl} 
                  alt={bio.personName} 
                  className="w-full h-full object-cover"
                  initial={{ scale: 1 }}
                  animate={{ scale: hoveredId === bio.id ? 1.05 : 1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
              </div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-xl font-bold text-white mb-1">{bio.personName}</h3>
                <p className="text-white/80 text-sm mb-3">{bio.birthDate} {bio.deathDate ? `- ${bio.deathDate}` : ''}</p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: hoveredId === bio.id ? 1 : 0,
                    y: hoveredId === bio.id ? 0 : 20
                  }}
                  transition={{ duration: 0.3 }}
                  className="mb-4"
                >
                  <p className="text-white/90 text-sm line-clamp-2">{bio.shortDescription}</p>
                </motion.div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-white font-bold">{bio.stories}</span>
                      <span className="text-white/80 text-xs">Récits</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-white font-bold">{bio.photos}</span>
                      <span className="text-white/80 text-xs">Photos</span>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-3 py-1 bg-[#40E0D0] text-[#7B1FA2] text-sm rounded-full font-medium hover:bg-white transition-all duration-300"
                    onClick={() => handleViewDetails(bio)}
                  >
                    Voir plus
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] text-white rounded-full font-medium hover:shadow-lg transition-all duration-300"
          >
            Découvrir toutes les histoires
          </motion.button>
        </motion.div>

        {/* Modal pour afficher les détails de la biographie */}
        {selectedBiography && (
          <motion.div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="bg-white rounded-xl overflow-hidden w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div className="md:w-2/5 h-64 md:h-auto relative">
                <img 
                  src={selectedBiography.imageUrl} 
                  alt={selectedBiography.personName} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-3/5 p-6 overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{selectedBiography.personName}</h3>
                    <p className="text-gray-500">{selectedBiography.birthDate} {selectedBiography.deathDate ? `- ${selectedBiography.deathDate}` : ''}</p>
                  </div>
                  <button 
                    onClick={handleCloseModal}
                    className="text-gray-500 hover:text-gray-800"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <p className="text-gray-700 mb-6">{selectedBiography.shortDescription}</p>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-[#7B1FA2]">{selectedBiography.stories}</span>
                    <span className="text-gray-500 text-sm">Récits</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-[#7B1FA2]">{selectedBiography.photos}</span>
                    <span className="text-gray-500 text-sm">Photos</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-[#7B1FA2]">{selectedBiography.videos}</span>
                    <span className="text-gray-500 text-sm">Vidéos</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-2xl font-bold text-[#7B1FA2]">{selectedBiography.contributors}</span>
                    <span className="text-gray-500 text-sm">Contributeurs</span>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-[#7B1FA2] text-white rounded-lg font-medium hover:bg-opacity-90 transition-all duration-300 flex-1">
                    Explorer la biographie
                  </button>
                  <button className="px-4 py-2 border border-[#7B1FA2] text-[#7B1FA2] rounded-lg font-medium hover:bg-[#7B1FA2] hover:text-white transition-all duration-300">
                    Contribuer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default BiographyShowcase;
