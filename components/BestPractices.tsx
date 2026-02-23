'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Award, Monitor, Handshake, Video, Users } from 'lucide-react';

const BestPractices = () => {
  const practices = [
    {
      icon: MessageCircle,
      title: 'Project-Based Learning',
      description: 'Focus on practical and project-based learning methodologies to enhance real-world problem-solving skills.',
      accent: 'from-amber-400 to-orange-500',
      accentBorder: 'border-amber-400',
      accentBg: 'bg-amber-50',
      accentText: 'text-amber-600',
      number: '01',
    },
    {
      icon: Award,
      title: 'Pre-Placement Training',
      description: 'Comprehensive pre-placement orientation activities to prepare students for successful careers.',
      accent: 'from-emerald-400 to-teal-500',
      accentBorder: 'border-emerald-400',
      accentBg: 'bg-emerald-50',
      accentText: 'text-emerald-600',
      number: '02',
    },
    {
      icon: Monitor,
      title: 'Personal Career Counseling',
      description: 'One-to-one student career counseling throughout graduation for personalized guidance.',
      accent: 'from-violet-400 to-purple-500',
      accentBorder: 'border-violet-400',
      accentBg: 'bg-violet-50',
      accentText: 'text-violet-600',
      number: '03',
    },
    {
      icon: Handshake,
      title: 'Industry Interaction',
      description: 'Regular student-industry interaction programs for exposure to real-world challenges.',
      accent: 'from-rose-400 to-pink-500',
      accentBorder: 'border-rose-400',
      accentBg: 'bg-rose-50',
      accentText: 'text-rose-600',
      number: '04',
    },
    {
      icon: Video,
      title: 'Continuous Evaluation',
      description: 'Regular assessments and feedback mechanisms to track student progress and ensure learning outcomes.',
      accent: 'from-cyan-400 to-blue-500',
      accentBorder: 'border-cyan-400',
      accentBg: 'bg-cyan-50',
      accentText: 'text-cyan-600',
      number: '05',
    },
    {
      icon: Users,
      title: 'Collaborative Learning Environment',
      description: 'Learning through expert sessions and video lectures with peer collaboration and interactive discussions.',
      accent: 'from-indigo-400 to-purple-500',
      accentBorder: 'border-indigo-400',
      accentBg: 'bg-indigo-50',
      accentText: 'text-indigo-600',
      number: '06',
    }
  ];

  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      {/* Soft neutral background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-gray-50 to-stone-100" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 container-custom mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-1.5 bg-white rounded-full text-gray-500 text-xs font-semibold uppercase tracking-widest mb-5 shadow-sm border border-gray-200">
            What Sets Us Apart
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">Practices</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Industry-leading practices and innovative teaching methodologies that ensure our students receive the best education.
          </p>
        </motion.div>

        {/* Cards — 2×2 grid with staggered vertical offset on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {practices.map((practice, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{
                y: -6,
                boxShadow: '0 25px 50px rgba(0,0,0,0.08)',
              }}
              className="relative bg-white rounded-2xl p-7 shadow-md border border-gray-100 transition-all duration-300 group h-full flex flex-col"
            >
              {/* Left accent bar */}
              <div className={`absolute left-0 top-6 bottom-6 w-1 rounded-full bg-gradient-to-b ${practice.accent}`} />

              
              <div className="relative flex items-center gap-5 flex-1">
                {/* Icon */}
                <div className={`flex-shrink-0 w-12 h-12 ${practice.accentBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <practice.icon className={`w-6 h-6 ${practice.accentText}`} />
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 mb-1.5">{practice.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed min-h-[3rem]">{practice.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestPractices;
