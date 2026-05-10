import { describe, it, expect, beforeEach } from 'vitest';
import {
  sha256,
  verifyAdminPassword,
  setAdminSession,
  clearAdminSession,
  isAdminSession,
} from '@/lib/auth';

describe('auth', () => {
  beforeEach(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.clear();
    }
  });

  it('sha256 hashes consistently', async () => {
    const hash1 = await sha256('password');
    const hash2 = await sha256('password');
    expect(hash1).toBe(hash2);
    expect(hash1).toHaveLength(64);
  });

  it('verifyAdminPassword returns true for correct password', async () => {
    const result = await verifyAdminPassword('password');
    expect(result).toBe(true);
  });

  it('verifyAdminPassword returns false for wrong password', async () => {
    const result = await verifyAdminPassword('wrong');
    expect(result).toBe(false);
  });

  it('session management works', () => {
    expect(isAdminSession()).toBe(false);
    setAdminSession();
    expect(isAdminSession()).toBe(true);
    clearAdminSession();
    expect(isAdminSession()).toBe(false);
  });
});
