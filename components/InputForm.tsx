import React, { useState } from 'react';
import SendIcon from './icons/SendIcon';

interface InputFormProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSubmit(query.trim());
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 sticky top-4 z-10 bg-slate-900/80 backdrop-blur-sm p-2 rounded-lg">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask KaBooM, e.g., 'how to clutch in Valorant'"
        className="flex-grow bg-slate-800 text-slate-200 placeholder-slate-500 border border-slate-700 rounded-md px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !query.trim()}
        className="bg-orange-600 text-white font-bold rounded-md px-4 py-3 flex items-center justify-center disabled:bg-orange-900 disabled:text-slate-400 disabled:cursor-not-allowed hover:bg-orange-500 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-orange-500 focus:outline-none"
      >
        {isLoading ? (
          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
        ) : (
          <SendIcon />
        )}
      </button>
    </form>
  );
};

export default InputForm;