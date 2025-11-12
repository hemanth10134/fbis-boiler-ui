import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-auto">
      <div className="h-1.5 bg-green-500"></div>
      <div className="h-1.5 bg-orange-500"></div>
      <div className="py-3 px-6 sm:px-8" style={{ backgroundColor: '#f0e6d1' }}>
        <div className="text-center text-xs text-gray-800">
          © 2012 Factories and Boilers. All rights reserved. Designed & developed by www.cmcltd.com
        </div>
      </div>
    </footer>
  );
};

export default Footer;