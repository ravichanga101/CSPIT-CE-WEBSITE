'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, Users, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { links } from '../data/config';

export default function MajorRecruiters() {
  const [isPaused, setIsPaused] = useState(false);

  // Only need 2 copies for seamless CSS loop (animate first copy off-screen, second takes its place)
  const logos = links.recruiter;

  const StatCard = ({ icon: Icon, value, label, delay }: { icon: any, value: string, label: string, delay: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        scale: 1.05,
        y: -4,
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}
      className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/30"
    >
      <div className="flex items-center justify-center mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: delay + 0.2 }}
        className="text-center"
      >
        <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          {value}
        </div>
        <div className="text-sm text-gray-600 mt-1">{label}</div>
      </motion.div>
    </motion.div>
  );

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Inline keyframes for the seamless marquee */}
      <style jsx>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-track:hover,
        .marquee-track.paused {
          animation-play-state: paused;
        }
      `}</style>

      {/* Premium Background with Radial Blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-400/5 rounded-full blur-2xl" style={{ animationDelay: '2s' }} />
        <div className="absolute inset-0 opacity-30">
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Premium Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-600 text-sm font-medium mb-6 shadow-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" />
            Trusted by Industry Leaders
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Our Major Recruiters
            </span>
          </h1>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full"
          />
        </motion.div>

        {/* Seamless Infinite Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative mb-16 -mx-6"
        >
          <div
            className="py-4"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className={`marquee-track${isPaused ? ' paused' : ''}`}>
              {/* First copy */}
              {logos.map((logo, index) => (
                <div
                  key={`a-${index}`}
                  className="flex-shrink-0 bg-white/80 backdrop-blur-lg rounded-2xl p-6 flex items-center justify-center mx-4"
                  style={{ minWidth: 180, minHeight: 100 }}
                >
                  <Image
                    src={`/${logo}`}
                    alt={`Recruiter ${index + 1}`}
                    width={140}
                    height={70}
                    className="object-contain filter brightness-110 transition-all duration-300"
                  />
                </div>
              ))}
              {/* Second copy (identical) for seamless wrap */}
              {logos.map((logo, index) => (
                <div
                  key={`b-${index}`}
                  className="flex-shrink-0 bg-white/80 backdrop-blur-lg rounded-2xl p-6 flex items-center justify-center mx-4"
                  style={{ minWidth: 180, minHeight: 100 }}
                >
                  <Image
                    src={`/${logo}`}
                    alt={`Recruiter ${index + 1}`}
                    width={140}
                    height={70}
                    className="object-contain filter brightness-110 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Premium Stats Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <StatCard icon={Building2} value="100+" label="Companies Visit Campus" delay={0.5} />
          <StatCard icon={Briefcase} value="95%" label="Placement Rate" delay={0.6} />
          <StatCard icon={Users} value="10,000+" label="Alumni Network" delay={0.7} />
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="relative z-10 text-center"
        >
          <div className="inline-flex items-center px-12 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
            <span>Join Our Elite Network</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
