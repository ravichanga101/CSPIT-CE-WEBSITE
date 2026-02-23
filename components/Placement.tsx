'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Briefcase, GraduationCap, Award } from 'lucide-react';
import SectionWrapper from './ui/SectionWrapper';
import StatCard from './ui/StatCard';
import { data } from '../data/config';

const Placement = () => {
  const placementStats = [
    {
      value: '95%',
      label: 'Placement Rate',
      icon: TrendingUp,
      description: `${data.placement_year} batch`
    },
    {
      value: '1000+',
      label: 'Students Placed',
      icon: Users,
      description: 'Top companies'
    },
    {
      value: '700+',
      label: 'Higher Studies',
      icon: GraduationCap,
      description: 'Premier institutes'
    },
    {
      value: '25+',
      label: 'Dream Companies',
      icon: Award,
      description: 'Annual visits'
    }
  ];

  return (
    <SectionWrapper id="placements" background="gradient">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
        >
          <span className="gradient-text">Placement</span> Excellence
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Outstanding placement records with top-tier companies and competitive salary packages 
          that reflect the quality of education and training we provide.
        </motion.p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {placementStats.map((stat, index) => (
          <StatCard
            key={index}
            value={stat.value}
            label={stat.label}
            icon={stat.icon}
            description={stat.description}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Package Range Section */}
      {/* Highlights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/40"
        >
          <div className="flex items-center mb-4">
            <Briefcase className="w-8 h-8 text-primary-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-800">Top Recruiters</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
              Fortune 500 companies
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
              Product-based MNCs
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
              Leading startups
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-3" />
              Research organizations
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-white/40"
        >
          <div className="flex items-center mb-4">
            <Award className="w-8 h-8 text-accent-600 mr-3" />
            <h3 className="text-2xl font-bold text-gray-800">Achievements</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
              100% internship opportunities
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
              International placements
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
              Entrepreneurship support
            </li>
            <li className="flex items-center text-gray-700">
              <div className="w-2 h-2 bg-accent-500 rounded-full mr-3" />
              Alumni network strength
            </li>
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Placement;
