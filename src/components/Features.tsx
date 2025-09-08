import React from 'react';
import { motion } from 'framer-motion';
import { FaBook, FaUsers, FaLock, FaCloudUploadAlt } from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaBook size={32} />,
      title: 'Archivage de Souvenirs',
      description: 'Préservez vos photos, récits et vidéos dans un espace numérique sécurisé, accessible pour les générations futures.',
      color: '#7B1FA2',
    },
    {
      icon: <FaUsers size={32} />,
      title: 'Collaboration Familiale',
      description: 'Invitez les membres de votre famille à contribuer et enrichir les biographies avec leurs propres anecdotes et documents.',
      color: '#40E0D0',
    },
    {
      icon: <FaLock size={32} />,
      title: 'Gestion des Accès',
      description: 'Contrôlez qui peut voir et modifier les biographies avec différents niveaux d\'accès personnalisables.',
      color: '#7B1FA2',
    },
    {
      icon: <FaCloudUploadAlt size={32} />,
      title: 'Partage Intergénérationnel',
      description: 'Facilitez la transmission de l\'héritage mémoriel entre les différentes générations de votre famille.',
      color: '#40E0D0',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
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

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#7B1FA2]">
            Fonctionnalités Principales
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez comment notre plateforme vous aide à préserver et partager votre histoire familiale
            de manière simple et sécurisée.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="p-6">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <div className="text-[#7B1FA2]">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-center text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
              </div>
              <div className="h-1 w-full" style={{ backgroundColor: feature.color }}></div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] text-white rounded-full font-medium text-lg hover:shadow-lg transition-all duration-300"
          >
            Explorer Toutes les Fonctionnalités
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
