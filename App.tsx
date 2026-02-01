
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AIPortfolioSection from './components/AIPortfolioSection';
import PersonalBrandSection from './components/PersonalBrandSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    const element = document.getElementById(page);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for fixed navbar height
        behavior: 'smooth',
      });
    } else {
      // If the element isn't immediately available (e.g., first render),
      // wait for it to render and then scroll.
      // This is a simple workaround; a more robust solution might involve `useRef` or a context.
      setTimeout(() => {
        const targetElement = document.getElementById(page);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth',
          });
        }
      }, 100);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'ai-portfolio', 'personal-brand', 'contact'];
      let currentActiveSection = 'home';
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const rect = section.getBoundingClientRect();
          // Check if the section is mostly in view
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentActiveSection = sectionId;
            break;
          }
        }
      }
      setCurrentPage(currentActiveSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased relative">
      <style>
        {`
        .glassmorphism {
          background: rgba(255, 255, 255, 0.4);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-600 { animation-delay: 0.6s; }
        .delay-800 { animation-delay: 0.8s; }
        `}
      </style>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <main className="pt-20"> {/* Added padding-top to account for fixed navbar */}
        <HeroSection onNavigate={handleNavigate} />
        <SkillsSection id="skills" />
        <ProjectsSection id="projects" />
        <AIPortfolioSection id="ai-portfolio" />
        <PersonalBrandSection id="personal-brand" />
        <ContactSection id="contact" />
      </main>
    </div>
  );
};

export default App;
