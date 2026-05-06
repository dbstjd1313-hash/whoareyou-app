import { create } from 'zustand';
import { BodyShape, BodyTypeResult, BODY_SHAPE_INFO, FASHION_PRODUCTS, MALE_FASHION_PRODUCTS, MALE_FASHION_STYLES, MALE_AVOID_STYLES } from '../constants/data';
import { useUserStore } from './userStore';
import { analyzeBodyType } from '../services/openai';

interface BodyTypeStore {
  result: BodyTypeResult | null;
  isAnalyzing: boolean;
  analyzeImage: (imageUri: string) => Promise<void>;
  clearResult: () => void;
}

const SHAPES: BodyShape[] = ['hourglass', 'invertedTriangle', 'rectangle', 'apple', 'pear', 'oval'];

const SHAPE_ADJ: Record<BodyShape, number> = {
  hourglass: -4, invertedTriangle: -2, rectangle: -1, pear: 0, apple: 2, oval: 4,
};

function hashStr(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h;
}

function calcPercentile(actualAge: number, bodyAge: number): number {
  const diff = actualAge - bodyAge;
  if (diff >= 6) return 3;
  if (diff >= 4) return 8;
  if (diff >= 2) return 18;
  if (diff >= 0) return 35;
  if (diff >= -2) return 58;
  if (diff >= -4) return 75;
  return 88;
}

export const useBodyTypeStore = create<BodyTypeStore>((set) => ({
  result: null,
  isAnalyzing: false,

  analyzeImage: async (imageUri: string) => {
    set({ isAnalyzing: true });

    const userStore = useUserStore.getState();
    const actualAge = userStore.getAge();
    const gender = userStore.gender;

    let bodyShape: BodyShape;

    try {
      // 실제 AI 분석 시도
      const aiResult = await analyzeBodyType(imageUri);
      bodyShape = aiResult.bodyShape;
    } catch {
      // API 키 없거나 실패 시 해시 기반 폴백
      await new Promise((r) => setTimeout(r, 4000));
      const seed = hashStr(imageUri.slice(-20) + String(userStore.birthYear) + userStore.birthMonth);
      bodyShape = SHAPES[seed % SHAPES.length];
    }

    const info = BODY_SHAPE_INFO[bodyShape];
    const seed = hashStr(imageUri.slice(-20) + String(userStore.birthYear) + userStore.birthMonth);
    const hashOffset = (seed % 5) - 2;
    const bodyAge = Math.max(15, actualAge + SHAPE_ADJ[bodyShape] + hashOffset);
    const percentile = calcPercentile(actualAge, bodyAge);

    const fashionProducts = gender === 'male'
      ? MALE_FASHION_PRODUCTS[bodyShape]
      : FASHION_PRODUCTS[bodyShape];

    const fashionStyles = gender === 'male' ? MALE_FASHION_STYLES[bodyShape] : info.fashionStyles;
    const avoidStyles = gender === 'male' ? MALE_AVOID_STYLES[bodyShape] : info.avoidStyles;

    set({
      result: {
        bodyShape, fashionStyles, avoidStyles,
        description: info.description, tips: info.tips,
        fashionProducts, bodyAge, actualAge, percentile,
      },
      isAnalyzing: false,
    });
  },

  clearResult: () => set({ result: null }),
}));
