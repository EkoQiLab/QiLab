import { Solar, Lunar } from 'lunar-javascript';
import { AstrologyResult, EnergyColor, ForecastItem, UserProfile, GridCell } from '../types';

// --- 1. Constants ---
const ELEMENT_CN: Record<string, string> = { 'Wood': '木', 'Fire': '火', 'Earth': '土', 'Metal': '金', 'Water': '水' };
const HEAVENLY_STEMS: Record<string, { element: string }> = {
  '甲': { element: 'Wood' }, '乙': { element: 'Wood' }, '丙': { element: 'Fire' }, '丁': { element: 'Fire' },
  '戊': { element: 'Earth' }, '己': { element: 'Earth' }, '庚': { element: 'Metal' }, '辛': { element: 'Metal' },
  '壬': { element: 'Water' }, '癸': { element: 'Water' },
};
const ZHI_ELEMENTS: Record<string, string> = {
  '寅': 'Wood', '卯': 'Wood', '巳': 'Fire', '午': 'Fire', '申': 'Metal', '酉': 'Metal', '亥': 'Water', '子': 'Water', 
  '辰': 'Earth', '戌': 'Earth', '丑': 'Earth', '未': 'Earth'
};
const FASHION_PALETTE: Record<string, { base: EnergyColor; dark: EnergyColor; light: EnergyColor }> = {
  'Wood': { base: { hex: '#556b2f', name: '绿色' }, dark: { hex: '#2f3e35', name: '墨绿' }, light: { hex: '#7a9a83', name: '青绿' } },
  'Fire': { base: { hex: '#a8524d', name: '正红' }, dark: { hex: '#703833', name: '砖红' }, light: { hex: '#d1a6a6', name: '藕粉' } },
  'Earth': { base: { hex: '#cba35d', name: '姜黄' }, dark: { hex: '#6d5246', name: '棕色' }, light: { hex: '#b0a088', name: '卡其' } },
  'Metal': { base: { hex: '#f2f0ea', name: '纯白' }, dark: { hex: '#8a8a86', name: '灰色' }, light: { hex: '#dcd3c4', name: '米白' } },
  'Water': { base: { hex: '#2b2b2b', name: '黑色' }, dark: { hex: '#324255', name: '深蓝' }, light: { hex: '#7b90a6', name: '天蓝' } },
};
const STAR_NAMES: Record<number, { name: string; element: string; color: string }> = {
  1: { name: '一白贪狼', element: 'Water', color: '#3b82f6' }, 2: { name: '二黑巨门', element: 'Earth', color: '#1e293b' },
  3: { name: '三碧禄存', element: 'Wood', color: '#10b981' }, 4: { name: '四绿文曲', element: 'Wood', color: '#34d399' },
  5: { name: '五黄廉贞', element: 'Earth', color: '#eab308' }, 6: { name: '六白武曲', element: 'Metal', color: '#94a3b8' },
  7: { name: '七赤破军', element: 'Metal', color: '#f87171' }, 8: { name: '八白左辅', element: 'Earth', color: '#f1f5f9' },
  9: { name: '九紫右弼', element: 'Fire', color: '#a78bfa' },
};
const MATERIAL_SUGGESTIONS: Record<string, string[]> = {
  'Wood': ['毛绒挂件', '编织手机绳', '帆布/棉麻', '木质饰品'], 'Fire': ['树脂/亚克力', '亮色手机壳', '几何配饰', '皮革单品'], 
  'Earth': ['玉石/陶瓷', '磨砂质感', '方形包袋', '矿石晶体'], 'Metal': ['金属链条', '银饰/钛钢', '极简圆环', '流光质感'], 
  'Water': ['珍珠/水晶', '透明材质', '流苏/波浪', '水生调香氛'],
};
const ELEMENT_QUOTES: Record<string, string[]> = {
  'Wood': ["允许自己缓慢生长。", "向下扎根，获得宁静。", "柔软往往比坚硬更强大。", "把春天穿在身上。"],
  'Fire': ["你本就光芒万丈。", "热情是最高级的能量。", "让自己成为光源。", "今日气场：明媚。"],
  'Earth': ["做自己最稳的靠山。", "稳住，就能赢。", "厚积薄发。", "大地的能量最深厚。"],
  'Metal': ["做减法是高级活法。", "保持棱角。", "理智是迷人的性感。", "像钻石一样通透。"],
  'Water': ["上善若水。", "绕过障碍，能量不腐。", "深邃如星辰大海。", "以柔克刚。"]
};
const PATH_INDICES = [4, 0, 3, 2, 7, 1, 6, 5, 8]; 
const DIRECTIONS = ['西北', '正北', '东北', '正西', '中宫', '正东', '西南', '正南', '东南'];
const PRODUCED_BY_MAP: Record<string, string> = { Wood: 'Water', Fire: 'Wood', Earth: 'Fire', Metal: 'Earth', Water: 'Metal' };
const PRODUCING_MAP: Record<string, string> = { Wood: 'Fire', Fire: 'Earth', Earth: 'Metal', Metal: 'Water', Water: 'Wood' };
const CONTROLLED_BY_MAP: Record<string, string> = { Wood: 'Metal', Fire: 'Water', Earth: 'Wood', Metal: 'Fire', Water: 'Earth' };
const CONTROLLING_MAP: Record<string, string> = { Wood: 'Earth', Fire: 'Metal', Earth: 'Water', Metal: 'Wood', Water: 'Fire' };

// --- 2. Core Logic ---

// ★★★ 修复点：彻底修正日期计算逻辑，防止报错 ★★★
function getHardcodedStar(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth(); 
  const d = date.getDate();
  
  // 锚点：2025年12月6日 12:00:00 (飞星: 8)
  const anchorDateObj = new Date(2025, 11, 6, 12, 0, 0); 
  const targetDateObj = new Date(y, m, d, 12, 0, 0);
  
  const diffTime = targetDateObj.getTime() - anchorDateObj.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  
  let star = (8 + diffDays) % 9;
  if (star <= 0) star += 9;
  return star;
}

function calculateUserStrength(dmElement: string, monthBranch: string): 'Strong' | 'Weak' {
  const monthElement = ZHI_ELEMENTS[monthBranch];
  if (monthElement === dmElement || monthElement === PRODUCED_BY_MAP[dmElement]) return 'Strong';
  return 'Weak';
}

function determineFavorableElements(dmElement: string, strength: 'Strong' | 'Weak'): string[] {
  if (strength === 'Weak') return [PRODUCED_BY_MAP[dmElement], dmElement];
  else return [PRODUCING_MAP[dmElement], CONTROLLING_MAP[dmElement], CONTROLLED_BY_MAP[dmElement]];
}

function getDailyLuckyColors(dmElement: string, starElement: string, strength: 'Strong' | 'Weak') {
  let solutionEl: string = 'Earth', shade: 'base' | 'dark' | 'light' = 'base', avoidEl: string = 'Fire';
  let rel: string = 'Companion', relCn: string = '比劫帮身';

  // 1. 判定关系
  if (PRODUCED_BY_MAP[dmElement] === starElement) { rel = 'Resource'; relCn = '印星生身'; }
  else if (PRODUCING_MAP[dmElement] === starElement) { rel = 'Output'; relCn = '食伤泄秀'; }
  else if (CONTROLLED_BY_MAP[dmElement] === starElement) { rel = 'Power'; relCn = '官杀克身'; }
  else if (CONTROLLING_MAP[dmElement] === starElement) { rel = 'Wealth'; relCn = '财星耗身'; }
  else { rel = 'Companion'; relCn = '比劫帮身'; }

  // 2. 决策矩阵
  if (strength === 'Weak') {
    avoidEl = CONTROLLED_BY_MAP[dmElement];
    if (rel === 'Power') { solutionEl = PRODUCED_BY_MAP[dmElement]; shade = 'dark'; avoidEl = starElement; }
    else if (rel === 'Wealth') { solutionEl = dmElement; shade = 'dark'; avoidEl = starElement; }
    else if (rel === 'Output') { solutionEl = PRODUCED_BY_MAP[dmElement]; shade = 'base'; avoidEl = starElement; }
    else if (rel === 'Resource') { solutionEl = PRODUCING_MAP[dmElement]; shade = 'light'; } 
    else { solutionEl = CONTROLLING_MAP[dmElement]; shade = 'base'; }
  } else {
    avoidEl = PRODUCED_BY_MAP[dmElement];
    if (rel === 'Power') { solutionEl = PRODUCING_MAP[dmElement]; shade = 'base'; }
    else if (rel === 'Wealth') { solutionEl = starElement; shade = 'dark'; avoidEl = dmElement; }
    else if (rel === 'Output') { solutionEl = starElement; shade = 'base'; }
    else if (rel === 'Resource') { solutionEl = CONTROLLING_MAP[dmElement]; shade = 'light'; avoidEl = starElement; }
    else { solutionEl = PRODUCING_MAP[dmElement]; shade = 'base'; avoidEl = starElement; }
  }

  const palette = FASHION_PALETTE[solutionEl];
  const mainColor = shade === 'base' ? palette.base : (shade === 'light' ? palette.light : palette.dark);
  
  let supportEl = PRODUCED_BY_MAP[solutionEl];
  if (strength === 'Weak' && (rel === 'Resource' || rel === 'Companion')) {
      supportEl = starElement;
  }
  if (supportEl === avoidEl) supportEl = PRODUCING_MAP[solutionEl];
  
  const supportColor = FASHION_PALETTE[supportEl].light;
  const avoidColor = FASHION_PALETTE[avoidEl].dark;

  return { mainColor, supportColor, avoidColor, solutionElement: solutionEl, rel, relCn };
}

function generateAnalysisText(
  nickname: string, 
  dmCn: string, 
  starCn: string, 
  relCn: string, 
  solElCn: string, 
  colorName: string, 
  strength: 'Strong' | 'Weak', 
  relationType: string
): string {
  
  const name = nickname ? `${nickname}宝子` : '宝子';
  const base = `${name}，你的内核为【${dmCn}】，今日环境为【${starCn}】。`;
  let advice = "";

  if (strength === 'Weak') {
    if (relationType === 'Resource') advice = `今日得${starCn}气滋养，能量饱满。不要浪费这份支持，大胆穿上${colorName}（${solElCn}）去表达自我，才华将如泉涌般流出。`;
    else if (relationType === 'Companion') advice = `今日有友朋助力，气场稳固。正是拓展版图的好时机。建议使用${colorName}（${solElCn}）来承接这份财运，合作共赢。`;
    else if (relationType === 'Power') advice = `今日环境略显严苛，压力即是动力。使用${colorName}（${solElCn}）作为你的能量护盾，将挑战转化为内在养分，以柔克刚。`;
    else if (relationType === 'Wealth') advice = `机会很多，切勿贪多嚼不烂。你需要${colorName}（${solElCn}）来增强底气，稳扎稳打，才能将机遇收入囊中。`;
    else advice = `付出较多，容易被消耗。请务必使用${colorName}（${solElCn}）来回补能量，先爱自己，再去爱世界。`;
  } else {
    if (relationType === 'Resource') advice = `今日资源过剩，切勿躺平。建议使用${colorName}（${solElCn}）主动出击，将过剩的资源转化为成果。`;
    else if (relationType === 'Power') advice = `棋逢对手，彰显实力的时刻。使用${colorName}（${solElCn}）驾驭这份权威，展现你的决断力。`;
    else if (relationType === 'Wealth') advice = `财星高照，收获的季节。穿上${colorName}（${solElCn}），把准备兑现为价值，大胆进取，必有回响。`;
    else advice = `灵感迸发，能量顺畅。使用${colorName}（${solElCn}）让才华尽情绽放，今日你就是焦点。`;
  }
  return `${base}\n\n${advice}`;
}

function calculateRating(starNum: number, relation: string): number {
  let score = 3;
  if ([1, 6, 8, 9].includes(starNum)) score += 1;
  if (['Resource', 'Companion', 'Output'].includes(relation)) score += 1;
  return Math.min(score, 5);
}

function generateLocationAdvice(direction: string, materials: string[], city: string, starName: string, nickname: string): string {
  const name = nickname ? `${nickname}宝子` : '宝子';
  const item = (materials && materials.length > 0) ? materials[0] : '能量物';
  const actions = ['陈列', '安置', '点缀'];
  const action = actions[Math.floor(Math.random() * actions.length)];
  
  return `${name}，此刻【${city || '本地'}】的吉气正汇聚于你的 ${direction} 方（${starName}）。\n建议在桌面的此方位，精心${action}一个“${item}”。让它作为一个能量锚点，助你吸纳吉气。`;
}

// --- 3. Exports ---

export const calculateAstrology = (profile: UserProfile, targetDate: Date = new Date()): AstrologyResult => {
  const solarBirth = Solar.fromYmdHms(profile.birthYear, profile.birthMonth, profile.birthDay, profile.birthHour, profile.birthMinute, 0);
  const lunarBirth = solarBirth.getLunar();
  const dayGan = lunarBirth.getDayGan(); 
  const monthZhi = lunarBirth.getMonthZhi();
  const dayMasterInfo = HEAVENLY_STEMS[dayGan] || HEAVENLY_STEMS['甲'];
  const strength = calculateUserStrength(dayMasterInfo.element, monthZhi);
  const favorableElements = determineFavorableElements(dayMasterInfo.element, strength);
  
  const starNum = getHardcodedStar(targetDate);
  const starInfo = STAR_NAMES[starNum];

  const grid = new Array(9).fill(null).map((_, i) => {
    let num = starNum + i; while(num>9) num-=9; 
    const idx = PATH_INDICES[i];
    const s = STAR_NAMES[num];
    return { number: num, name: s.name, color: s.color, direction: DIRECTIONS[idx], isCenter: idx===4, elementCn: ELEMENT_CN[s.element] };
  });

  const { mainColor, supportColor, avoidColor, solutionElement, rel, relCn } = getDailyLuckyColors(dayMasterInfo.element, starInfo.element, strength);
  
  const analysis = generateAnalysisText(
    profile.nickname, 
    ELEMENT_CN[dayMasterInfo.element], 
    ELEMENT_CN[starInfo.element], 
    relCn, 
    ELEMENT_CN[solutionElement], 
    mainColor.name,
    strength,
    rel
  );
  
  const starRating = calculateRating(starNum, rel);

  const elementQuotes = ELEMENT_QUOTES[solutionElement] || ELEMENT_QUOTES['Earth'];
  const dayIndex = targetDate.getDate() % elementQuotes.length;
  const dailyQuote = elementQuotes[dayIndex];

  const dynamicMaterials = MATERIAL_SUGGESTIONS[solutionElement] || ['极简线条', '光泽面料'];

  let bestDirCell = grid.find(c => c.number === 8) || grid.find(c => c.number === 9) || grid.find(c => c.number === 1) || grid[4];
  const bestDirection = bestDirCell?.direction || '正南';
  const bestStarName = bestDirCell?.name || starInfo.name;
  
  const locationAdvice = generateLocationAdvice(bestDirection, dynamicMaterials, profile.currentCity, bestStarName, profile.nickname);

  return {
    date: targetDate, dayMaster: dayGan, dayMasterElement: dayMasterInfo.element, dayMasterElementCn: ELEMENT_CN[dayMasterInfo.element], strength,
    favorableElements: favorableElements.map(e => ELEMENT_CN[e]),
    bazi: { year: lunarBirth.getYearInGanZhi(), month: lunarBirth.getMonthInGanZhi(), day: lunarBirth.getDayInGanZhi(), hour: lunarBirth.getTimeInGanZhi(), element: dayMasterInfo.element, elementCn: ELEMENT_CN[dayMasterInfo.element] },
    mainColor, supportColor, avoidColor, 
    materials: dynamicMaterials,
    analysis,
    flyingStar: { centerStar: { name: starInfo.name, number: starNum, element: starInfo.element, description: '' }, grid, direction: bestDirection },
    quote: dailyQuote, currentCity: profile.currentCity, starRating, locationAdvice,
    nickname: profile.nickname
  };
};

export const getForecast = (profile: UserProfile): ForecastItem[] => {
  const forecast: ForecastItem[] = [];
  const today = new Date();
  const solarBirth = Solar.fromYmdHms(profile.birthYear, profile.birthMonth, profile.birthDay, profile.birthHour, profile.birthMinute, 0);
  const lunarBirth = solarBirth.getLunar();
  const dayGan = lunarBirth.getDayGan(); 
  const monthZhi = lunarBirth.getMonthZhi();
  const dayMasterInfo = HEAVENLY_STEMS[dayGan] || HEAVENLY_STEMS['甲'];
  const strength = calculateUserStrength(dayMasterInfo.element, monthZhi);

  for (let i = 1; i <= 3; i++) {
    const nextDay = new Date(); nextDay.setDate(today.getDate() + i);
    const starNum = getHardcodedStar(nextDay);
    const starInfo = STAR_NAMES[starNum];
    const { mainColor, supportColor, relCn } = getDailyLuckyColors(dayMasterInfo.element, starInfo.element, strength);
    
    forecast.push({
      date: nextDay, dateLabel: nextDay.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }),
      starNumber: starNum, starName: starInfo.name, trendIcon: 'flat',
      suggestion: relCn, mainColor, supportColor
    });
  }
  return forecast;
};