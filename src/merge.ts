export function merge(c1: number[], c2: number[], c3: number[]): number[] {
  function merge2(a: number[], b: number[]): number[] {
    let i=0, j=0; const res:number[]=[];
    while (i<a.length && j<b.length){
      if (a[i] <= b[j]) res.push(a[i++]); else res.push(b[j++]);
    }
    while (i<a.length) res.push(a[i++]);
    while (j<b.length) res.push(b[j++]);
    return res;
  }
  const a1 = [...c1].reverse();
  return merge2(merge2(a1,c2),c3);
}
