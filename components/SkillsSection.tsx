
import React, { useState } from 'react';
import { JignashaDegdaData } from '../data';

interface Skill {
  name: string;
  level: string;
  icon: string;
}

interface SkillsSectionProps {
  id: string;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ id }) => {
  const { skills } = JignashaDegdaData;
  const [filter, setFilter] = useState('All');

  const allSkills: { category: string; skills: Skill[] }[] = [
    { category: 'Programming & Development', skills: skills.programmingDevelopment },
    { category: 'AI & Emerging Technologies', skills: skills.aiEmergingTech },
    { category: 'Tools & Platforms', skills: skills.toolsPlatforms },
    { category: 'Professional Skills', skills: skills.professionalSkills },
  ];

  const filteredSkills = allSkills
    .map((cat) => {
      if (filter === 'All' || cat.category.includes(filter)) {
        return { ...cat, skills: cat.skills };
      }
      if (filter === 'Tech' && (cat.category === 'Programming & Development' || cat.category === 'AI & Emerging Technologies' || cat.category === 'Tools & Platforms')) {
        return { ...cat, skills: cat.skills };
      }
      if (filter === 'Soft Skills' && cat.category === 'Professional Skills') {
        return { ...cat, skills: cat.skills };
      }
      return { ...cat, skills: [] }; // Empty skills for non-matching categories
    })
    .filter(cat => cat.skills.length > 0); // Only show categories with skills after filtering

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Advanced': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Basic': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id={id} className="min-h-screen p-4 sm:p-8 pt-20 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8 text-center" aria-label="Jignasha Degda's Skills Dashboard">
          Skills Dashboard
        </h2>

        <div className="flex justify-center flex-wrap gap-3 mb-8">
          {['All', 'Tech', 'AI', 'Soft Skills'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full font-medium transition-all duration-300 
                ${filter === f ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>

        {filteredSkills.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No skills found for the selected filter.</p>
        ) : (
          <div className="space-y-10">
            {filteredSkills.map((categoryGroup, catIndex) => (
              <div key={catIndex}>
                <h3 className="text-2xl sm:text-3xl font-semibold text-gray-700 mb-6 border-b pb-3">
                  {categoryGroup.category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryGroup.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ease-in-out glassmorphism"
                      aria-label={`${skill.name}, ${skill.level} proficiency`}
                    >
                      <span className="text-4xl mb-3" aria-hidden="true">{skill.icon}</span>
                      <p className="text-xl font-semibold text-gray-800 mb-2">{skill.name}</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getLevelColor(skill.level)}`}>
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
