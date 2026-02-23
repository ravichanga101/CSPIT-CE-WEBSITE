'use client';

import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    {
      logo: '/img/certifications/redhat.png',
      title: 'RedHat Academy',
      faculty: 'Prof. Sarita Thummar',
      delay: 0
    },
    {
      logo: '/img/certifications/microsoft.png',
      title: 'Microsoft Certification',
      faculty: 'Dr. Ashwin Makwana',
      delay: 0.1
    },
    {
      logo: '/img/certifications/cisco.png',
      title: 'Cisco Networking',
      faculty: 'Dr. Ritesh Patel',
      delay: 0.2
    },
    {
      logo: '/img/certifications/code_unnati.png',
      title: 'Code Unnati',
      faculty: 'Prof. Asifiqbal Thakor',
      delay: 0.3
    }
  ];

  return (
    <section className="py-20 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Industry Recognized <span className="text-blue-600">Certification Courses</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Partner with leading technology companies to provide industry-recognized certifications 
            that enhance student employability and career prospects.
          </p>
        </motion.div>

        {/* Responsive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: cert.delay }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                y: -8
              }}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-center"
            >
              {/* Logo */}
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <img 
                  src={cert.logo} 
                  alt={cert.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23f3f4f6' rx='8'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-family='Arial' font-size='10' fill='%236b7280'%3E${cert.title}%3C/text%3E%3C/svg%3E`;
                  }}
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                {cert.title}
              </h3>

              {/* Faculty */}
              <p className="text-sm text-gray-600 leading-relaxed text-center">
                <strong className="font-bold">{cert.faculty}</strong>
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}  
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
