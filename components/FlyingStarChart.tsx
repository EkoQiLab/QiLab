
import React from 'react';
import { GridCell } from '../types';

interface Props {
  grid: GridCell[];
}

const FlyingStarChart: React.FC<Props> = ({ grid }) => {
  return (
    <div className="w-full max-w-[260px] mx-auto select-none">
      <div className="aspect-square grid grid-cols-3 gap-1.5 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
        {grid.map((cell, idx) => (
          <div 
            key={idx}
            className={`relative flex flex-col items-center justify-center rounded-xl transition-all duration-500 ${
              cell.isCenter 
                ? 'bg-violet-50/80 ring-1 ring-inset ring-violet-200 shadow-inner' 
                : 'bg-slate-50'
            }`}
          >
            {/* Number */}
            <span 
               className="text-3xl font-serif font-bold leading-none mb-1"
               style={{ color: cell.color }}
            >
              {cell.number}
            </span>
            
            {/* Name (Small) */}
            <span className="text-[10px] text-slate-400 font-serif-sc">
              {cell.name}
            </span>

             {/* Direction (Corner) */}
            <span className="absolute top-1 left-1.5 text-[8px] text-slate-300 scale-90 origin-top-left font-serif-sc">
              {cell.direction}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlyingStarChart;
