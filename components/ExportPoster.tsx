import React from 'react';
import { AstrologyResult } from '../types';
import { Sparkles, MapPin, Quote } from 'lucide-react';

interface ExportPosterProps {
  result: AstrologyResult;
  id?: string;
}

export const ExportPoster: React.FC<ExportPosterProps> = ({ result, id }) => {
  // 处理显示名称：如果有昵称显示昵称，没有则显示“我的”
  const displayName = result.nickname || '我';

  return (
    <div
      id={id}
      className="fixed left-[-9999px] top-0 w-[375px] min-h-[667px] bg-white text-slate-800 font-sans overflow-hidden flex flex-col"
      style={{ padding: '40px 32px' }}
    >
      {/* 1. 顶部：日期 (极简杂志风) */}
      <div className="flex justify-between items-end border-b-2 border-slate-900 pb-4 mb-8">
        <div className="flex flex-col">
           <span className="text-5xl font-serif font-bold text-slate-900 leading-none">
             {String(result.date.getDate()).padStart(2, '0')}
           </span>
           <span className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
             {result.date.getFullYear()}.{String(result.date.getMonth() + 1).padStart(2, '0')}
           </span>
        </div>
        <div className="flex flex-col items-end opacity-60">
          <Sparkles className="w-5 h-5 text-slate-800 mb-1" />
          <span className="text-[10px] font-bold text-slate-800 tracking-widest">QI LAB</span>
        </div>
      </div>

      {/* 2. 身份定义 (我是谁) - ★★★ 核心修改点 ★★★ */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold tracking-wider rounded uppercase">
                Daily Energy
            </span>
        </div>
        <h1 className="text-3xl font-serif font-bold text-slate-900 leading-tight">
            {displayName}的<br/>
            <span className="text-violet-600">能量日签</span>
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-medium">
            本命内核：{result.dayMasterElementCn} ({result.bazi.elementCn})
        </p>
      </div>

      {/* 3. 视觉核心：能量色块 */}
      <div className="flex-1 flex flex-col items-center justify-center mb-8">
        <div className="relative mb-6">
           {/* 主色大圆 */}
           <div 
             className="w-44 h-44 rounded-full shadow-2xl relative z-10 flex items-center justify-center"
             style={{ backgroundColor: result.mainColor.hex }}
           >
              {/* 装饰：光泽感 */}
              <div className="absolute top-8 right-8 w-8 h-8 bg-white/20 rounded-full blur-md"></div>
           </div>
           
           {/* 辅色小圆 (卫星) */}
           <div 
             className="w-16 h-16 rounded-full absolute -bottom-2 -right-4 z-20 shadow-lg border-4 border-white flex items-center justify-center"
             style={{ backgroundColor: result.supportColor.hex }}
           >
           </div>
        </div>

        {/* 颜色名称 */}
        <div className="text-center">
           <h3 className="text-2xl font-serif font-bold text-slate-800 mb-1">{result.mainColor.name}</h3>
           <div className="flex items-center gap-2 justify-center text-[10px] text-slate-400 uppercase tracking-widest">
              <span>Lucky Color</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>{result.supportColor.name}</span>
           </div>
        </div>
      </div>

      {/* 4. 金句 (展示自我态度) */}
      <div className="relative mb-8">
        <Quote className="w-6 h-6 text-slate-200 absolute -top-3 -left-2 fill-slate-100" />
        <p className="text-base font-serif text-slate-700 leading-loose text-justify px-4 relative z-10">
          {result.quote}
        </p>
      </div>

      {/* 5. 底部信息：坐标与气场 */}
      <div className="mt-auto bg-slate-50 rounded-xl p-4 flex justify-between items-center text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-violet-500" />
          <span className="font-bold">{result.currentCity || 'Location'}</span>
          <span className="text-slate-300">|</span>
          <span>{result.flyingStar.direction}方吉</span>
        </div>
        <div className="font-mono text-[10px] text-slate-300">
           #{result.bazi.day}日
        </div>
      </div>

    </div>
  );
};