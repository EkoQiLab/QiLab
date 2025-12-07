
import React, { useMemo } from 'react';
import { UserProfile } from '../types';
import { getForecast } from '../utils/astrology';

interface Props {
  profile: UserProfile;
  onSelectDate: (date: Date) => void;
}

const ForecastView: React.FC<Props> = ({ profile, onSelectDate }) => {
  const forecastData = useMemo(() => getForecast(profile), [profile]);

  return (
    <div className="space-y-4 pt-2 animate-in slide-in-from-right-4 duration-500">
      <h3 className="text-sm text-slate-400 uppercase tracking-widest mb-4 px-2">未来三日趋势</h3>
      
      {forecastData.map((item, index) => (
        <button 
          key={index} 
          onClick={() => onSelectDate(item.date)}
          className="w-full bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-violet-100 transition-all group text-left relative overflow-hidden"
        >
          {/* Date & Star */}
          <div className="flex flex-col items-center min-w-[3rem]">
            <span className="text-xs text-slate-400 mb-1">{item.dateLabel}</span>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-lg shadow-sm
              ${item.trendIcon === 'up' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                item.trendIcon === 'down' ? 'bg-rose-50 text-rose-500 border border-rose-100' : 
                'bg-slate-50 text-slate-500 border border-slate-100'}`}
            >
              {item.starNumber}
            </div>
          </div>
          
          {/* Content */}
          <div className="flex-1 pr-12 relative z-10">
             <div className="flex items-center gap-2 mb-1">
                <span className="font-serif-sc text-slate-800 font-medium">{item.starName}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">值日</span>
             </div>
             <p className="text-sm text-slate-500 font-light leading-snug line-clamp-1">
               {item.suggestion}
             </p>
          </div>

          {/* Color Indicators (Main & Support) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 z-10 items-center">
             <div 
              className="w-4 h-4 rounded-full shadow-sm ring-2 ring-white" 
              style={{ backgroundColor: item.mainColor.hex }} 
              title={`主色: ${item.mainColor.name}`}
             />
             <div 
              className="w-2.5 h-2.5 rounded-full shadow-sm ring-1 ring-white opacity-80" 
              style={{ backgroundColor: item.supportColor.hex }} 
              title={`辅色: ${item.supportColor.name}`}
             />
          </div>
        </button>
      ))}
      
      <p className="text-xs text-center text-slate-400 mt-8 leading-relaxed">
        点击列表查看当日能量详情<br/>
        严格五行生克推演 · 仅供参考
      </p>
    </div>
  );
};

export default ForecastView;
