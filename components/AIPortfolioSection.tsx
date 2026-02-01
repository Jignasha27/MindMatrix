
import React from 'react';
import { JignashaDegdaData } from '../data';

interface AIPortfolioSectionProps {
  id: string;
}

const AIPortfolioSection: React.FC<AIPortfolioSectionProps> = ({ id }) => {
  const { aiPortfolio } = JignashaDegdaData;

  return (
    <section id={id} className="min-h-screen p-4 sm:p-8 pt-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center" aria-label="AI and Technology Portfolio">
          AI & Technology Portfolio
        </h2>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto text-center mb-12">
          {aiPortfolio.intro}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {aiPortfolio.sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 sm:p-8 transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-in-out glassmorphism"
              aria-labelledby={`ai-section-title-${index}`}
            >
              <h3 id={`ai-section-title-${index}`} className="text-2xl font-bold text-indigo-700 mb-4">
                {section.title}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">{section.description}</p>
              {section.useCases && section.useCases.length > 0 && (
                <div>
                  <p className="font-semibold text-gray-800 mb-2">Key Use Cases:</p>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 pl-4">
                    {section.useCases.map((useCase, ucIndex) => (
                      <li key={ucIndex}>{useCase}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIPortfolioSection;
