import { describe, expect, it } from 'vitest';
import { site } from '../src/data/site';

describe('site links', () => {
  it('has a real Ko-fi page, not the placeholder', () => {
    expect(site.kofi).toMatch(/^https:\/\/ko-fi\.com\/[A-Za-z0-9_]+$/);
    expect(site.kofi).not.toContain('REPLACE_ME');
  });
});
