'use client';

import { motion } from 'framer-motion';
import { Users, Calendar } from 'lucide-react';

const ClubInformation = () => {
  const clubs = [
    {
      name: 'Club Gamma',
      description: 'Professional organization for electrical and electronics engineers, fostering innovation and technical excellence.',
      members: 150,
      events: 12,
      color: 'bg-blue-500',
      logo: '/img/club/Club_Gamma.png',
      faculty: ['Dr. Mrugendra Rahevar', 'Prof. Ronak R Patel', 'Prof. Trusha Patel', 'Prof. Vaishali Koria']
    },
    {
      name: 'Cyber Security Club',
      description: 'Association for Computing Machinery, advancing computing as a science and profession.',
      members: 120,
      events: 8,
      color: 'bg-red-500',
      logo: '/img/club/Cyber_Security.png',
      faculty: ['Dr.Martin Parmar', 'Prof. Parmanand Patel', 'Prof. Krunal Maheriya']
    },
    {
      name: 'Machine Learning Club',
      description: 'Computer Society of India, promoting IT education and research among students.',
      members: 200,
      events: 15,
      color: 'bg-green-500',
      logo: '/img/club/ML_Club.webp',
      faculty: ['Dr. Mrugendra Rahevar', 'Dr. Ronak N Patel', 'Dr. Dhaval Bhoi']
    },
    {
      name: 'Tribe of Creativity',
      description: 'CREATIVE CULTURE',
      members: 180,
      events: 10,
      color: 'bg-purple-500',
      logo: '/img/club/CC.jpg',
      faculty: ['Prof. Trusha Patel', 'Prof. Rikita Chokshi']
    },
  ];

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/60" />
        <img
          src="/img/intro-carousel/2.jpg"
          alt="Club Background"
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
          {/* Optional Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium mb-6 border border-white/20">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
            Student Clubs & Communities
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Club <span className="text-blue-400">Information</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full" />
        </motion.div>

        {/* Glassmorphism Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {clubs.map((club, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
              }}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
            >
              {/* Club Logo */}
              <img
                src={club.logo}
                alt={club.name}
                className="w-20 h-20 object-contain mx-auto mb-8 filter drop-shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23f3f4f6' rx='16'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='Arial' font-size='12' fill='%236b7280'%3E${club.name}%3C/text%3E%3C/svg%3E`;
                }}
              />

              {/* Club Name */}
              <h3 className="text-xl font-bold text-white mb-3">
                {club.name}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {club.description}
              </p>

              {/* Faculty Section */}
              <div className="mb-4">
                <h4 className="text-white font-semibold text-sm mb-2 text-center">Faculty Coordinators:</h4>
                <div className="flex flex-col items-center space-y-1">
                  {club.faculty.map((facultyMember, idx) => (
                    <p key={idx} className="text-gray-300 text-xs mb-0 text-center">
                      {facultyMember}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClubInformation;
