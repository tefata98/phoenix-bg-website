import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SiteData } from '@/types';
import { DEFAULTS } from './data';

function setPath<T extends Record<string, unknown>>(obj: T, path: string, value: unknown): T {
  const keys = path.split('.');
  const next = { ...obj };
  let current: Record<string, unknown> = next;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    current[key] = { ...(current[key] as Record<string, unknown>) };
    current = current[key] as Record<string, unknown>;
  }

  current[keys[keys.length - 1]] = value;
  return next as T;
}

interface StoreState extends SiteData {
  update: <K extends keyof SiteData>(key: K, value: SiteData[K]) => void;
  updatePath: (path: string, value: unknown) => void;
  reset: () => void;
}

export const usePhoenixStore = create<StoreState>()(
  persist(
    (set) => ({
      ...DEFAULTS,
      update: (key, value) => set((state) => ({ ...state, [key]: value })),
      updatePath: (path, value) =>
        set(
          (state) => setPath(state as unknown as Record<string, unknown>, path, value) as StoreState
        ),
      reset: () =>
        set(() => ({ ...DEFAULTS, update: undefined!, updatePath: undefined!, reset: undefined! })),
    }),
    {
      name: 'phoenix:site',
      partialize: (state) => {
        const rest = { ...state };
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { update: _u, updatePath: _up, reset: _r, ...persisted } = rest;
        return persisted as unknown as StoreState;
      },
    }
  )
);
