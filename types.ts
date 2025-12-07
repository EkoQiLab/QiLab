export interface UserProfile {
  nickname: string; // ★ 新增：用户昵称
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  birthHour: number;
  birthMinute: number;
  gender: 'male' | 'female';
  currentCity: string;
}

export interface EnergyColor {
  hex: string;
  name: string;
}

export interface GridCell {
  number: number;
  name: string;
  color: string;
  direction: string;
  isCenter: boolean;
  elementCn: string;
}

export interface FlyingStarData {
  centerStar: {
    name: string;
    number: number;
    element: string;
    description: string;
  };
  grid: GridCell[];
  direction: string;
}

export interface BaZi {
  year: string;
  month: string;
  day: string;
  hour: string;
  element: string;
  elementCn: string;
}

export interface AstrologyResult {
  date: Date;
  dayMaster: string;
  dayMasterElement: string;
  dayMasterElementCn: string;
  strength: 'Strong' | 'Weak';
  favorableElements: string[];
  bazi: BaZi;
  mainColor: EnergyColor;
  supportColor: EnergyColor;
  avoidColor: EnergyColor;
  materials: string[];
  analysis: string;
  flyingStar: FlyingStarData;
  quote: string;
  currentCity: string;
  starRating: number;
  locationAdvice: string;
  nickname: string; // 传递给结果页
}

export interface ForecastItem {
  date: Date;
  dateLabel: string;
  starNumber: number;
  starName: string;
  trendIcon: 'up' | 'down' | 'flat';
  suggestion: string;
  mainColor: EnergyColor;
  supportColor: EnergyColor;
}