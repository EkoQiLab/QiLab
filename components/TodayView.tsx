
import React, { useState } from 'react';
import { AstrologyResult } from '../types';
import FlyingStarChart from './FlyingStarChart';
import { Sparkles, ArrowLeft, ChevronDown, ChevronUp, MapPin, Ban, Info } from 'lucide-react';

interface Props {
  data: AstrologyResult;
  isToday: boolean;
  onBackToToday?: () => void;
}

const TodayView: React.FC<Props> = ({ data, isToday, onBackToToday }) => {
  const [isGridOpen, setIsGridOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-8">
      
      {/* Date Header for Future Views */}
      {!isToday ? (
        <div className="flex items-center justify-between bg-violet-50 p-4 rounded-2xl border border-violet-100">
          <div className="flex items-center gap-2">
            <span className="text-violet-900 font-medium">
              {data.date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })}
            </span>
          </div>
          {onBackToToday && (
            <button 
              onClick={onBackToToday}
              className="text-xs text-violet-500 font-medium flex items-center gap-1 hover:text-violet-700 transition-colors"
            >
              <ArrowLeft size={14} />
              返回
            </button>
          )}
        </div>
      ) : (
         <div className="flex flex-col items-center pt-2 pb-2">
            <span className="text-slate-500 text-sm">
              {data.date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
            </span>
            <span className="text-violet-400 text-xs mt-1 flex items-center gap-1">
              <MapPin size={10} />
              当前城市: {data.currentCity}
            </span>
         </div>
      )}

      {/* 1. Identity Card */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 relative overflow-hidden">
         <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
               <span className="text-xs text-slate-400">你的内在能量</span>
               <div className="flex items-baseline gap-2">
                  <h2 className="text-3xl font-serif-sc font-medium text-violet-600">
                    {data.dayMaster} <span className="text-lg text-slate-600 font-light">({data.dayMasterElementCn})</span>
                  </h2>
               </div>
               {/* Strength Badge */}
               <div className="flex items-center gap-2 mt-1">
                 <span className={`text-[10px] px-2 py-0.5 rounded-full border ${data.strength === 'Strong' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                   {data.strength === 'Strong' ? '身强 (得令)' : '身弱 (失令)'}
                 </span>
                 <span className="text-[10px] text-slate-400">
                   喜用: {data.favorableElements.join('、')}
                 </span>
               </div>

               <div className="flex gap-2 mt-3">
                 <div className="flex flex-col">
                   <span className="text-[9px] text-slate-300 uppercase">Year</span>
                   <span className="text-xs font-serif-sc text-slate-600">{data.bazi.year}</span>
                 </div>
                 <div className="flex flex-col border-l border-slate-100 pl-2">
                   <span className="text-[9px] text-slate-300 uppercase">Month</span>
                   <span className="text-xs font-serif-sc text-slate-600">{data.bazi.month}</span>
                 </div>
                 <div className="flex flex-col border-l border-slate-100 pl-2">
                   <span className="text-[9px] text-slate-300 uppercase">Day</span>
                   <span className="text-xs font-serif-sc text-slate-600">{data.bazi.day}</span>
                 </div>
               </div>
            </div>
            <div className="flex flex-col items-end">
               <span className="text-xs text-slate-400 mb-1">今日磁场</span>
               <div className="flex text-violet-500 gap-0.5">
                  <Sparkles size={14} fill="currentColor" />
                  <Sparkles size={14} fill="currentColor" />
                  <Sparkles size={14} fill="currentColor" />
                  <Sparkles size={14} className="text-slate-200" fill="currentColor" />
                  <Sparkles size={14} className="text-slate-200" fill="currentColor" />
               </div>
            </div>
         </div>
      </div>

      {/* 2. Detailed Energy Guide (Strict Color Logic) */}
      <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50">
        <h3 className="text-slate-800 font-medium mb-8 flex items-center gap-2 text-lg">
          <Sparkles size={18} className="text-violet-500" />
          <span>今日能量指引</span>
        </h3>

        {/* Hero Color Layout */}
        <div className="flex items-center justify-center gap-8 mb-8 relative">
           {/* Avoid Left - Smaller for visual hierarchy */}
           <div className="flex flex-col items-center gap-2 opacity-70">
             <div 
               className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center shadow-inner"
               style={{ backgroundColor: data.avoidColor.hex }}
             >
                <Ban size={16} className="text-white mix-blend-overlay" />
             </div>
             <span className="text-[10px] text-slate-400">忌用: {data.avoidColor.name}</span>
           </div>

           {/* Main Center - Large */}
           <div className="flex flex-col items-center gap-3 relative z-10">
              <div className="relative group">
                <div 
                  className="w-24 h-24 rounded-full shadow-2xl shadow-slate-300 border-4 border-white ring-1 ring-slate-100 transition-transform duration-500"
                  style={{ backgroundColor: data.mainColor.hex }}
                />
                <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1.5 shadow-sm border border-slate-50">
                   <Sparkles size={14} className="text-yellow-500 fill-yellow-500" />
                </div>
              </div>
              <div className="text-center">
                <span className="block text-xl font-serif font-medium text-slate-800 tracking-tight">{data.mainColor.name}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-widest">Main Color</span>
              </div>
           </div>

           {/* Support Right - Medium */}
           <div className="flex flex-col items-center gap-2">
             <div 
               className="w-12 h-12 rounded-full shadow-md border-2 border-white ring-1 ring-slate-100"
               style={{ backgroundColor: data.supportColor.hex }}
             />
             <span className="text-[10px] text-slate-500">辅佐: {data.supportColor.name}</span>
           </div>
        </div>

        {/* Material Recommendations */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {data.materials.map((item, i) => (
            <span key={i} className="px-3 py-1.5 rounded-xl text-xs bg-slate-50 text-slate-600 border border-slate-100">
              {item}
            </span>
          ))}
        </div>

        {/* Deep Analysis Text Box */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 relative">
          <Sparkles size={16} className="absolute top-4 left-4 text-violet-400 opacity-50" />
          <p className="text-sm text-slate-600 leading-7 font-light text-justify tracking-wide indent-6">
            {data.analysis}
          </p>
        </div>
      </div>

      {/* 3. Compass Card */}
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 relative overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
             <div className="p-1.5 rounded-full bg-violet-100 text-violet-600">
               <MapPin size={16} />
             </div>
             <h3 className="text-lg font-medium text-slate-800 text-left">灵感方位</h3>
        </div>
        
        <div className="flex flex-col items-center justify-center my-6">
           <h2 className="text-6xl font-serif-sc font-light text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-violet-500 pb-2">
             {data.flyingStar.direction}
           </h2>
           <div className="flex items-center gap-2 mt-4 text-violet-500 text-sm bg-violet-50 px-3 py-1 rounded-full">
              <Sparkles size={12} />
              <span>财位 · 贵人 · 机遇</span>
           </div>
        </div>
        
        <div className="bg-slate-50 rounded-xl p-4 text-center">
            <p className="text-xs text-slate-500 leading-relaxed">
               {data.currentCity}的朋友，今日{data.flyingStar.centerStar.name}飞临<span className="font-bold text-slate-700">**{data.flyingStar.direction}**</span>方。建议在此方位办公、洽谈或静坐，有助于吸纳吉气，提升运势。
            </p>
        </div>
      </div>

      {/* 4. Grid Accordion */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
        <button 
          onClick={() => setIsGridOpen(!isGridOpen)}
          className="w-full flex items-center justify-between p-5 text-slate-500 hover:text-violet-600 transition-colors"
        >
          <div className="flex items-center gap-2">
             <span className="p-1 rounded bg-slate-100">
               <Info size={14} />
             </span>
             <span className="text-sm">能量流动图 (数据参考)</span>
          </div>
          {isGridOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        {isGridOpen && (
          <div className="p-6 pt-0 bg-slate-50/50 animate-in slide-in-from-top-2 duration-300">
            <FlyingStarChart grid={data.flyingStar.grid} />
            <p className="text-center text-[10px] text-slate-400 mt-4">
               根据洛书轨迹飞布 · 中宫为核心能量
            </p>
          </div>
        )}
      </div>

      <div className="text-center pb-4">
         <p className="text-[10px] text-slate-300">感知能量 · 找回平衡 · 每日更新</p>
      </div>

    </div>
  );
};

export default TodayView;
