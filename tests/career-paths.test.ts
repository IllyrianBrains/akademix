import { describe, expect, it } from 'vitest';
import { careerCountries } from '../src/data/career-paths';

describe.each(careerCountries.map((country) => [country.name, country] as const))('career data: %s', (_, { stages }) => {
  it('has complete, sourced stages', () => {
    for (const { branches, url, note } of stages) {
      const total = branches.reduce((sum, { share }) => sum + share, 0);
      expect(Math.abs(total - 100)).toBeLessThan(0.15);
      expect(branches.every(({ share }) => share > 0)).toBe(true);
      expect(url).toMatch(/^https:\/\//);
      expect(note).not.toBe('');
    }
  });

  it('links each stage to the branch it is based on', () => {
    stages.forEach(({ branches }, index) => {
      const continuing = branches.filter((branch) => branch.continues);
      const next = stages[index + 1];
      expect(continuing.map(({ label }) => label)).toEqual(next ? [next.start] : []);
    });
  });
});
