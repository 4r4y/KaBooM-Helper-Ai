import React, { useState, useEffect } from 'react';
import { Tip } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import { getTip } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import TipCard from './components/TipCard';
import History from './components/History';

interface MascotProps {
    state: 'idle' | 'thinking' | 'success';
}

const Mascot: React.FC<MascotProps> = ({ state }) => {
    const animationClass = state === 'thinking' 
        ? 'animate-pulse' 
        : state === 'success' 
        ? 'animate-bounce' 
        : '';
    
    return (
        <div className={`w-20 h-20 md:w-24 md:h-24 transition-transform duration-300 ${animationClass}`}>
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M 50 20 C 60 20 60 10 70 10" stroke="#a16207" strokeWidth="5" fill="none" strokeLinecap="round" />
                <polygon points="68,1 71,8 78,11 71,14 68,21 65,14 58,11 65,8" className={`fill-current text-yellow-400 transition-opacity duration-300 ${state !== 'idle' ? 'opacity-100 animate-ping' : 'opacity-0'}`} />
                <polygon points="68,1 71,8 78,11 71,14 68,21 65,14 58,11 65,8" className={`fill-current text-orange-500 transition-opacity duration-300 ${state !== 'idle' ? 'opacity-100' : 'opacity-0'}`} />

                <circle cx="50" cy="65" r="35" className="fill-current text-slate-700" />
                <path d="M 35 45 A 20 20 0 0 1 55 35" stroke="rgba(255,255,255,0.3)" strokeWidth="5" fill="none" />

                <circle cx="38" cy="65" r="5" className="fill-current text-white" />
                <circle cx="62" cy="65" r="5" className="fill-current text-white" />
                
                { state === 'success' ? 
                    <path d="M 40 80 Q 50 90 60 80" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" /> :
                    <path d="M 40 80 Q 50 78 60 80" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
                }
            </svg>
        </div>
    );
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTip, setCurrentTip] = useState<Tip | null>(null);
  const [history, setHistory] = useLocalStorage<Tip[]>('tipHistory', []);
  const [mascotState, setMascotState] = useState<'idle' | 'thinking' | 'success'>('idle');

  const MAX_HISTORY = 5;

  useEffect(() => {
    if (currentTip) {
        setMascotState('success');
        const timer = setTimeout(() => {
            setMascotState('idle');
        }, 1500); // Mascot celebrates for 1.5s
        return () => clearTimeout(timer);
    }
  }, [currentTip]);

  const handleGetTip = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentTip(null);
    setMascotState('thinking');

    try {
      const responseText = await getTip(query);
      const newTip: Tip = {
        id: crypto.randomUUID(),
        query,
        response: responseText,
        timestamp: Date.now(),
      };
      setCurrentTip(newTip);
      setHistory(prevHistory => [newTip, ...prevHistory].slice(0, MAX_HISTORY));
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
      setMascotState('idle');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-4">
      <div className="container mx-auto max-w-2xl">
        <div className="relative flex justify-center items-center min-h-[120px]">
           <div className="absolute left-0 -top-4 sm:left-4">
            <Mascot state={mascotState} />
           </div>
          <Header />
        </div>
        
        <main className="mt-4">
          <InputForm onSubmit={handleGetTip} isLoading={isLoading} />
          
          <div className="mt-6 space-y-4">
            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
                <p className="font-bold">Whoops! A fuse blew.</p>
                <p>{error}</p>
              </div>
            )}
            
            {isLoading && !currentTip && (
              <div className="text-center p-8 bg-slate-800/50 rounded-lg">
                <p className="text-orange-400">KaBooM is cooking up a great tip...</p>
                 <div className="flex justify-center items-center space-x-2 mt-4">
                  <div className="w-4 h-4 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-4 h-4 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-4 h-4 bg-orange-500 rounded-full animate-bounce"></div>
                </div>
              </div>
            )}

            {currentTip && (
              <div className="animate-fade-in">
                 <TipCard tip={currentTip} isCurrent={true} />
              </div>
            )}
          </div>
          
          <History tips={history.filter(h => h.id !== currentTip?.id)} />
        </main>
        <footer className="text-center text-slate-600 py-8 mt-8">
          <p>&copy; {new Date().getFullYear()} KaBooM Helper AI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;