'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const CellInformation = () => {
  const cells = [
    {
      name: 'Anti-Ragging Cell',
      description:
        'Ensuring safe and ragging-free environment for all students with strict monitoring and preventive measures.',
      icon: '/img/cell/ARC.png',
      faculty: ['Dr. Dhaval Bhoi', 'Dr. Arpita Shah'],
      delay: 0,
    },
    {
      name: 'Career Development & Placement Cell',
      description:
        'Providing career guidance, training, and placement opportunities for successful professional growth.',
      icon: '/img/cell/CDPC.jpg',
      faculty: ['Dr. Ronak N Patel'],
      delay: 0.1,
    },
    {
      name: 'Charusat Startup & Innovation Center',
      description:
        'Fostering entrepreneurship and innovation through mentorship and resource support.',
      icon: '/img/cell/CSIC.png',
      faculty: ['Dr. Mrugendra Rahevar', 'Prof. Trusha Patel'],
      delay: 0.2,
    },
    {
      name: 'Equal Opportunity Cell',
      description:
        'Promoting equal opportunities and inclusive environment for all students regardless of background.',
      icon: '/img/cell/EOC.png',
      faculty: ['Dr. Dhaval Bhoi'],
      delay: 0.3,
    },
    {
      name: 'National Service Scheme',
      description:
        'Encouraging social responsibility through community service and national development programs.',
      icon: '/img/cell/NSS.png',
      faculty: ['Dr.Martin Parmar'],
      delay: 0.4,
    },
    {
      name: 'Women Development Cell',
      description:
        'Empowering women students through specialized programs and support initiatives.',
      icon: '/img/cell/WDC.jpg',
      faculty: ['Prof. Muskan Dave'],
      delay: 0.5,
    },
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/60" />
        <img
          src="/img/intro-carousel/2.jpg"
          alt="Cell Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium mb-6 border border-white/20">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            Student Support & Development
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cell <span className="text-blue-400">Information</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Glassmorphism Cards Grid - 3x3 Format */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cells.map((cell, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: cell.delay }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
              }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              {/* Icon - Larger and More Attractive */}
              <div className="w-20 h-20 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center mb-6 mx-auto border-2 border-white/30 shadow-lg">
                <Image
                  src={cell.icon}
                  alt={cell.name}
                  width={48}
                  height={48}
                  className="object-contain filter drop-shadow-lg"
                />
              </div>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-3">
                {cell.name}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {cell.description}
              </p>

              {/* Faculty */}
              <div className="mb-4">
                <h4 className="text-white font-semibold text-sm mb-2 text-center">Coordinator:</h4>
                <div className="flex flex-col items-center space-y-1">
                  {cell.faculty.map((facultyMember, idx) => (
                    <p key={idx} className="text-gray-300 text-sm mb-0 text-center">
                      {facultyMember}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >

        </motion.div>
      </div>
    </section>
  );
};

export default CellInformation;
