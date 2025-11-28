import React from 'react';
import { ColorPalette } from '../types';
import { RedSeal } from './Decorations';

interface AbstractVisualizerProps {
  palette: ColorPalette;
  description: string;
}

export const AbstractVisualizer: React.FC<AbstractVisualizerProps> = ({ palette, description }) => {
  return (
    <div className="relative group">
      {/* Frame / Matting */}
      <div className="bg-white p-4 md:p-6 rounded-sm shadow-2xl border border-stone-100">
        
        {/* The Art Canvas */}
        <div className="w-full h-96 md:h-[500px] overflow-hidden relative transition-all duration-1000 ease-in-out border border-stone-200/50">
          
          {/* Base Background */}
          <div 
            className="absolute inset-0 transition-colors duration-1000"
            style={{ backgroundColor: palette.base }}
          />

          {/* Abstract Shapes/Orbs with heavy blur */}
          
          {/* Primary Mood Orb */}
          <div 
            className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 rounded-full mix-blend-multiply filter blur-[80px] opacity-80 animate-pulse"
            style={{ backgroundColor: palette.primary, animationDuration: '8s' }}
          />

          {/* Secondary Mood Orb */}
          <div 
            className="absolute bottom-0 right-0 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full mix-blend-screen filter blur-[100px] opacity-60"
            style={{ backgroundColor: palette.secondary }}
          />

          {/* Accent Orb */}
          <div 
            className="absolute top-10 right-20 w-32 h-32 rounded-full mix-blend-overlay filter blur-[40px] opacity-90"
            style={{ backgroundColor: palette.accent }}
          />

          {/* Texture Overlay (Noise) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
               style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
          ></div>
          
          {/* Internal Artist Seal */}
          <div className="absolute bottom-4 left-4 opacity-80">
             <RedSeal text="意" size="sm" className="bg-red-700/80 border-none" />
          </div>

        </div>

        {/* Gallery Caption */}
        <div className="mt-6 flex justify-between items-end">
          <div className="max-w-md">
            <p className="text-stone-400 text-[10px] tracking-[0.2em] uppercase mb-2">Generative Abstract</p>
            <p className="text-stone-800 font-serif-sc text-sm italic leading-relaxed">
              "{description}"
            </p>
          </div>
          <div className="hidden md:block text-right">
             <div className="w-16 h-px bg-stone-200 mb-2 ml-auto"></div>
             <p className="text-[10px] text-stone-400 font-mono">AI x POETRY</p>
          </div>
        </div>
      </div>
    </div>
  );
};