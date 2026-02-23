'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useModal } from './ModalProvider';

// Content data
const modalContent = {
  peos: {
    title: 'Program Education Objectives (PEOs)',
    content: [
      {
        title: 'Program Objective 1:',
        description: 'To prepare student(s) for a successful career as a technocrat.'
      },
      {
        title: 'Program Objective 2:',
        description: 'To create an ambience; where students will get the opportunity to become excellent working professionals.'
      },
      {
        title: 'Program Objective 3:',
        description: 'To provide continued professional development and lifelong learning throughout their career to inculcate strong teamwork and ready young minds for tangible contributions to society.'
      }
    ]
  },
  pos: {
    title: 'Program Outcomes (POs)',
    content: [
      { title: 'Engineering Knowledge', description: 'Apply knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to solution of complex engineering problems.' },
      { title: 'Problem Analysis', description: 'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.' },
      { title: 'Design/Development of Solutions', description: 'Design solutions for complex engineering problems and design system components or processes that meet specified needs with appropriate consideration for public health and safety, and cultural, societal, and environmental considerations.' },
      { title: 'Conduct Investigations of Complex Problems', description: 'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of information to provide valid conclusions.' },
      { title: 'Modern Tool Usage', description: 'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of limitations.' },
      { title: 'The Engineer and Society', description: 'Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal and cultural issues and consequent responsibilities relevant to professional engineering practice.' },
      { title: 'Environment and Sustainability', description: 'Understand the impact of professional engineering solutions in societal and environmental contexts, and demonstrate knowledge of, and need for sustainable development.' },
      { title: 'Ethics', description: 'Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.' },
      { title: 'Individual and Team Work', description: 'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.' },
      { title: 'Communication', description: 'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.' },
      { title: 'Project Management and Finance', description: 'Demonstrate knowledge and understanding of engineering and management principles and apply these to one\'s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.' },
      { title: 'Life-long Learning', description: 'Recognize the need for, and have preparation and ability to engage in independent and life-long learning in the broadest context of technological change.' }
    ]
  },
  psos: {
    title: 'Program Specific Outcomes (PSOs)',
    content: [
      {
        title: 'PSO 1:',
        description: 'Apply good analytical, design and implementation skills required to formulate and solve computational problems.'
      },
      {
        title: 'PSO 2:',
        description: 'Excellent adaptability to function in multi-disciplinary work environment, good interpersonal skills in appreciation of professional ethics and societal responsibilities.'
      }
    ]
  }
};

export default function Modal() {
  const { activeModal, closeModal } = useModal();

  if (!activeModal) return null;

  const content = modalContent[activeModal];
  const colorScheme = {
    peos: 'border-blue-500 bg-blue-50',
    pos: 'border-green-500 bg-green-50',
    psos: 'border-purple-500 bg-purple-50'
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={closeModal}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
        
        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ 
            duration: 0.3, 
            ease: [0.4, 0, 0.2, 1]
          }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {content.title}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1 rounded-lg hover:bg-gray-100"
                aria-label="Close modal"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 overflow-y-auto max-h-[calc(90vh-88px)]">
            <div className="space-y-4">
              {content.content.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-l-4 ${colorScheme[activeModal]} p-4 rounded-r-lg`}
                >
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
