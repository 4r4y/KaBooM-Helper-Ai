import React from 'react';
import { Tip } from '../types';

interface TipCardProps {
  tip: Tip;
  isCurrent?: boolean;
}

const TipCard: React.FC<TipCardProps> = ({ tip, isCurrent = false }) => {
  const cardClasses = isCurrent
    ? "bg-slate-800 border-orange-500"
    : "bg-slate-800/50 border-slate-700";

  return (
    <div className={`border rounded-lg p-4 md:p-6 shadow-lg w-full transition-all duration-300 ${cardClasses}`}>
      <div className="mb-3">
        <p className="text-sm font-semibold text-slate-400">Your question:</p>
        <p className="text-slate-300 italic">"{tip.query}"</p>
      </div>
      <div>
        <p className="text-sm font-semibold text-orange-400">KaBooM's Advice:</p>
        <p className="text-slate-100 text-lg whitespace-pre-wrap">{tip.response}</p>
      </div>
    </div>
  );
};

export default TipCard;