
import React from 'react';
import { JignashaDegdaData } from '../data';

interface ContactSectionProps {
  id: string;
}

const ContactSection: React.FC<ContactSectionProps> = ({ id }) => {
  const { contact } = JignashaDegdaData;

  return (
    <section id={id} className="min-h-screen flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-indigo-100 to-blue-100">
      <div className="max-w-2xl mx-auto text-center bg-white rounded-lg shadow-lg p-6 sm:p-10 glassmorphism">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6" aria-label="Contact Jignasha Degda">
          Let's Connect!
        </h2>

        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8">
          I'm always open to collaborating on exciting projects and discussing new opportunities. Feel free to reach out!
        </p>

        <div className="space-y-4 mb-8">
          {/* Email */}
          <div className="flex items-center justify-center gap-3 text-lg sm:text-xl text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-1 11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h12a2 2 0 012 2v12z" />
            </svg>
            <a href={`mailto:${contact.email}`} className="text-indigo-600 hover:underline transition-colors duration-200" aria-label="Send email to Jignasha Degda">
              {contact.email}
            </a>
          </div>

          {/* LinkedIn */}
          <div className="flex items-center justify-center gap-3 text-lg sm:text-xl text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline transition-colors duration-200" aria-label="Jignasha Degda's LinkedIn profile">
              LinkedIn Profile
            </a>
          </div>

          {/* GitHub */}
          <div className="flex items-center justify-center gap-3 text-lg sm:text-xl text-gray-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.879 8.207 11.419.75.143 1.023-.325 1.023-.747 0-.362-.014-1.29-.027-2.515-3.337.724-4.042-1.61-4.042-1.61-.542-1.365-1.325-1.729-1.325-1.729-1.089-.745.083-.729.083-.729 1.205.086 1.838 1.238 1.838 1.238 1.07 1.835 2.809 1.305 3.49.998.108-.775.42-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.046.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.892-.015 3.286 0 .425.274.896 1.034.746c4.771-1.54 8.206-6.098 8.206-11.419 0-6.627-5.372-12-12-12z"/>
            </svg>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline transition-colors duration-200" aria-label="Jignasha Degda's GitHub profile">
              GitHub Profile
            </a>
          </div>
        </div>

        <a
          href={contact.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 ease-in-out transform hover:scale-105 mb-8"
          aria-label="Download Jignasha Degda's Resume PDF"
        >
          Download Resume (PDF)
        </a>

        <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4">
          Let’s build something meaningful together.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
