import { describe, expect, it } from 'vitest';
import { breadcrumbs, cleanPath, jsonLdString } from '../src/lib/seo';

describe('cleanPath', () => {
  it.each([
    ['/', '/'],
    ['/index.html', '/'],
    ['/download.html', '/download'],
    ['/download', '/download'],
    ['/guides/', '/guides'],
    ['/guides/index.html', '/guides'],
    ['/guides/some-guide.html', '/guides/some-guide'],
  ])('%s -> %s', (input, expected) => {
    expect(cleanPath(input)).toBe(expected);
  });
});

describe('jsonLdString', () => {
  it('cannot close the script element and still parses back', () => {
    const data = { text: '</script><b>' };
    const out = jsonLdString(data);
    expect(out).not.toContain('<');
    expect(JSON.parse(out)).toEqual(data);
  });
});

describe('breadcrumbs', () => {
  it('numbers items from one and makes URLs absolute', () => {
    const list = breadcrumbs('https://ctrlz.download', [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ]);
    expect(list.itemListElement.map((item) => [item.position, item.item])).toEqual([
      [1, 'https://ctrlz.download/'],
      [2, 'https://ctrlz.download/guides'],
    ]);
  });
});
