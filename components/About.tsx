'use client';

import { motion } from 'framer-motion';
import { data } from '../data/config';

const About = () => {
  const features = [
    {
      title: 'Academic Excellence',
      items: [
        'Industry-aligned curriculum',
        'Experienced faculty',
        'State-of-the-art laboratories',
        'Strong industry connections'
      ]
    },
    {
      title: 'Research & Innovation',
      items: [
        '8 specialized research labs',
        '250+ research publications',
        'Active funded projects',
        'Regular workshops and conferences'
      ]
    },
    {
      title: 'Career Development',
      items: [
        '95% placement rate',
        'Top-tier company recruitment',
        'Career counseling programs',
        'Alumni network support'
      ]
    }
  ];

  return (
    <section className="py-20 lg:py-24 bg-gray-50">
      <div className="container-custom mx-auto px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-blue-600">Our Department</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-8" />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            The Department of Computer Engineering offers <span className="font-semibold text-blue-600">120 seats</span> in B.Tech. (CE) and <span className="font-semibold text-blue-600">18 seats</span> in M.Tech., providing world-class education in computer science and engineering.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{
                y: -6,
                boxShadow: '0 25px 50px rgba(0,0,0,0.08)',
              }}
              className="relative bg-white rounded-2xl p-8 shadow-md border border-gray-100 transition-all duration-300 group h-full flex flex-col"
            >
              {/* Content */}
              <div className="relative flex items-center gap-5 flex-1">
                {/* Text */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 mb-1.5">{feature.title}</h3>
                  <ul className="space-y-3">
                    {feature.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-gray-600 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
