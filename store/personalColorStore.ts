import { create } from 'zustand';
import { PersonalColorSeason, SkinType, PersonalColorResult, SEASON_INFO, SKINCARE_PRODUCTS, MAKEUP_PRODUCTS, MALE_SKINCARE_PRODUCTS, MALE_MAKEUP_PRODUCTS } from '../constants/data';
import { useUserStore } from './userStore';
import { analyzePersonalColor } from '../services/openai';

interface PersonalColorStore {
  result: PersonalColorResult | null;
  isAnalyzing: boolean;
  analyzeImage: (imageUri: string) => Promise<void>;
  clearResult: () => void;
}

const SEASONS: PersonalColorSeason[] = ['springWarm', 'summerCool', 'autumnWarm', 'winterCool'];
const SKIN_TYPES: SkinType[] = ['oily', 'dry', 'combination', 'normal', 'sensitive'];

const SEASON_ADJ: Record<PersonalColorSeason, number> = {
  springWarm: -2, summerCool: -1, autumnWarm: 1, winterCool: 0,
};
const SKIN_ADJ: Record<SkinType, number> = {
  normal: -2, sensitive: 0, combination: 0, oily: 1, dry: 3,
};

function hashStr(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h;
}

function calcPercentile(actualAge: number, skinAge: number): number {
  const diff = actualAge - skinAge;
  if (diff >= 6) return 3;
  if (diff >= 4) return 8;
  if (diff >= 2) return 18;
  if (diff >= 0) return 35;
  if (diff >= -2) return 58;
  if (diff >= -4) return 75;
  return 88;
}

export const usePersonalColorStore = create<PersonalColorStore>((set) => ({
  result: null,
  isAnalyzing: false,

  analyzeImage: async (imageUri: string) => {
    set({ isAnalyzing: true });

    const userStore = useUserStore.getState();
    const actualAge = userStore.getAge();
    const gender = userStore.gender;

    let season: PersonalColorSeason;
    let skinType: SkinType;

    try {
      // 실제 AI 분석 시도
      const aiResult = await analyzePersonalColor(imageUri);
      season = aiResult.season;
      skinType = aiResult.skinType;
    } catch {
      // API 키 없거나 실패 시 해시 기반 폴백
      await new Promise((r) => setTimeout(r, 3500));
      const seed = hashStr(imageUri.slice(-20) + String(userStore.birthYear) + userStore.birthMonth);
      season = SEASONS[seed % SEASONS.length];
      skinType = SKIN_TYPES[(seed * 7 + 3) % SKIN_TYPES.length];
    }

    const info = SEASON_INFO[season];
    const seed = hashStr(imageUri.slice(-20) + String(userStore.birthYear) + userStore.birthMonth);
    const hashOffset = (seed % 5) - 2;
    const skinAge = Math.max(15, actualAge + SEASON_ADJ[season] + SKIN_ADJ[skinType] + hashOffset);
    const percentile = calcPercentile(actualAge, skinAge);

    const skincareProducts = gender === 'male'
      ? (MALE_SKINCARE_PRODUCTS[skinType] ?? MALE_SKINCARE_PRODUCTS.combination)
      : (SKINCARE_PRODUCTS[skinType] ?? SKINCARE_PRODUCTS.combination);
    const makeupProducts = gender === 'male'
      ? MALE_MAKEUP_PRODUCTS[season]
      : MAKEUP_PRODUCTS[season];

    set({
      result: {
        season, skinType, palette: info.palette, avoidColors: info.avoidColors,
        description: info.description, skinTone: info.skinTone, keywords: info.keywords,
        skincareProducts, makeupProducts, skinAge, actualAge, percentile,
      },
      isAnalyzing: false,
    });
  },

  clearResult: () => set({ result: null }),
}));
