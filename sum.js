#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const nums = input.split('\n').map(l => parseFloat(l)).filter(n => !isNaN(n));
console.log(nums.reduce((a,b) => a+b, 0));
