'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      name: 'Mr. Vishvadeepsinh Gohil',
      batch: '2010-2014',
      position: 'Assistant Commissioner of Tribal Development, Government of Gujarat, India.',
      image: '/img/testimonial-23_3.jpg',
      fullText: 'I completed my B.Tech in Computer Engineering (2010-2014) at CSPIT, an experience that profoundly shaped my academic trajectory. The dedicated faculty at CSPIT played a crucial role in honing my skills and creating an enriching learning atmosphere. Throughout my time there, I was presented with abundant opportunities that greatly enhanced my capabilities, ultimately propelling me to my current esteemed position. My success stands as a testament to high-quality education and nurturing guidance I received at CSPIT, empowering me to make significant contributions in society.',
      shortText: 'I completed my B.Tech in Computer Engineering (2010-2014) at CSPIT, an experience that profoundly shaped my academic trajectory. The dedicated faculty at CSPIT played a crucial role in honing my skills and creating an enriching learning atmosphere...',
      rating: 5,
      delay: 0
    },
    {
      id: 2,
      name: 'Brij Patel',
      batch: '16CE065',
      position: 'Software Developer at Thomson Reuters North York, Ontario, Canada',
      image: '/img/testimonial-23_4.jpg',
      fullText: 'From printing "Hello World" in Turbo C++ to competing and beating students of IITs and NIT\'s not once but thrice in hackathons, that\'s level of resources CHARUSAT provides to their students. Despite fact that I was a complete beginner in programming world, my professors at CHARUSAT saw potential in me and helped me advance to point where, in my final year, I was receiving an award and a cheque for 2,00,000 INR from deputy chief minister of Gujarat. The relationships and networks I formed at the university extended beyond four years I spent studying undergrad, but they helped me get admitted on a full scholarship to University of Alberta for my master\'s programme. I appreciate all the support, CHARUSAT.',
      shortText: 'From printing "Hello World" in Turbo C++ to competing and beating students of IITs and NIT\'s not once but thrice in hackathons, that\'s level of resources CHARUSAT provides to their students...',
      rating: 5,
      delay: 0.1
    },
    {
      id: 3,
      name: 'Keyur Talati',
      batch: '',
      position: 'Sr. Security Analyst at FireCompass Bengaluru, Karnataka, India',
      image: '/img/testimonial-23_1.jpg',
      fullText: 'CHARUSATs\' computer department (cspit-ce) provided me with the chance to interact with other people and pick up new skills. I\'ve gotten a lot of help from faculties and placement office. I appreciate the Training & Placement cell for giving me the chance to develop my abilities and for giving me a platform on which to do so. I would like to thank my wonderful university for all the support that helps me to grow in my professional career.',
      shortText: 'CHARUSATs\' computer department (cspit-ce) provided me with the chance to interact with other people and pick up new skills. I\'ve gotten a lot of help from faculties and placement office...',
      rating: 5,
      delay: 0.2
    },
    {
      id: 4,
      name: 'Yash Patel',
      batch: '',
      position: 'Security Engineer, Microsoft',
      image: '/img/testimonial-23_2.jpg',
      fullText: 'Pursuing B.Tech from CHARUSAT was life changing for me, I found faculties very positive, motivated and highly skilled in their area. I met the best people during my undergraduate who not only helped me find my passion but also always motivated to achieve more. I would also like to call out the great initiatives by professors, like Microsoft, Oracle, AWS academy sessions, Expert Seminars, Extraordinary Presentations and Labs and Experimentation. Here faculties not only focus on engineering studies but also overall development who can help you find your passion, finding guide as well as helping you balance engineering with extracurricular activities like music, art, dance and sports etc. I would highly recommend CHARUSAT for those who are passionate about Machines and wants to learn/grow, explore different areas and achieve more.',
      shortText: 'Pursuing B.Tech from CHARUSAT was life changing for me, I found faculties very positive, motivated and highly skilled in their area. I met the best people during my undergraduate...',
      rating: 5,
      delay: 0.3
    },
    {
      id: 5,
      name: 'Jigar Navadiya',
      batch: 'CE 2014 Batch',
      position: '',
      image: '/img/testimonial-5.jpg',
      fullText: 'I am really thankful CHARUSAT University & all my faculties for putting in great efforts to make me up to date with knowledge & skills. CHARUSAT University keeps updating the curriculum which helped me a lot to perform really well in my organization & took me to the interesting field of data analytics.',
      shortText: 'I am really thankful CHARUSAT University & all my faculties for putting in great efforts to make me up to date with knowledge & skills. CHARUSAT University keeps updating the curriculum...',
      rating: 5,
      delay: 0.4
    },
    {
      id: 6,
      name: 'Varshkumar Patel',
      batch: '',
      position: '',
      image: '/img/testimonial-6.jpg',
      fullText: 'As I recall my time spent at CSPIT, CHARUSAT, the most prevalent memories are those of dedicated professors who truly devoted their time and talents to making sure that my fellow classmates and I were prepared for the challenges that lay ahead. The combination of small class sizes, broad interdisciplinary specialization among faculty, and a curriculum designed to teach not only the theory of Computer Science, but also practice, culminated in a valuable education greater than the sum of its parts. So well spent was my time at CSPIT, CHARUSAT, that I felt not only confident in my abilities upon first entering the workforce, but also better prepared than my peers who had graduated from larger, research-based institutions.',
      shortText: 'As I recall my time spent at CSPIT, CHARUSAT, the most prevalent memories are those of dedicated professors who truly devoted their time and talents to making sure that my fellow classmates and I were prepared...',
      rating: 5,
      delay: 0.5
    },
  ];

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1 justify-center mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Premium Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full text-blue-600 text-sm font-medium mb-6 border border-blue-200">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse" />
            Student Voices
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our <span className="text-blue-600">Students Say</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from our successful alumni about their transformative journey at CHARUSAT
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: testimonial.delay }}
              whileHover={{
                scale: 1.03,
                y: -8,
                boxShadow: '0 25px 50px rgba(0,0,0,0.15)'
              }}
              className="bg-white/60 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 relative border border-white/30"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Quote size={48} className="text-blue-600" />
              </div>

              {/* Star Rating */}
              <StarRating rating={testimonial.rating} />

              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-2 border-white" />
                </div>
              </div>

              {/* Name and Position */}
              <div className="text-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {testimonial.name}
                </h3>
                {testimonial.batch && (
                  <p className="text-sm text-gray-500 mb-1">
                    Batch {testimonial.batch}
                  </p>
                )}
                <p className="text-sm text-gray-600">
                  {testimonial.position}
                </p>
              </div>

              {/* Testimonial Text */}
              <div className="relative">
                <p className="text-lg font-medium leading-relaxed text-gray-700 mb-4">
                  {expandedCard === testimonial.id 
                    ? testimonial.fullText 
                    : testimonial.shortText
                  }
                </p>
                
                {/* Read More Button */}
                {testimonial.fullText.length > testimonial.shortText.length && (
                  <button
                    onClick={() => setExpandedCard(expandedCard === testimonial.id ? null : testimonial.id)}
                    className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200 flex items-center gap-1"
                  >
                    {expandedCard === testimonial.id ? 'Read Less' : 'Read More'}
                    <svg 
                      className="w-4 h-4 transition-transform duration-200" 
                      style={{ transform: expandedCard === testimonial.id ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span>Join Our Success Story</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
