
import React from 'react';
import { Tip } from '../types';
import TipCard from './TipCard';

interface HistoryProps {
  tips: Tip[];
}

const History: React.FC<HistoryProps> = ({ tips }) => {
  if (tips.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-slate-300 mb-4">Recent Tips</h2>
      <div className="space-y-4">
        {tips.map((tip) => (
          <TipCard key={tip.id} tip={tip} />
        ))}
      </div>
    </div>
  );
};

export default History;
