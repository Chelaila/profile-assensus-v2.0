'use client';

import React, { useState } from 'react';

interface ControlPanelProps {
  isVisible: boolean;
  showPanel: boolean;
  onTogglePanel: () => void;
  showSuperior: boolean;
  showInferior: boolean;
  onToggleSuperior: () => void;
  onToggleInferior: () => void;
  onLightXChange: (value: number) => void;
  onLightYChange: (value: number) => void;
  onLightZChange: (value: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isVisible,
  showPanel,
  onTogglePanel,
  showSuperior,
  showInferior,
  onToggleSuperior,
  onToggleInferior,
  onLightXChange,
  onLightYChange,
  onLightZChange,
}) => {
  if (!isVisible) return null;

  return (
    <>
      {/* Botón de configuración */}
      <button
        onClick={onTogglePanel}
        className="absolute top-4 left-4 z-50 p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-md transition-all duration-200 hover:scale-105"
        title="Abrir panel de control"
      >
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#0a2a56">
          <circle cx="12" cy="6" r="1.5"/>
          <circle cx="12" cy="12" r="1.5"/>
          <circle cx="12" cy="18" r="1.5"/>
        </svg>
      </button>

      {/* Panel de control */}
      {showPanel && (
        <div className="absolute top-16 left-4 z-50 bg-white bg-opacity-65 backdrop-blur-md rounded-xl shadow-lg border border-blue-200 p-6 min-w-[220px]">
          <div className="space-y-4">
            {/* Toggle para modelo Superior */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-blue-900 cursor-pointer">
                Mostrar superior
              </label>
              <button
                onClick={onToggleSuperior}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  showSuperior ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showSuperior ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Toggle para modelo Inferior */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-blue-900 cursor-pointer">
                Mostrar inferior
              </label>
              <button
                onClick={onToggleInferior}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  showInferior ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showInferior ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Controles de luz direccional */}
            <div className="pt-2 border-t border-gray-200">
              <h4 className="text-sm font-semibold text-blue-900 mb-3">
                Mover luz direccional
              </h4>
              
              {/* Eje X */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-blue-900">X</span>
                <input
                  type="range"
                  min="-3.5"
                  max="3.5"
                  step="0.01"
                  defaultValue="2.5"
                  onChange={(e) => onLightXChange(parseFloat(e.target.value))}
                  className="w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Eje Y */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-blue-900">Y</span>
                <input
                  type="range"
                  min="-3.5"
                  max="3.5"
                  step="0.01"
                  defaultValue="2.5"
                  onChange={(e) => onLightYChange(parseFloat(e.target.value))}
                  className="w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Eje Z */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-blue-900">Z</span>
                <input
                  type="range"
                  min="-3.5"
                  max="3.5"
                  step="0.01"
                  defaultValue="2.5"
                  onChange={(e) => onLightZChange(parseFloat(e.target.value))}
                  className="w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ControlPanel; 