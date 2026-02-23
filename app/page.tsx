'use client';

import Hero from '../components/Hero';
import About from '../components/About';
import VisionMission from '../components/VisionMission';
import BestPractices from '../components/BestPractices';
import Certifications from '../components/Certifications';
import ClubInformation from '../components/ClubInformation';
// import StudentChapters from '../components/StudentChapters';
import CellInformation from '../components/CellInformation';
import CareerDevelopment from '../components/CareerDevelopment';
import Placement from '../components/Placement';
import MajorRecruiters from '../components/MajorRecruiters';
import Testimonials from '../components/Testimonials';
import ContactUs from '../components/ContactUs';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <VisionMission />
      <BestPractices />
      <Certifications />
      <ClubInformation />
      {/* <StudentChapters /> */}
      <CellInformation />
      <CareerDevelopment />
      <Placement />
      <MajorRecruiters />
      <Testimonials />
      <ContactUs />
    </main>
  );
}
