
import React, { useState, useEffect } from 'react';
import { JignashaDegdaData } from '../data';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { name, animatedHeadline, professionalSummary } = JignashaDegdaData;
  const [displayedHeadline, setDisplayedHeadline] = useState('');
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    setContentVisible(true);
    if (headlineIndex < animatedHeadline.length) {
      const timeout = setTimeout(() => {
        setDisplayedHeadline((prev) => prev + animatedHeadline[headlineIndex]);
        setHeadlineIndex((prev) => prev + 1);
      }, 50); // Typing speed
      return () => clearTimeout(timeout);
    }
  }, [headlineIndex, animatedHeadline]);

  return (
    <section 
      id="home" 
      className={`min-h-screen flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-indigo-50 to-purple-50 text-center transition-opacity duration-1000 ease-in ${contentVisible ? 'opacity-100' : 'opacity-0'}`}
      aria-labelledby="hero-title"
    >
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 lg:space-y-10">
        <h2 id="hero-title" className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight tracking-tight animate-fade-in-up delay-200">
          {name}
        </h2>
        <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-indigo-700 animate-fade-in-up delay-400 min-h-[4rem] sm:min-h-[5rem] lg:min-h-[6rem]">
          {displayedHeadline}
        </p>
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-600">
          {professionalSummary}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 pt-4 animate-fade-in-up delay-800">
          <button
            onClick={() => onNavigate('skills')}
            className="px-6 py-3 sm:px-8 sm:py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            View Skills
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="px-6 py-3 sm:px-8 sm:py-4 bg-purple-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Explore Projects
          </button>
          <button
            onClick={() => onNavigate('ai-portfolio')}
            className="px-6 py-3 sm:px-8 sm:py-4 bg-gray-700 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-gray-800 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            AI Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
