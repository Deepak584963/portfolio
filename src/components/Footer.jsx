import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-2xl font-bold">DT</span>
          </div>
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="https://www.linkedin.com/in/deepak-tetarwal22" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="mailto:dk059511@gmail.com" className="text-gray-400 hover:text-white transition-colors">
              Email
            </a>
          </div>
          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Deepak Tetarwal. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
