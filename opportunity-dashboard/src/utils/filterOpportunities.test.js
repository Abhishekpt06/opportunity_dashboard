import { describe, it, expect } from 'vitest';
import { filterOpportunities } from './filterOpportunities.js';
import { OPPORTUNITIES as D } from '../data.js';
describe('filterOpportunities', () => {
  it('returns all for blank query and All', () => expect(filterOpportunities(D, '   ', 'All')).toHaveLength(6));
  it('is case-insensitive', () => expect(filterOpportunities(D, 'LIBRARY', 'All').map((o) => o.id)).toEqual([2]));
  it('combines with AND', () => expect(filterOpportunities(D, 'audit', 'Design')).toHaveLength(0));
  it('filters by category', () => expect(filterOpportunities(D, '', 'Tech').map((o) => o.id)).toEqual([3, 5]));
  it('returns empty for no match', () => expect(filterOpportunities(D, 'xyz', 'All')).toEqual([]));
});
