import React from 'react';

export const InkLandscape = () => (
  <div className="fixed bottom-0 left-0 w-full pointer-events-none -z-10 opacity-10 text-stone-800">
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-auto max-h-[40vh]">
      <path fill="currentColor" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
      <path fill="currentColor" fillOpacity="0.5" d="M0,280L60,260C120,240,240,200,360,190C480,180,600,200,720,220C840,240,960,260,1080,250C1200,240,1320,200,1380,180L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
    </svg>
  </div>
);

export const RedSeal = ({ text = "李", size = "md", className = "" }: { text?: string, size?: 'sm' | 'md' | 'lg', className?: string }) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-base",
    lg: "w-16 h-16 text-xl"
  };

  return (
    <div className={`relative inline-flex items-center justify-center bg-red-800 text-white font-serif-sc border-2 border-red-900 rounded-sm shadow-sm select-none opacity-90 ${sizeClasses[size]} ${className}`}>
      <div className="absolute inset-[2px] border border-red-200/30 opacity-50"></div>
      <span className="writing-vertical-rl font-bold tracking-widest leading-none">{text}</span>
    </div>
  );
};

export const CloudPattern = () => (
  <div className="absolute top-10 right-0 w-64 h-64 pointer-events-none -z-10 opacity-5">
    <svg viewBox="0 0 100 100" className="w-full h-full text-stone-800 fill-current">
      <path d="M25,60 Q35,50 45,60 T65,60 T85,60" stroke="currentColor" strokeWidth="2" fill="none"/>
      <path d="M15,70 Q30,60 45,70 T75,70" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  </div>
);