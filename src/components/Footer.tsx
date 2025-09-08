import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.footer 
      className="bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0] text-white pt-12 pb-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={footerAnimation}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <motion.div variants={itemAnimation}>
            <h3 className="text-xl font-bold mb-4 border-b border-white pb-2">À propos</h3>
            <p className="text-sm leading-relaxed mb-4">
              MémoiresFamiliales est une plateforme dédiée à la préservation de l'histoire familiale et à la transmission de l'héritage mémoriel à travers la publication de biographies et l'archivage de souvenirs.
            </p>
            <div className="flex space-x-4">
              {[FaFacebook, FaTwitter, FaInstagram, FaYoutube].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white bg-opacity-20 p-2 rounded-full hover:bg-opacity-40 transition-all duration-300"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div variants={itemAnimation}>
            <h3 className="text-xl font-bold mb-4 border-b border-white pb-2">Liens rapides</h3>
            <ul className="space-y-2">
              {['Accueil', 'Biographies', 'Souvenirs', 'Familles', 'Comment ça marche', 'Tarifs', 'Blog'].map((item, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <a href="#" className="hover:underline transition-all duration-300 text-sm flex items-center">
                    <span className="mr-2">➔</span> {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemAnimation}>
            <h3 className="text-xl font-bold mb-4 border-b border-white pb-2">Contact</h3>
            <ul className="space-y-3">
              {[
                { icon: <FaMapMarkerAlt />, text: '15 rue des Souvenirs, 75001 Paris' },
                { icon: <FaPhone />, text: '01 23 45 67 89' },
                { icon: <FaEnvelope />, text: 'contact@memoiresfamiliales.fr' }
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="mr-3 mt-1">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemAnimation}>
            <h3 className="text-xl font-bold mb-4 border-b border-white pb-2">Newsletter</h3>
            <p className="text-sm mb-4">
              Inscrivez-vous à notre newsletter pour recevoir nos conseils et astuces pour préserver votre histoire familiale.
            </p>
            <div className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="px-4 py-2 rounded-full text-gray-800 w-full focus:outline-none focus:ring-2 focus:ring-[#40E0D0]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#7B1FA2] font-medium py-2 px-4 rounded-full hover:bg-opacity-90 transition-all duration-300"
              >
                S'abonner
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div 
          className="border-t border-white border-opacity-20 mt-8 pt-6 text-sm text-center"
          variants={itemAnimation}
        >
          <p>© 2025 MémoiresFamiliales. Tous droits réservés.</p>
          <div className="mt-2 flex justify-center space-x-4">
            <a href="#" className="hover:underline">Politique de confidentialité</a>
            <span>|</span>
            <a href="#" className="hover:underline">Conditions d'utilisation</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
