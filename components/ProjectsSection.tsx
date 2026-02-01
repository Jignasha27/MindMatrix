
import React, { useState } from 'react';
import { JignashaDegdaData } from '../data';

interface ProjectSectionProps {
  id: string;
}

const ProjectsSection: React.FC<ProjectSectionProps> = ({ id }) => {
  const { projects } = JignashaDegdaData;
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const toggleExpand = (projectId: string) => {
    setExpandedProjectId(expandedProjectId === projectId ? null : projectId);
  };

  return (
    <section id={id} className="min-h-screen p-4 sm:p-8 pt-20 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-10 text-center" aria-label="Projects and Experience Highlights">
          Projects & Experience Highlights
        </h2>

        <div className="relative pl-4 sm:pl-8 lg:pl-12">
          {/* Vertical line for timeline */}
          <div className="absolute left-0 sm:left-4 lg:left-6 top-0 h-full w-0.5 bg-indigo-300 transform -translate-x-1/2"></div>

          {projects.map((project, index) => (
            <div key={project.id} className="mb-12 relative">
              {/* Timeline dot */}
              <div className="absolute -left-1 sm:left-4 lg:left-6 top-0 h-4 w-4 rounded-full bg-indigo-600 z-10 transform -translate-x-1/2"></div>

              <div
                className={`ml-6 sm:ml-12 lg:ml-16 bg-white rounded-lg shadow-lg p-6 cursor-pointer transform hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ease-in-out glassmorphism`}
                onClick={() => toggleExpand(project.id)}
                role="button"
                aria-expanded={expandedProjectId === project.id}
                aria-controls={`project-details-${project.id}`}
                tabIndex={0}
              >
                <h3 className="text-xl sm:text-2xl font-bold text-indigo-700 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.impact}</p>

                <div
                  id={`project-details-${project.id}`}
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    expandedProjectId === project.id ? 'max-h-screen opacity-100 mt-4' : 'max-h-0 opacity-0'
                  }`}
                  aria-hidden={expandedProjectId !== project.id}
                >
                  <p className="font-semibold text-gray-800 mb-2">Problem Statement:</p>
                  <p className="text-gray-700 mb-4">{project.problemStatement}</p>

                  <p className="font-semibold text-gray-800 mb-2">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="font-semibold text-gray-800 mb-2">What I Learned:</p>
                  <p className="text-gray-700">{project.learnings}</p>
                </div>

                <div className="pt-4 text-center">
                  <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm focus:outline-none">
                    {expandedProjectId === project.id ? 'Show Less' : 'View Details'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
