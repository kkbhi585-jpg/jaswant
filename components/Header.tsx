
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
        AI Website Text Extractor
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Paste any website link below to instantly extract its core text content, stripping away all the clutter.
      </p>
    </header>
  );
};
