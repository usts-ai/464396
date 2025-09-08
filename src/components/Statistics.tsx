import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { statistics } from '../data/mockData';

const Statistics: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { 
      label: 'Biographies', 
      value: statistics.totalBiographies,
      color: '#7B1FA2',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"></path>
        </svg>
      )
    },
    { 
      label: 'Souvenirs', 
      value: statistics.totalMemories,
      color: '#40E0D0',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd"></path>
        </svg>
      )
    },
    { 
      label: 'Photos', 
      value: statistics.totalPhotos,
      color: '#7B1FA2', 
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path>
        </svg>
      )
    },
    { 
      label: 'Vidéos', 
      value: statistics.totalVideos,
      color: '#40E0D0',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
        </svg>
      )
    },
    { 
      label: 'Familles', 
      value: statistics.totalFamilies,
      color: '#7B1FA2',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
        </svg>
      )
    }
  ];

  const StatCard = ({ stat, index }: { stat: typeof stats[0], index: number }) => {
    return (
      <motion.div 
        className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        {/* Cercle décoratif */}
        <div 
          className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10"
          style={{ backgroundColor: stat.color }}
        ></div>
        
        <div className="flex items-center mb-4">
          <div className="mr-4" style={{ color: stat.color }}>
            {stat.icon}
          </div>
          <h3 className="text-lg font-semibold text-gray-700">{stat.label}</h3>
        </div>
        
        <div className="relative">
          <motion.span 
            className="text-4xl font-bold block"
            style={{ color: stat.color }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
          >
            {stat.value}
          </motion.span>
          <motion.div 
            className="absolute -bottom-1 left-0 h-1 rounded-full"
            style={{ backgroundColor: stat.color }}
            initial={{ width: 0 }}
            animate={isInView ? { width: "50%" } : {}}
            transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
          ></motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#7B1FA2]">
            Notre impact en chiffres
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez combien de familles préservent déjà leurs souvenirs et histoires sur notre plateforme
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
