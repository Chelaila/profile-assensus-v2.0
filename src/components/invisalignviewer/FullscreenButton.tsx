'use client';

import React from 'react';

interface FullscreenButtonProps {
  isFullscreen: boolean;
  onToggle: () => void;
}

const FullscreenButton: React.FC<FullscreenButtonProps> = ({ isFullscreen, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="absolute top-4 right-4 z-50 p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-md transition-all duration-200 hover:scale-105"
      title={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
    >
      {isFullscreen ? (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#0a2a56">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 4H4v4M16 4h4v4M4 16v4h4M20 16v4h-4"/>
        </svg>
      ) : (
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#0a2a56">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>
        </svg>
      )}
    </button>
  );
};

export default FullscreenButton; 