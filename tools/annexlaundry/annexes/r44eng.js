/* 44·eng How Are Errors Corrected Over a Finite Field? (design methods). Techniques: pointing, symbol, gap, crossed-code.
   Numbers only from the page: 16 bits in a 4 by 4 grid with 8 checks; check j sums the places with a 1 in binary place j, so 3 checks
   name 7 places; symbols of 8 bits, members of the field of 256, with 255 places to name; on the clock of 7, place i = S₁ ÷ S₀
   (6 × 3 = 18 ≡ 4); twice the slips plus the gaps at most r.
   No link: the crossed-code technique's count is the gap technique's (an outer code of r checks fills r gaps), already linked; a link
   for it would return its input unchanged. */
//@nl
const W_r44eng=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const I_r44eng=a=>{ for(let b=1;b<7;b++) if((a*b)%7===1) return b; return null; };
/* pointing: a square grid of n rows of n bits has an even-count check on each row and each column */
nl('44·eng.grid',{cite:'the pointing technique',mk:()=>({}),
  say:(p,x,nm)=>'a square grid holds '+nm+' rows of as many bits, with an even-count check on every row and every column, so one slip fails one of each and their crossing names it; give the checks',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&2*n<=999?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r44eng(Q(2*n),[['a check is taken for every bit',n*n<=999?n*n:null],['only the rows are checked',n],['one check is added for the corner',2*n+1]]); },
  ln:(x,p,r)=>qs(x)+' rows + '+qs(x)+' columns = '+r});
/* pointing: c checks, check j summing the places with a 1 in binary place j, name 2ᶜ − 1 places */
nl('44·eng.binary',{cite:'the pointing technique',mk:()=>({}),
  say:(p,x,nm)=>'each of '+nm+' checks sums the places whose number has a 1 in its own binary place, so the failed checks spell a slip’s place in binary; give the most places, numbered from 1, whose single slip they can name',
  f:x=>{ const c=wh(x); return c!==null&&c>=2&&c<=9?Q(Math.pow(2,c)-1):null; },
  w:x=>{ const c=wh(x); return W_r44eng(Q(Math.pow(2,c)-1),[['the all-pass pattern is counted as a place',Math.pow(2,c)],['each check is taken to name one place',c],['the checks are doubled, not two raised to them',2*c],['one check fewer is used',Math.pow(2,c-1)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* symbol: on the clock of 7, the place of one wrong symbol is S₁ ÷ S₀ */
nl('44·eng.place',{cite:'the symbol technique',mk:()=>({s:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a word of six symbols on the clock of 7 has two checks; read back, the plain sum comes out '+p.s+' and the sum weighted by place comes out '+nm+': give the place of the one wrong symbol',
  f:(x,p)=>{ const a=wh(x); if(a===null||a<1||a>6) return null; const i=(a*I_r44eng(p.s))%7; return i>=1&&i<=6?Q(i):null; },
  w:(x,p)=>{ const a=wh(x); return W_r44eng(Q((a*I_r44eng(p.s))%7),[['the ratio is taken upside down',(p.s*I_r44eng(a))%7],['the two sums are multiplied',(a*p.s)%7],['the plain sum is taken from the weighted one',((a-p.s)%7+7)%7],['the division is done as for whole numbers',a%p.s===0?a/p.s:null]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.s+'⁻¹ = '+qs(x)+' × '+I_r44eng(p.s)+' on the clock of 7 = '+r});
/* gap: twice the slips plus the gaps at most r, so r − 2s gaps are left */
nl('44·eng.gaps',{cite:'the gap technique',mk:()=>({s:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a code has '+nm+' checks and must also mend '+p.s+' '+(p.s===1?'slip':'slips')+' at unknown places; give how many gaps at known places it can still fill',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>2*p.s&&r<=999?Q(r-2*p.s):null; },
  w:(x,p)=>{ const r=wh(x); return W_r44eng(Q(r-2*p.s),[['a slip is taken to cost one check, like a gap',r-p.s],['the slips are forgotten',r],['a gap is taken to cost two checks too',Math.floor((r-2*p.s)/2)],['a slip is taken to cost three checks',r-3*p.s]]); },
  ln:(x,p,r)=>qs(x)+' − 2 × '+p.s+' = '+r});
sd('44·eng.counts','44·eng','rows, checks and sums',()=>pick([pick([3,4,5,6,8]),pick([2,3,4,5,6]),pick([4,6,8,10,16])]));
//@st
const D_r44eng=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r44eng=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r44eng(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pointing: n² data bits laid in a square grid to the 2n check bits on its rows and columns */
T('44·eng.checks','44·eng','bits','bits','the pointing technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=Math.round(Math.sqrt(q.v.p)); return n>=3&&n*n===q.v.p&&n<=400?{n}:null; },
  p=>'those data bits are laid in a square grid, with an even-count check bit on every row and every column, so a single slip fails one row and one column: find the check bits',
  (p,x)=>Q(2*p.n),
  (p,x)=>N_r44eng(Q(2*p.n),[[Q(p.n),'only the rows are checked'],[qd(x,Q(2)),'the data is taken to need half as many checks'],[Q(4*p.n),'each check is counted at both ends of its line'],[Q(2*p.n+1),'a corner check is added']]));
const L_r44eng=x=>N_r44eng(qd(x,Q(8)),[[qm(x,Q(8)),'the bits are multiplied by 8, not grouped'],[x,'every bit is taken as one symbol'],[qd(x,Q(256)),'the field’s 256 members are taken as the bits in a symbol'],[qd(x,Q(4)),'a symbol is taken as 4 bits']]);
/* symbol: bits grouped into symbols of 8, each a member of the field of 256, a byte */
T('44·eng.symbols','44·eng','bits','bytes','the symbol technique',
  q=>{ if(q.v.q!==1||q.v.p%8!==0) return null; const r=qd(q.v,Q(8)); return D_r44eng(r)&&L_r44eng(q.v).length===3?{}:null; },
  ()=>'those bits are grouped into symbols of 8, each one member of the field of 256 members, so a scratch inside one symbol is a single wrong symbol: find the symbols, each a byte',
  (p,x)=>qd(x,Q(8)),
  (p,x)=>L_r44eng(x));
//@src
S('44·eng.s_grid','44·eng','bits','data laid in a square grid',()=>{ const n=pk([16,64,100,144,256,400,900]), w=pk(WHO); return {v:Q(n),story:w+' lays a block of stored data in a square grid at '+AT()+': '+n+' bits.'}; });
