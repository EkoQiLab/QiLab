import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import InputForm from './components/InputForm';
import ResultView from './components/ResultView';

function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  
  // 状态管理
  const [activeTab, setActiveTab] = useState<'today' | 'forecast'>('today');
  const [viewDate, setViewDate] = useState<Date | null>(null);

  // 初始化：读取本地缓存
  useEffect(() => {
    try {
      const saved = localStorage.getItem('qi_lab_profile');
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch (e) {
      console.error("读取缓存失败", e);
    }
  }, []);

  const handleProfileSubmit = (data: UserProfile) => {
    setProfile(data);
    localStorage.setItem('qi_lab_profile', JSON.stringify(data));
  };

  // ★★★ 核心修复：修改“重新感知”逻辑 ★★★
  const handleReset = () => {
    // 1. 不要删除 localStorage！(注释掉下面这行)
    // localStorage.removeItem('qi_lab_profile'); 
    
    // 2. 只清空当前的 profile 状态，让界面切回 InputForm
    setProfile(null);
    
    // 3. 重置视图状态
    setActiveTab('today');
    setViewDate(null);
  };

  const handleBack = () => {
    if (viewDate) {
      setViewDate(null);
    }
  };

  if (!profile) {
    return <InputForm onSubmit={handleProfileSubmit} />;
  }

  const targetDate = viewDate || new Date();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-violet-100">
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        <ResultView 
          profile={profile} 
          onReset={handleReset} 
          targetDate={targetDate}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onSelectDate={(date) => {
            setViewDate(date);
          }}
          onBack={viewDate ? handleBack : undefined} 
        />
      </div>
    </div>
  );
}

export default App;