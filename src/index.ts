import { merge } from './merge';

const c1 = [9,7,5,3,1]; 
const c2 = [0,2,4,6,8]; 
const c3 = [1,3,5,7];   

const result = merge(c1,c2,c3);
console.log("Merged ascending:", result);
