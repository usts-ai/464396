import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  {
    id: '1',
    name: 'Marie Dupont',
    role: 'Utilisatrice depuis 2 ans',
    quote: 'Grâce à MémoiresFamiliales, j\'ai pu reconstruire l\'histoire de mes grands-parents que je n\'ai jamais connus. C\'est comme si un pont s\'était créé entre les générations.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80',
  },
  {
    id: '2',
    name: 'Pierre Laurent',
    role: 'Utilisateur depuis 6 mois',
    quote: 'Après le décès de ma mère, notre famille avait besoin d\'un lieu pour rassembler tous nos souvenirs. Cette plateforme nous a permis de créer un véritable mémorial digital qui nous réconforte au quotidien.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80',
  },
  {
    id: '3',
    name: 'Sophie Martin',
    role: 'Utilisatrice depuis 1 an',
    quote: 'J\'ai découvert des photos et des histoires de mes ancêtres que je n\'avais jamais vues auparavant. C\'est incroyable comme cette plateforme nous aide à préserver notre patrimoine familial.',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=crop&w=334&q=80',
  },
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const nextTestimonial = () => {
    setDirection(1);
    setCurrent(prevState => (prevState + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setCurrent(prevState => (prevState - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    
    return () => clearInterval(interval);
  }, [current, autoplay]);

  const handleMouseEnter = () => {
    setAutoplay(false);
  };

  const handleMouseLeave = () => {
    setAutoplay(true);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
      };
    },
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#7B1FA2]/10 to-[#40E0D0]/10">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#7B1FA2]">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez comment MémoiresFamiliales aide les familles à préserver leur histoire
          </p>
        </motion.div>

        <div 
          className="relative max-w-4xl mx-auto" 
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative overflow-hidden h-[400px] md:h-[300px]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={testimonials[current].id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.5 }
                }}
                className="absolute w-full h-full"
              >
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 h-full flex flex-col justify-between">
                  <div className="mb-6">
                    <FaQuoteLeft className="text-4xl text-[#40E0D0] opacity-50 mb-4" />
                    <p className="text-gray-700 text-lg italic">
                      "{testimonials[current].quote}"
                    </p>
                  </div>
                  
                  <div className="flex items-center">
                    <img 
                      src={testimonials[current].avatar} 
                      alt={testimonials[current].name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#7B1FA2]"
                    />
                    <div className="ml-4">
                      <h4 className="font-bold text-lg">{testimonials[current].name}</h4>
                      <p className="text-gray-500">{testimonials[current].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === current ? 'bg-[#7B1FA2] w-8' : 'bg-gray-300'
                }`}
                aria-label={`Témoignage ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 md:translate-x-0">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg text-[#7B1FA2] hover:bg-[#7B1FA2] hover:text-white transition-all duration-300"
            >
              <FaChevronLeft />
            </motion.button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 md:translate-x-0">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg text-[#7B1FA2] hover:bg-[#7B1FA2] hover:text-white transition-all duration-300"
            >
              <FaChevronRight />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
