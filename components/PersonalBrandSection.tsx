
import React from 'react';
import { JignashaDegdaData } from '../data';

interface PersonalBrandSectionProps {
  id: string;
}

const PersonalBrandSection: React.FC<PersonalBrandSectionProps> = ({ id }) => {
  const { personalBrandingStatement, values, learningNext, careerInterests } = JignashaDegdaData;

  return (
    <section id={id} className="min-h-screen p-4 sm:p-8 pt-20 bg-gradient-to-br from-purple-50 to-fuchsia-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center" aria-label="Personal Brand and Future Vision">
          Personal Brand & Future Vision
        </h2>

        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 glassmorphism">
          <h3 className="text-xl sm:text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
            My Confident Personal Branding Statement
          </h3>
          <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
            {personalBrandingStatement}
          </p>

          <h3 className="text-xl sm:text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
            Core Values
          </h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {values.map((value, index) => (
              <span key={index} className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm sm:text-base font-medium">
                {value}
              </span>
            ))}
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
            What I'm Learning Next
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 text-base sm:text-lg pl-4 mb-6">
            {learningNext.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3 className="text-xl sm:text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">
            Career Interests & Future Focus
          </h3>
          <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
            My passion lies in bridging the gap between innovative AI research and practical, impactful applications. I am particularly interested in roles that allow me to combine my full-stack development skills with advanced AI/ML techniques to solve complex real-world challenges, contributing to the next generation of intelligent systems and data-driven products.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalBrandSection;
