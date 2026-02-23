'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function MTechAdmission() {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= Banner Section ================= */}
      <div className="relative h-[500px]">
        <Image
          src="/img/intro-carousel/1.jpg"
          alt="MTech Banner"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center text-white px-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              M.Tech Admission Open
              <br />
              <span className="text-blue-400">2023-24</span>
            </h1>

            <Link
              href="#"
              className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
            >
              Application Form
            </Link>
          </div>
        </div>
      </div>

      {/* ================= Tabs Navigation ================= */}
      <div className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            {['about', 'labs', 'downloads', 'gallery', 'testimonials', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 border-b-2 font-medium capitalize ${activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                {tab === 'about' && 'About Us'}
                {tab === 'labs' && 'Super Speciality Labs'}
                {tab === 'downloads' && 'Downloads'}
                {tab === 'gallery' && 'Gallery'}
                {tab === 'testimonials' && 'Testimonials'}
                {tab === 'contact' && 'Contact Us'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ================= Content Section ================= */}
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* ================= ABOUT ================= */}
        {activeTab === 'about' && (
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">About Department</h2>

              <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-600 mb-6">
                Chandubhai S. Patel Institute of Technology was established in 2000.
                The Computer Engineering Department is committed to excellence in teaching and research.
              </blockquote>

              <div className="space-y-3">
                <p><strong>Duration:</strong> 2 Years (Semester System)</p>
                <p><strong>Teaching Mode:</strong> Offline</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                'From printing "Hello World" in Turbo C++ to competing and beating students of IITs and NIT\'s, that\'s level of resources CHARUSAT provides to their students.',
                'Academic Enrichment through MOOC',
                'One-to-One Student Counseling',
              ].map((feature, i) => (
                <div key={i} className="bg-blue-600 text-white p-6 rounded-lg text-sm font-semibold">
                  {feature}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= LABS ================= */}
        {activeTab === 'labs' && (
          <div>
            <h2 className="text-3xl font-bold text-center mb-8">
              Super Speciality Labs
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                'Big Data Analytics Lab',
                'IoT Lab',
                'Machine Learning Lab',
                'High Speed Networking Lab',
                'Full Stack Development Lab',
                'Open Source Development Lab',
              ].map((lab, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg">
                  {lab}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= DOWNLOADS ================= */}
        {activeTab === 'downloads' && (
          <div>
            <h2 className="text-3xl font-bold text-center mb-8">Downloads</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Department Brochure', file: 'CE_Flyer_2023.pdf' },
                { title: 'Syllabus', file: 'MTech_CE_Full_Booklet_2024-25_CBCS.pdf' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={`/files/${item.file}`}
                  target="_blank"
                  className="bg-white p-6 rounded-lg shadow hover:shadow-lg block"
                >
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-500">Click to download</p>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* ================= GALLERY ================= */}
        {activeTab === 'gallery' && (
          <div>
            <h2 className="text-3xl font-bold text-center mb-8">Life @ CHARUSAT</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div key={num} className="relative h-48 rounded-lg overflow-hidden shadow">
                  <Image
                    src={`/img/life/${num}.JPG`}
                    alt={`Gallery ${num}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TESTIMONIALS ================= */}
        {activeTab === 'testimonials' && (
          <div className="bg-gradient-to-br from-[#e0f7fa] to-[#bbdefb] py-20 min-h-screen flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-6">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
                What Our <span className="text-[#3b82f6]">Students Say</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-[#60a5fa] to-[#22d3ee] mx-auto rounded-full mb-12" />

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Mr. Vishvadeepsih Gohil',
                    batch: 'Batch 2010-2014',
                    role: 'Assistant Commissioner of Tribal Development, Government of Gujarat, India.',
                    text: 'I completed my B.Tech in Computer Engineering (2010-2014) at CSPIT, an experience that profoundly shaped my academic trajectory. The dedicated faculty at CSPIT played a crucial role in honing my skills and creating an enriching learning atmosphere...',
                    image: '/img/testimonial-23_3.jpg',
                    rating: 5,
                  },
                  {
                    name: 'Brij Patel',
                    batch: 'Batch 16CE065',
                    role: 'Software Developer at Thomson Reuters North York, Ontario, Canada',
                    text: 'From printing "Hello World" in Turbo C++ to competing and beating students of IITs and NIT\'s not once but thrice in hackathons, that\'s level of resources CHARUSAT provides to their students...',
                    image: '/img/testimonial-23_4.jpg',
                    rating: 5,
                  },
                  {
                    name: 'Keyur Talati',
                    batch: 'Sr. Security Analyst at FireCompass Bengaluru, Karnataka, India',
                    role: '',
                    text: 'CHARUSATS\' computer department (cspit-ce) provided me with the chance to interact with other people and pick up new skills. I\'ve gotten a lot of help from faculties and placement office...',
                    image: '/img/testimonial-23_1.jpg',
                    rating: 5,
                  },
                ].map((testimonial, index) => (
                  <div key={index} className="bg-white/60 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 relative border border-white/30">
                    {/* Decorative Quote Icon */}
                    <div className="absolute top-4 right-4 opacity-10">
                      <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    {/* Star Rating */}
                    <div className="flex gap-1 justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Profile Image */}
                    <div className="flex justify-center mb-6">
                      <div className="relative">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/img/placeholder.jpg';
                          }}
                        />
                        <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-2 border-white" />
                      </div>
                    </div>

                    {/* Name and Position */}
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-semibold text-gray-800 mb-1">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-1">
                        {testimonial.batch}
                      </p>
                      {testimonial.role && (
                        <p className="text-sm text-blue-600">
                          {testimonial.role}
                        </p>
                      )}
                    </div>

                    {/* Testimonial Text */}
                    <div className="relative">
                      <p className="text-lg font-medium leading-relaxed text-gray-700">
                        "{testimonial.text}"
                      </p>
                    </div>

                    {/* Read More Link */}

                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= CONTACT ================= */}
        {activeTab === 'contact' && (
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
              <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600">+91-2697-265353</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Address</h3>
                <p className="text-gray-600">
                  U & P U. Patel Department of Computer Engineering, CHARUSAT Campus, Changa
                  <br />
                  Taluka: Petlad, Dist: Anand
                  <br />
                  Gujarat (India) 388 421
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600">hod.ce@charusat.ac.in</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="rounded-xl overflow-hidden shadow-2xl"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1493.7930778459781!2d72.81811097217066!3d22.599098128972297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e50c6991e2a29%3A0xcc1027b04ea31e7!2sThe%20U%20and%20P.U.%20Patel%20Department%20of%20Computer%20Engineering!5e0!3m2!1sen!2sin!4v1590212506539!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="w-full"
              />
            </motion.div>
          </div>
        )}

      </div>
    </div>
  );
}
