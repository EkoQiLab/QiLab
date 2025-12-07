import React from 'react';
import { UserProfile, AstrologyResult, ForecastItem } from '../types';
import { calculateAstrology, getForecast } from '../utils/astrology';
import { Sparkles, ChevronLeft, Share2, Compass, MapPin, AlertTriangle } from 'lucide-react';
import { ExportPoster } from './ExportPoster';
import html2canvas from 'html2canvas';

interface ResultViewProps {
  profile: UserProfile;
  onReset: () => void;
  targetDate: Date;
  activeTab: 'today' | 'forecast';
  onTabChange: (tab: 'today' | 'forecast') => void;
  onSelectDate: (date: Date) => void;
  onBack?: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ 
  profile, onReset, targetDate, activeTab, onTabChange, onSelectDate, onBack
}) => {
  let result: AstrologyResult | null = null;
  let forecast: ForecastItem[] | null = null;
  let error: string | null = null;

  try {
    result = calculateAstrology(profile, targetDate);
    forecast = getForecast(profile);
  } catch (e: any) {
    console.error("Calculation Error:", e);
    error = e.message || "未知算法错误";
  }

  const isDetailView = !!onBack;

  if (error) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-screen text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4"><AlertTriangle className="w-8 h-8 text-red-500" /></div>
        <h3 className="text-lg font-bold text-slate-800 mb-2">系统升级中</h3>
        <p className="text-sm text-slate-500 mb-6 bg-slate-50 p-4 rounded font-mono text-xs">{error}</p>
        <button onClick={onReset} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-bold">重置数据</button>
      </div>
    );
  }

  if (!result || !forecast) return null;

  const handleShare = async () => {
    const element = document.getElementById('export-poster');
    if (!element) return;
    try {
      const canvas = await html2canvas(element, { backgroundColor: '#ffffff', scale: 2 });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement('a');
      link.href = image;
      link.download = `qi-lab-${result.date.toISOString().split('T')[0]}.png`;
      link.click();
    } catch (err) {
      console.error(err);
      alert("生成海报失败");
    }
  };

  const renderStars = (rating: number) => (
    <div className="flex gap-1">{[...Array(5)].map((_, i) => (<Sparkles key={i} className={`w-4 h-4 ${i < rating ? 'text-violet-500 fill-violet-500' : 'text-slate-200'}`} />))}</div>
  );

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <ExportPoster result={result} id="export-poster" />
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex justify-between items-center">
        <button onClick={isDetailView ? onBack : onReset} className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors"><ChevronLeft className="w-5 h-5" /><span className="text-sm font-medium">{isDetailView ? '返回' : '重新感知'}</span></button>
        <button onClick={handleShare} className="text-slate-400 hover:text-violet-500 transition-colors"><Share2 className="w-5 h-5" /></button>
      </div>

      {!isDetailView && (
        <div className="px-6 mt-6">
          <div className="bg-slate-100 p-1 rounded-2xl flex relative">
            <button onClick={() => onTabChange('today')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${activeTab === 'today' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400'}`}>感知今日</button>
            <button onClick={() => onTabChange('forecast')} className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${activeTab === 'forecast' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-400'}`}>未来趋势</button>
          </div>
        </div>
      )}

      {!isDetailView && activeTab === 'forecast' ? (
        <div className="px-6 mt-8 space-y-4">
          <h2 className="text-slate-400 text-xs font-bold tracking-widest uppercase mb-4">未来三日趋势</h2>
          {forecast.map((item, idx) => (
            <div key={idx} onClick={() => onSelectDate(item.date)} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer">
              <div className="flex items-center gap-4"><div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${item.trendIcon === 'up' ? 'bg-green-50 text-green-600' : 'bg-slate-50 text-slate-500'}`}>{item.starNumber}</div><div><div className="flex items-center gap-2 mb-1"><span className="text-xs text-slate-400 font-medium">{item.dateLabel}</span><span className="text-sm font-bold text-slate-700">{item.starName}</span><span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded-md">值日</span></div><p className="text-xs text-slate-500 line-clamp-1">{item.suggestion}</p></div></div>
              <div className="flex flex-col gap-2 items-end"><div className="flex items-center gap-2"><span className="text-[10px] text-slate-400 font-medium">{item.mainColor.name}</span><div className="w-8 h-8 rounded-full shadow-sm border border-slate-100" style={{ backgroundColor: item.mainColor.hex }}></div></div><div className="flex items-center gap-2 opacity-60"><div className="w-5 h-5 rounded-full" style={{ backgroundColor: item.supportColor.hex }}></div></div></div>
            </div>
          ))}
          <div className="text-center mt-8 text-xs text-slate-400 leading-relaxed">点击列表查看当日能量详情<br/>五行生克推演 · 仅供参考</div>
        </div>
      ) : (
        <div className="px-6 mt-8 space-y-6">
          <div className="text-center mb-2"><h2 className="text-lg font-medium text-slate-600">{result.date.getFullYear()}年{result.date.getMonth()+1}月{result.date.getDate()}日</h2><div className="flex items-center justify-center gap-1 text-xs text-violet-400 mt-1"><MapPin className="w-3 h-3" /><span>当前城市: {result.currentCity || '未知'}</span></div></div>
          
          <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-white relative overflow-hidden">
            <div className="flex justify-between items-start mb-6"><div><p className="text-xs text-slate-400 font-bold mb-1">{result.nickname ? `${result.nickname} 的专属能量` : '你的专属能量'}</p><div className="flex items-baseline gap-2"><span className="text-4xl font-serif text-violet-600 font-bold">{result.dayMasterElementCn}</span><span className="text-lg text-slate-600">({result.bazi.elementCn})</span></div><div className="mt-2 flex gap-2"><span className={`text-[10px] px-2 py-1 rounded-full font-bold ${result.strength === 'Strong' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>{result.strength === 'Strong' ? '身强 (得令)' : '身弱 (失令)'}</span><span className="text-[10px] text-slate-400 py-1">喜用: {result.favorableElements.join('、')}</span></div></div><div className="text-right"><p className="text-xs text-slate-400 font-bold mb-1">今日磁场</p>{renderStars(result.starRating)}<div className="mt-2 flex justify-end gap-1"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: result.mainColor.hex }} /><div className="w-3 h-3 rounded-full" style={{ backgroundColor: result.supportColor.hex }} /></div></div></div>
            <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-4"><div><p className="text-[10px] text-slate-300 uppercase">Year</p><p className="text-sm text-slate-600">{result.bazi.year}</p></div><div><p className="text-[10px] text-slate-300 uppercase">Month</p><p className="text-sm text-slate-600">{result.bazi.month}</p></div><div><p className="text-[10px] text-slate-300 uppercase">Day</p><p className="text-sm text-slate-600">{result.bazi.day}</p></div></div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-white text-center">
            <div className="flex items-center justify-center gap-2 mb-8 text-slate-800"><Sparkles className="w-5 h-5 text-violet-500" /><h3 className="text-lg font-bold">今日能量指引</h3></div>
            <div className="flex items-end justify-center gap-6 mb-8">
              <div className="flex flex-col items-center gap-2 pb-2"><div className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center text-slate-300 relative" style={{ backgroundColor: result.avoidColor.hex }}><div className="w-[1px] h-6 bg-white/50 rotate-45 absolute" /><div className="w-[1px] h-6 bg-white/50 -rotate-45 absolute" /><div className="w-4 h-4 rounded-full border border-white/50" /></div><span className="text-[10px] text-slate-400">忌用: {result.avoidColor.name}</span></div>
              <div className="flex flex-col items-center gap-3"><div className="w-24 h-24 rounded-full shadow-2xl ring-4 ring-white relative flex items-center justify-center" style={{ backgroundColor: result.mainColor.hex }}><div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1.5 shadow-md"><Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400" /></div></div><div><p className="text-xl font-serif font-bold text-slate-700">{result.mainColor.name}</p><p className="text-[10px] text-slate-400 tracking-widest uppercase">Main Color</p></div></div>
              <div className="flex flex-col items-center gap-2 pb-2"><div className="w-12 h-12 rounded-full shadow-lg ring-2 ring-white" style={{ backgroundColor: result.supportColor.hex }} /><span className="text-[10px] text-slate-400">辅佐: {result.supportColor.name}</span></div>
            </div>
            <div className="flex justify-center gap-3 flex-wrap">{result.materials.map((m, i) => (<span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-600 text-xs rounded-lg font-medium">{m}</span>))}</div>
            
            {/* 文案框：样式已对齐 */}
            <div className="bg-slate-50/80 p-6 rounded-3xl border border-slate-100 mt-8 text-left">
              <div className="flex gap-3">
                <Sparkles className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-600 leading-7 text-justify whitespace-pre-wrap">{result.analysis}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
            {/* ★★★ 修复点：添加 justify-center 居中对齐 ★★★ */}
            <div className="flex items-center justify-center gap-2 mb-6"><Compass className="w-5 h-5 text-violet-500" /><h3 className="text-base font-bold text-slate-800">今日灵感方位</h3></div>
            <div className="text-center mb-8"><p className="text-5xl font-serif text-violet-500 mb-3">{result.flyingStar.direction}</p><div className="inline-flex gap-2">{['财位', '贵人', '机遇'].map((tag, i) => (<span key={i} className="px-2 py-0.5 bg-violet-50 text-violet-600 text-[10px] rounded-md">{tag}</span>))}</div></div>
            <div className="bg-slate-50/80 p-6 rounded-3xl border border-slate-100">
               <div className="flex gap-3"><MapPin className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" /><p className="text-sm text-slate-600 leading-7 text-justify whitespace-pre-wrap">{result.locationAdvice}</p></div>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
            <details className="group"><summary className="flex justify-between items-center p-6 cursor-pointer list-none"><div className="flex items-center gap-2"><div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 group-open:bg-violet-100 group-open:text-violet-500 transition-colors"><span className="text-[10px]">i</span></div><span className="text-sm font-bold text-slate-600">能量流动图 (数据参考)</span></div><span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span></summary>
              <div className="px-6 pb-8"><div className="grid grid-cols-3 gap-2 max-w-[300px] mx-auto">{result.flyingStar.grid.map((cell, i) => (<div key={i} className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 ${cell.isCenter ? 'bg-violet-50 border-2 border-violet-100' : 'bg-slate-50'}`}><span className={`text-2xl font-bold font-serif ${cell.isCenter ? 'text-violet-600' : 'text-slate-400'}`} style={{ color: cell.isCenter ? undefined : cell.color }}>{cell.number}</span><span className="text-[10px] text-slate-400 scale-90">{cell.name}</span></div>))}</div><p className="text-center text-[10px] text-slate-300 mt-4">根据洛书轨迹飞布 · 中宫为核心能量</p></div>
            </details>
          </div>
          <div className="text-center pt-8 pb-12"><p className="text-[10px] text-slate-300">感知能量 · 找回平衡 · 每日更新</p></div>
        </div>
      )}
    </div>
  );
};

export default ResultView;