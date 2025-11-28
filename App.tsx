import React, { useState, useEffect } from 'react';
import { analyzePoemSentiment } from './services/geminiService';
import { PoemAnalysis, AppState } from './types';
import { SearchBar } from './components/SearchBar';
import { AbstractVisualizer } from './components/AbstractVisualizer';
import { SentimentRadar } from './components/SentimentRadar';
import { InkLandscape, RedSeal, CloudPattern } from './components/Decorations';
import { Info, Palette } from 'lucide-react';

const INITIAL_SUGGESTIONS = ["静夜思", "春晓", "登高", "琵琶行", "锦瑟", "将进酒"];

export default function App() {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [data, setData] = useState<PoemAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (term: string) => {
    setState(AppState.LOADING);
    setError(null);
    try {
      const result = await analyzePoemSentiment(term);
      setData(result);
      setState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze the poem. Please check the title and try again.");
      setState(AppState.ERROR);
    }
  };

  // Scroll to results when data loads
  useEffect(() => {
    if (state === AppState.SUCCESS) {
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  }, [state]);

  return (
    <div className="min-h-screen text-stone-800 pb-20 relative overflow-x-hidden">
      <CloudPattern />
      <InkLandscape />

      {/* Header / Hero Section */}
      <header className="pt-24 pb-12 px-6 text-center max-w-4xl mx-auto relative z-10">
        
        <div className="mb-8 flex justify-center items-center gap-4 animate-[fadeIn_1s_ease-out]">
          <div className="h-px w-12 bg-stone-300"></div>
          <RedSeal text="诗" size="md" />
          <div className="h-px w-12 bg-stone-300"></div>
        </div>

        <h1 className="text-5xl md:text-6xl font-serif-sc font-bold mb-6 tracking-tight text-stone-900 drop-shadow-sm">
          唐诗情绪可视化
        </h1>
        
        <p className="text-stone-500 mb-10 font-light text-sm md:text-base tracking-[0.2em] uppercase">
          Tang Poetry Mood Visualizer
        </p>

        <div className="max-w-xl mx-auto mb-12">
             <SearchBar onSearch={handleSearch} isLoading={state === AppState.LOADING} />
        </div>

        {state === AppState.IDLE && (
          <div className="flex flex-col items-center gap-4 opacity-0 animate-[fadeIn_1.2s_ease-out_0.5s_forwards]">
            <span className="text-xs text-stone-400 tracking-wider">SUGGESTED WORKS</span>
            <div className="flex flex-wrap justify-center gap-3">
              {INITIAL_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSearch(s)}
                  className="px-5 py-2 bg-white/60 backdrop-blur-sm border border-stone-200/60 rounded-sm text-stone-600 font-serif-sc hover:border-stone-400 hover:bg-white transition-all duration-300 shadow-sm"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Error Message */}
      {state === AppState.ERROR && (
        <div className="max-w-xl mx-auto px-6 mb-10">
          <div className="bg-red-50/80 backdrop-blur border border-red-100 text-red-700 p-4 rounded-lg text-center text-sm shadow-sm">
            {error}
          </div>
        </div>
      )}

      {/* Results Section */}
      {state === AppState.SUCCESS && data && (
        <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 opacity-0 animate-[fadeIn_0.8s_ease-out_forwards] pb-20">
          
          {/* Left Column: Text & Stats */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Poem Card */}
            <div className="bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-sm shadow-xl shadow-stone-200/40 border-t-4 border-stone-800 relative">
              <div className="absolute top-6 right-6 opacity-80">
                 <RedSeal text="诗" size="sm" />
              </div>

              <h2 className="text-4xl font-serif-sc font-bold mb-3 text-stone-900">{data.title}</h2>
              <div className="flex items-center gap-3 mb-8">
                <span className="h-px w-8 bg-stone-300"></span>
                <p className="text-stone-500 font-serif-sc text-base">{data.author}</p>
              </div>
              
              <div className="space-y-4 mb-10 pl-4 border-l-2 border-stone-100">
                {data.content.map((line, idx) => (
                  <p key={idx} className="text-xl md:text-2xl font-serif-sc text-stone-800 leading-relaxed tracking-wide">
                    {line}
                  </p>
                ))}
              </div>

              <div className="bg-stone-50 p-6 rounded-lg border border-stone-100">
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Meaning</p>
                <p className="text-stone-600 text-sm italic leading-loose font-serif-sc">
                  {data.translation}
                </p>
              </div>
            </div>

            {/* Analysis Data Card */}
            <div className="bg-white/90 backdrop-blur p-8 rounded-sm shadow-lg border border-stone-100">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-stone-400" />
                    <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider">Emotional Spectrum</h3>
                </div>
                <div className="text-xs text-stone-400 font-mono">DATA_VIS_01</div>
              </div>
              
              <div className="h-64 mb-6">
                <SentimentRadar emotions={data.emotions} color={data.palette.primary} />
              </div>

              <div className="space-y-5">
                {data.emotions.slice(0, 3).map((e) => (
                  <div key={e.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-serif-sc font-medium text-stone-700">{e.name}</span>
                      <span className="font-mono text-stone-400 text-xs">{e.score}%</span>
                    </div>
                    <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000 ease-out opacity-80"
                        style={{ width: `${e.score}%`, backgroundColor: data.palette.primary }}
                      />
                    </div>
                    <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">{e.description}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Visualizer */}
          <div className="lg:col-span-7 space-y-10 sticky top-8 self-start">
            
            <div className="transform transition-transform hover:scale-[1.01] duration-700">
              <AbstractVisualizer palette={data.palette} description={data.visualizationPrompt} />
            </div>

            {/* Color Palette Strip */}
            <div className="bg-white/90 backdrop-blur p-8 rounded-sm shadow-lg border border-stone-100 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                 <div className="p-2 bg-stone-100 rounded-full">
                    <Palette className="w-4 h-4 text-stone-500" />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-sm font-bold text-stone-700 uppercase tracking-wide">Extracted Palette</span>
                    <span className="text-xs text-stone-400">Generated from Sentiment</span>
                 </div>
              </div>
              
              <div className="flex gap-4">
                {[data.palette.base, data.palette.primary, data.palette.secondary, data.palette.accent].map((c, i) => (
                  <div key={i} className="group relative flex flex-col items-center gap-2">
                    <div 
                      className="w-12 h-12 rounded-full shadow-md ring-2 ring-white cursor-pointer transition-all hover:scale-110 hover:shadow-xl"
                      style={{ backgroundColor: c }}
                    />
                    <span className="text-[10px] text-stone-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity uppercase select-all">
                      {c}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      )}
      
      {/* Footer Credit */}
      <footer className="w-full text-center py-10 mt-10">
         <div className="flex flex-col items-center justify-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <RedSeal text="李" size="sm" className="opacity-80" />
            <p className="text-stone-500 text-xs tracking-widest uppercase font-serif-sc">
               Designed & Developed by Louise Lee
            </p>
         </div>
      </footer>

      {/* Custom Keyframe Styles for FadeIn */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .writing-vertical-rl {
          writing-mode: vertical-rl;
          text-orientation: upright;
        }
      `}</style>
    </div>
  );
}