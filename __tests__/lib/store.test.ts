import { describe, it, expect, beforeEach } from 'vitest';
import { usePhoenixStore } from '@/lib/store';
import { DEFAULTS } from '@/lib/data';

describe('PhoenixStore', () => {
  beforeEach(() => {
    usePhoenixStore.setState({ ...DEFAULTS });
  });

  it('has default values', () => {
    const state = usePhoenixStore.getState();
    expect(state.hero.title).toBe('PHOENIX');
    expect(state.news).toHaveLength(3);
    expect(state.members).toHaveLength(6);
  });

  it('update changes a top-level key', () => {
    usePhoenixStore.getState().update('hero', { ...DEFAULTS.hero, title: 'TEST' });
    expect(usePhoenixStore.getState().hero.title).toBe('TEST');
  });

  it('updatePath changes nested values', () => {
    usePhoenixStore.getState().updatePath('hero.title', 'FIRE');
    expect(usePhoenixStore.getState().hero.title).toBe('FIRE');
  });

  it('reset restores defaults', () => {
    usePhoenixStore.getState().updatePath('hero.title', 'CHANGED');
    usePhoenixStore.getState().reset();
    expect(usePhoenixStore.getState().hero.title).toBe('PHOENIX');
  });
});
