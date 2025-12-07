import React, { useState, useEffect, useRef } from 'react';
import { UserProfile } from '../types';
import { Sparkles, MapPin } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserProfile) => void;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<UserProfile>({
    nickname: '',
    birthYear: 1990,
    birthMonth: 1,
    birthDay: 1,
    birthHour: 12,
    birthMinute: 0,
    gender: 'female',
    currentCity: ''
  });

  // 引用定义 (用于自动跳转)
  const yearRef = useRef<HTMLInputElement>(null);
  const monthRef = useRef<HTMLInputElement>(null);
  const dayRef = useRef<HTMLInputElement>(null);
  const hourRef = useRef<HTMLInputElement>(null);
  const minuteRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('qi_lab_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        setFormData(prev => ({
          ...prev,
          ...parsed,
          nickname: parsed.nickname || '',
          birthYear: Number(parsed.birthYear),
          birthMonth: Number(parsed.birthMonth),
          birthDay: Number(parsed.birthDay),
          birthHour: Number(parsed.birthHour),
          birthMinute: Number(parsed.birthMinute)
        }));
      } else {
        setFormData(prev => ({ ...prev, currentCity: '北京' }));
      }
    } catch (e) {
      console.error("Failed to load saved profile", e);
    }
  }, []);

  const handleNumberInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof UserProfile,
    maxLength: number,
    maxVal: number,
    nextRef?: React.RefObject<HTMLInputElement>
  ) => {
    let val = e.target.value;
    val = val.replace(/[^\d]/g, ''); // 只许数字

    if (val.length > maxLength) {
      val = val.slice(0, maxLength);
    }

    if (val !== '') {
      const num = parseInt(val, 10);
      // 年份特殊处理，其他字段限制最大值
      if (field !== 'birthYear' && num > maxVal) {
        val = maxVal.toString();
      }
      if (field === 'birthHour' && num > 23) val = '23';
      if (field === 'birthMinute' && num > 59) val = '59';
    }

    setFormData(prev => ({
      ...prev,
      [field]: val === '' ? '' : parseInt(val, 10)
    }));

    // 自动跳转逻辑
    if (val.length === maxLength && nextRef && nextRef.current) {
      nextRef.current.focus();
    }
  };

  // ★★★ 新增：点击输入框时，自动全选已有内容 ★★★
  // 这样用户直接打字就能覆盖默认值，不会出现 "112" 的情况
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nickname.trim()) {
      alert('请输入您的称呼');
      return;
    }
    if (!formData.currentCity) {
      alert('请填写城市信息');
      return;
    }
    const year = Number(formData.birthYear);
    const month = Number(formData.birthMonth);
    const day = Number(formData.birthDay);
    
    if (year < 1900 || year > 2100) { alert('请输入有效的年份'); return; }
    if (month < 1 || month > 12) { alert('月份不正确'); return; }
    if (day < 1 || day > 31) { alert('日期不正确'); return; }

    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-0 md:p-4">
      <div className="w-full max-w-md bg-white md:rounded-3xl shadow-none md:shadow-2xl overflow-hidden min-h-screen md:min-h-0 flex flex-col">
        
        <div className="pt-12 pb-8 px-8 text-center bg-gradient-to-b from-slate-50 to-white">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-serif text-slate-900 mb-2">气场局 Qi Lab</h1>
          <p className="text-slate-500 text-sm tracking-widest uppercase">每日运势与穿搭指南</p>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 px-8 pb-32 md:pb-8 flex flex-col gap-6">
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              如何称呼你 <span className="text-violet-500">*</span>
            </label>
            <input
              type="text"
              value={formData.nickname}
              onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
              placeholder="请输入称呼"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              出生日期 <span className="text-violet-500">*</span>
            </label>
            <div className="grid grid-cols-3 gap-3">
              <input
                ref={yearRef}
                type="text" 
                inputMode="numeric"
                value={formData.birthYear || ''}
                onFocus={handleFocus} // ★ 加了全选
                onChange={(e) => handleNumberInput(e, 'birthYear', 4, 2100, monthRef)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-center focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700 placeholder-slate-300"
                placeholder="YYYY"
              />
              <input
                ref={monthRef}
                type="text"
                inputMode="numeric"
                value={formData.birthMonth || ''}
                onFocus={handleFocus} // ★ 加了全选
                onChange={(e) => handleNumberInput(e, 'birthMonth', 2, 12, dayRef)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-center focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
                placeholder="MM"
              />
              <input
                ref={dayRef}
                type="text"
                inputMode="numeric"
                value={formData.birthDay || ''}
                onFocus={handleFocus} // ★ 加了全选
                onChange={(e) => handleNumberInput(e, 'birthDay', 2, 31, hourRef)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-center focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
                placeholder="DD"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              出生时间 <span className="text-violet-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input
                ref={hourRef}
                type="text"
                inputMode="numeric"
                value={formData.birthHour === 0 ? '0' : (formData.birthHour || '')}
                onFocus={handleFocus} // ★ 加了全选
                onChange={(e) => handleNumberInput(e, 'birthHour', 2, 23, minuteRef)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-center focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
                placeholder="HH"
              />
              <input
                ref={minuteRef}
                type="text"
                inputMode="numeric"
                value={formData.birthMinute === 0 ? '0' : (formData.birthMinute || '')}
                onFocus={handleFocus} // ★ 加了全选
                onChange={(e) => handleNumberInput(e, 'birthMinute', 2, 59)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-center focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
                placeholder="MM"
              />
            </div>
            <p className="text-[10px] text-slate-400">*自动校准真太阳时</p>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              性别 <span className="text-violet-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'male' })}
                className={`py-3 rounded-2xl font-medium transition-all ${
                  formData.gender === 'male'
                    ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                    : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-50'
                }`}
              >
                男
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, gender: 'female' })}
                className={`py-3 rounded-2xl font-medium transition-all ${
                  formData.gender === 'female'
                    ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/30 scale-[1.02]'
                    : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-50'
                }`}
              >
                女
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              当前城市 <span className="text-violet-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <input
                type="text"
                value={formData.currentCity}
                onChange={(e) => setFormData({ ...formData, currentCity: e.target.value })}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all font-medium text-slate-700"
                placeholder="例如: 北京"
              />
            </div>
          </div>

          {/* ★★★ 修复按钮对齐问题：统一 Padding 和 Flex 居中 ★★★ */}
          <div className="fixed bottom-0 left-0 right-0 px-8 py-6 bg-gradient-to-t from-white via-white/90 to-transparent z-10 md:absolute md:bg-none flex justify-center">
            <button
              type="submit"
              className="w-full max-w-md py-4 bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/30 active:scale-[0.98] transition-all"
            >
              感知今日磁场
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default InputForm;