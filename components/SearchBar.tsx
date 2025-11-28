import React, { useState, KeyboardEvent } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [value, setValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && value.trim()) {
      onSearch(value.trim());
    }
  };

  const handleClick = () => {
    if (value.trim()) {
      onSearch(value.trim());
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto relative group z-10">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search className={`w-5 h-5 text-gray-400 transition-colors ${isLoading ? 'animate-pulse' : ''}`} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter a poem title (e.g., 静夜思)..."
        disabled={isLoading}
        className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border border-stone-200 rounded-2xl shadow-sm 
                   text-stone-800 placeholder-stone-400 font-serif-sc text-lg outline-none transition-all duration-300
                   focus:ring-2 focus:ring-stone-200 focus:border-stone-400 hover:shadow-md disabled:opacity-70"
      />
      <button 
        onClick={handleClick}
        disabled={isLoading || !value.trim()}
        className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-stone-800 text-stone-50 rounded-xl text-sm font-medium
                   opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-all duration-300 disabled:opacity-0 hover:bg-black"
      >
        {isLoading ? 'Analyzing...' : 'Visualize'}
      </button>
    </div>
  );
};