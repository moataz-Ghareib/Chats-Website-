'use client';

import { create } from 'zustand';

interface VideoPlayerState {
  isPlaying: boolean;
  isWide: boolean;
  isFullscreen: boolean;
  playerMounted: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  setPlaying: (v: boolean) => void;
  setWide: (v: boolean) => void;
  toggleWide: () => void;
  setFullscreen: (v: boolean) => void;
  mountPlayer: () => void;
  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  setVolume: (v: number) => void;
}

export const useVideoStore = create<VideoPlayerState>((set) => ({
  isPlaying: false,
  isWide: false,
  isFullscreen: false,
  playerMounted: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  setPlaying: (v) => set({ isPlaying: v }),
  setWide: (v) => set({ isWide: v }),
  toggleWide: () => set((s) => ({ isWide: !s.isWide })),
  setFullscreen: (v) => set({ isFullscreen: v }),
  mountPlayer: () => set({ playerMounted: true, isPlaying: true }),
  setCurrentTime: (t) => set({ currentTime: t }),
  setDuration: (d) => set({ duration: d }),
  setVolume: (v) => set({ volume: v }),
}));
