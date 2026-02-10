import { create } from "zustand";

const DEFAULT_LEVEL = 24;
const DEFAULT_MAX_HP = 140;
const DEFAULT_MAX_AP = 90;

interface StatState {
  level: number;
  maxHp: number;
  currentHp: number;
  maxAp: number;
  currentAp: number;
  /** 用电池百分比更新 HP（STAT 页从 sysinfo 拉取后调用） */
  setFromBattery: (batteryPercent: number) => void;
}

export const useStatStore = create<StatState>((set) => ({
  level: DEFAULT_LEVEL,
  maxHp: DEFAULT_MAX_HP,
  currentHp: DEFAULT_MAX_HP,
  maxAp: DEFAULT_MAX_AP,
  currentAp: DEFAULT_MAX_AP,
  setFromBattery: (batteryPercent) =>
    set((state) => ({
      currentHp: Math.round((batteryPercent / 100) * state.maxHp),
    })),
}));
