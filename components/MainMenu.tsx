'use client';

import { data, links } from '../data/config';
import Link from 'next/link';
import { useModal } from './ModalProvider';
import { BookOpen, Target, Award } from 'lucide-react';

export default function MainMenu() {
  const { openModal } = useModal();

  return (
    <>
      <section id="topbar" className="d-none d-lg-block">
        <div className="container clearfix">
          <div className="contact-info float-left">
            <i className="fa fa-envelope-o"></i> <a href={`mailto:${data.contact_email}`}>{data.contact_email}</a>
            <i className="fa fa-phone"></i> {data.contact_phone} |
            <i className="fa fa-download"></i> <a href={links.brochure} target="_blank" rel="noreferrer"> Brochure|</a>
          </div>
          <div className="social-links float-right">
            <a href="https://www.facebook.com/ce.cspit.charusat/" target="_blank" rel="noreferrer"><i className="fa fa-facebook"></i></a>
            <a href="https://www.instagram.com/ce_cspit_charusat/" target="_blank" rel="noreferrer"><i className="fa fa-instagram"></i></a>
            <a href="https://in.linkedin.com/in/ce-cspit-charusat" target="_blank" rel="noreferrer"><i className="fa fa-linkedin"></i></a>
          </div>
        </div>
      </section>
      <header id="header">
        <div className="container">
          <div id="logo" className="pull-left">
            <h4><Link href="/" className="scrollto"><span><h6>U &amp; P U. Patel</h6>Department of Computer Engineering</span></Link></h4>
          </div>
          <nav id="nav-menu-container">
            <ul className="nav-menu">
              <li className="menu-has-children"><Link href="/#about_us">About</Link>
                <ul>
                  <li><Link href="/#vision">Vision</Link></li>
                  <li><Link href="/#mission">Mission</Link></li>
                  <li>
                    <button 
                      onClick={() => openModal('peos')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <span>Program Education Objectives (PEOs)</span>
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => openModal('pos')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Target className="w-4 h-4 text-green-600" />
                      <span>Program Outcomes (POs)</span>
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => openModal('psos')}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Award className="w-4 h-4 text-purple-600" />
                      <span>Program Specific Outcomes (PSOs)</span>
                    </button>
                  </li>
                </ul>
              </li>
              <li className="menu-has-children"><a href="#">Research Labs</a>
                <ul>
                  <li><Link href="/lab_sd">Software Development Lab</Link></li>
                  <li><Link href="/lab_hpc">High Performance and Cloud Computing Lab</Link></li>
                  <li><Link href="/lab_network">Machine Learning Lab</Link></li>
                  <li><Link href="/lab_ins">Information and Network Security Research Lab</Link></li>
                  <li><Link href="/lab_iot">Internet Of Things and Embedded Software Research Lab</Link></li>
                  <li><Link href="/lab_ss">System Software and OS Lab</Link></li>
                  <li><Link href="/lab_bds">Big Data Analytics Research Lab</Link></li>
                  <li><Link href="/lab_mac">Mobile Application Development Lab</Link></li>
                </ul>
              </li>
              <li className="menu-has-children"><a href="#">Admission</a>
                <ul>
                  <li><a href="https://charusat.ac.in/admission/" target="_blank" rel="noreferrer">B.Tech (CE)</a></li>
                  <li><Link href="/mtech_ce">M.Tech (CE)</Link></li>
                  <li><Link href="/phd_ce">Ph.D</Link></li>
                </ul>
              </li>
              <li className="menu-has-children"><a href="#">Student Corner</a>
                <ul>
                  <li><a href="https://drive.google.com/drive/folders/1m03qje4s6RNb-fncGnE6aRr2bK7lH7Kk?usp=drive_link" target="_blank" rel="noreferrer">Syllabus</a></li>
                  <li><a href="https://sites.google.com/charusat.ac.in/cspitce/home?authuser=0" target="_blank" rel="noreferrer">Academic Information</a></li>
                  <li><a href="http://136.233.130.148:8085/" target="_blank" rel="noreferrer">LOR</a></li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
