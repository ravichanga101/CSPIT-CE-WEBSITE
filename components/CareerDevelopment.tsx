export default function CareerDevelopment() {
  return (
    <section id="about" className="py-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Heading, Description, and Features */}
          <div className="space-y-8">
            {/* Main Heading */}
            <div>
              <h2 className="font-bold text-4xl text-gray-800">
                Career Development & Placement
              </h2>
            </div>

            {/* Salary Highlight Box */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <p className="text-gray-600 mb-2">The annual package for placement varies from</p>
              <p className="font-bold text-3xl text-gray-800">3.5 – 9 LPA</p>
              <p className="text-gray-600 mt-2">from many multinational IT companies across the country</p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Career Counselling & Analysis</p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Interview, Aptitude, Softskill, Resume Writing Preparation</p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Technical Sessions</p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Interaction With Alumni</p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-700 font-medium">Constant Activities to make students ready for Industry</p>
              </div>
            </div>

                      </div>

          {/* Right Column - Statistics */}
          <div className="space-y-6">
            <h3 className="font-semibold text-gray-800 text-xl">Student Outcomes</h3>
            
            {/* Student Outcome Paragraph */}
            <div className="max-w-2xl">
              <h4 className="font-semibold text-gray-800 mb-3">What do our students do after study?</h4>
              <p className="text-gray-600 leading-relaxed">
                Students are upsurged with ample amount of exposure such as jobs with handsome packages, extravagant business and start-up ideologies as well as pursue acceleration in higher studies.
              </p>
            </div>
            
            <div className="space-y-6">
              {/* Job Offers Stat */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="text-3xl font-bold text-gray-800">1000+</div>
                <div className="text-sm text-gray-600 mt-1">Students received job offers from campus</div>
              </div>

              {/* Higher Studies Stat */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="text-3xl font-bold text-gray-800">700+</div>
                <div className="text-sm text-gray-600 mt-1">Students opted for Higher Studies</div>
              </div>

              {/* Startups Stat */}
              <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow duration-200">
                <div className="text-3xl font-bold text-gray-800">200+</div>
                <div className="text-sm text-gray-600 mt-1">Students joined family business or started their own Startup</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
