import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Gender = 'female' | 'male';

export interface UserProfile {
  name: string;
  birthYear: number;
  birthMonth: number;
  birthDay: number;
  gender: Gender;
  isOnboarded: boolean;
  _hasHydrated: boolean;
}

interface UserStore extends UserProfile {
  setProfile: (profile: Partial<Omit<UserStore, 'setProfile' | 'getAge' | 'reset' | 'setHasHydrated'>>) => void;
  setHasHydrated: (v: boolean) => void;
  getAge: () => number;
  reset: () => void;
}

const DEFAULT: Omit<UserProfile, '_hasHydrated'> = {
  name: '',
  birthYear: 1995,
  birthMonth: 6,
  birthDay: 15,
  gender: 'female',
  isOnboarded: false,
};

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      ...DEFAULT,
      _hasHydrated: false,
      setProfile: (profile) => set((s) => ({ ...s, ...profile })),
      setHasHydrated: (v) => set({ _hasHydrated: v }),
      getAge: () => {
        const { birthYear, birthMonth, birthDay } = get();
        const today = new Date();
        let age = today.getFullYear() - birthYear;
        const m = today.getMonth() + 1 - birthMonth;
        if (m < 0 || (m === 0 && today.getDate() < birthDay)) age--;
        return Math.max(10, age);
      },
      reset: () => set({ ...DEFAULT, _hasHydrated: true }),
    }),
    {
      name: 'styleai-user-v1',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => { state?.setHasHydrated(true); },
    }
  )
);
