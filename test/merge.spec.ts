import { describe, it, expect } from 'vitest';
import { merge } from '../src/merge';

describe('merge three sorted arrays', ()=>{
  it('basic merge', ()=>{
    const c1 = [5,3,1];
    const c2 = [2,4,6];
    const c3 = [0,7];
    expect(merge(c1,c2,c3)).toEqual([0,1,2,3,4,5,6,7]);
  });

  it('handles duplicates', ()=>{
    const c1 = [5,5,1];
    const c2 = [1,5,9];
    const c3 = [2,2];
    expect(merge(c1,c2,c3)).toEqual([1,1,2,2,5,5,5,9]);
  });

  it('handles empty arrays', ()=>{
    expect(merge([],[],[])).toEqual([]);
    expect(merge([3,2,1],[],[])).toEqual([1,2,3]);
  });

  it('handles negatives', ()=>{
    const c1=[3,1,-1];
    const c2=[-5,0,2];
    const c3=[4];
    expect(merge(c1,c2,c3)).toEqual([-5,-1,0,1,2,3,4]);
  });
});
