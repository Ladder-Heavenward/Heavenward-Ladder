/* 43·math2 How Do Averages Describe the Primes? (mathematics, rung 43). Techniques: usual-tally, small-split, square-sum, fair-run,
   circle-count.
   Nothing with a unit, so number links only, on the page's counts: the prime tally ω(n) (360 360 has six); the average tally of a ticket
   drawn from 1 to x, the sum of ⌊x/p⌋ over x; numbers small-split to a bound; the nonzero squares on the clock of an odd prime, each hit
   by two hours; the least non-square of a run (5 on the clock of 10 007); the ways dice make a total, read from the storing function
   (three dice total ten in 27 ways).
   No link: the spread bound and ρ(u) give logs and areas, not exact numbers; the size of the square sum is √p, a root; the fair-run
   bound √p ln p is not exact either. */
//@nl
const W_r43math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||q.p<0||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PR_r43math2=n=>{ if(n<2) return false; for(let d=2;d*d<=n;d++) if(n%d===0) return false; return true; };
const FC_r43math2=n=>{ const f=[]; for(let d=2;d*d<=n;d++){ let e=0; while(n%d===0){ n/=d; e++; } if(e) f.push([d,e]); } if(n>1) f.push([n,1]); return f; };
const FS_r43math2=n=>FC_r43math2(n).map(([p,e])=>e>1?p+'^'+e:String(p)).join(' · ');
const SQ_r43math2=p=>{ const s=new Set(); for(let a=1;a<p;a++) s.add(a*a%p); return s; };
const DICE_r43math2=(k,n)=>{ let c=[1]; for(let i=0;i<k;i++){ const d=Array(c.length+6).fill(0); c.forEach((v,j)=>{ for(let f=1;f<=6;f++) d[j+f]+=v; }); c=d; } return c[n]||0; };
/* usual-tally: the number of different primes dividing n */
nl('43·math2.tally',{cite:'the usual-tally technique',mk:()=>({}),
  say:(p,x,nm)=>'the prime tally of a whole number counts the different primes that divide it, each once however often it divides; give the prime tally of '+nm,
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=999?FC_r43math2(n).length:null; },
  w:x=>{ const n=wh(x), f=FC_r43math2(n), r=f.length; let d=1; f.forEach(([p,e])=>{ d*=e+1; }); let pi=0; for(let k=2;k<=n;k++) if(PR_r43math2(k)) pi++;
    return W_r43math2(Q(r),[['each prime is counted as often as it divides',f.reduce((s,[p,e])=>s+e,0)],['every divisor is counted, 1 and the number too',d],['1 is counted as a prime as well',r+1],['the primes up to the number are counted',pi]]); },
  ln:(x,p,r)=>qs(x)+' = '+FS_r43math2(wh(x))+': '+r+' different prime'+(r==='1'?'':'s')});
/* usual-tally: the average tally of a ticket from 1 to x, the sum of ⌊x/p⌋ over x */
nl('43·math2.avg',{cite:'the usual-tally technique',mk:()=>({}),
  say:(p,x,nm)=>'tickets are numbered from 1 up to '+nm+', and a prime p divides the number on ⌊x/p⌋ of the x tickets; averages add, one mark for each prime: give the average prime tally of a ticket drawn at random',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>60) return null; let s=0; for(let p=2;p<=n;p++) if(PR_r43math2(p)) s+=Math.floor(n/p); const r=Q(s,n); return r.q<=12?r:null; },
  w:x=>{ const n=wh(x); let s=0, pi=0, c=0; for(let p=2;p<=n;p++) if(PR_r43math2(p)){ s+=Math.floor(n/p); pi++; c+=Math.ceil(n/p); }
    return W_r43math2(Q(s,n),[['the marks are added but not divided by the number of tickets',s],['every prime up to the top ticket is counted for every ticket',pi],['the floors are rounded up instead of down',Q(c,n)],['the primes are counted and divided by the tickets, one mark a prime',Q(pi,n)]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let q=2;q<=n;q++) if(PR_r43math2(q)) t.push(Math.floor(n/q)); return '('+t.join(' + ')+') ÷ '+n+' = '+r; }});
/* small-split: the numbers from 1 to n whose primes are all at most y, 1 included */
nl('43·math2.smooth',{cite:'the small-split technique',mk:()=>({y:pick([3,5,7])}),
  say:(p,x,nm)=>'a number is small-split to '+p.y+' when every prime that divides it is at most '+p.y+', and 1 counts as small-split; give how many of the numbers from 1 to '+nm+' are small-split to '+p.y,
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.y||n>300) return null; let c=0; for(let k=1;k<=n;k++) if(FC_r43math2(k).every(([q])=>q<=p.y)) c++; return c; },
  w:(x,p)=>{ const n=wh(x); let c=0, sh=0, big=0; for(let k=1;k<=n;k++){ const f=FC_r43math2(k); if(f.every(([q])=>q<=p.y)) c++; if(f.some(([q])=>q<=p.y)) sh++; if(PR_r43math2(k)&&k>p.y) big++; }
    return W_r43math2(Q(c),[['1 is left out',c-1],['the numbers with at least one small prime are counted instead',sh],['only the primes above '+p.y+' are struck out, not their multiples',n-big]]); },
  ln:(x,p,r)=>'numbers up to '+qs(x)+' built only from primes up to '+p.y+', with 1: '+r});
/* square-sum: on the clock of an odd prime p, each nonzero square is hit by two hours, so (p − 1)/2 of them */
nl('43·math2.squares',{cite:'the square-sum technique',mk:()=>({}),
  say:(p,x,nm)=>'on the clock of the odd prime '+nm+', each unit square is hit by two hours, a and its negative, and 0 by one; give how many of the nonzero hours are squares',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999&&PR_r43math2(n)?(n-1)/2:null; },
  w:x=>{ const n=wh(x); return W_r43math2(Q((n-1)/2),[['each hour is taken to hit its own square',n-1],['0 is counted with the squares',(n+1)/2],['every nonzero hour is taken to be a square',n-1],['every hour, 0 too, is taken as a square',n]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ 2 = '+r});
/* fair-run: the least non-square on the clock of an odd prime */
nl('43·math2.leastnon',{cite:'the fair-run technique',mk:()=>({}),
  say:(p,x,nm)=>'run along the hours 1, 2, 3, … of the clock of the odd prime '+nm+', testing each for a square; give the least hour that is not a square',
  f:x=>{ const n=wh(x); if(n===null||n<7||n>999||!PR_r43math2(n)) return null; const s=SQ_r43math2(n); for(let a=2;a<n;a++) if(!s.has(a)) return a; return null; },
  w:x=>{ const n=wh(x), s=SQ_r43math2(n); let r=0; for(let a=2;a<n&&!r;a++) if(!s.has(a)) r=a; let sq=0; for(let a=2;a<n&&!sq;a++) if(s.has(a)) sq=a;
    return W_r43math2(Q(r),[['2 is taken to be a non-square on every clock',2],['the least square above 1 is given',sq||null],['the last hour, −1, is taken as the least non-square',n-1],['3 is taken as the least non-square, as on the clock of 7',3]]); },
  ln:(x,p,r)=>'squares on the clock of '+qs(x)+' begin '+[...SQ_r43math2(wh(x))].sort((a,b)=>a-b).slice(0,5).join(', ')+'; the first hour missed is '+r});
/* circle-count: the ways k dice total n, the coefficient in the k-th power of the storing function */
nl('43·math2.dice',{cite:'the circle-count technique',mk:()=>({k:pick([2,3,3])}),
  say:(p,x,nm)=>'the storing function of one die is z + z² + ⋯ + z⁶, and the ways '+p.k+' dice make a total are the coefficient of z to that power in its '+(p.k===2?'square':'cube')+'; give the ways '+p.k+' dice total '+nm,
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.k&&n<6*p.k?DICE_r43math2(p.k,n):null; },
  w:(x,p)=>{ const n=wh(x), r=DICE_r43math2(p.k,n); let m=0; for(let a=1;a<=6;a++) for(let b=a;b<=6;b++) if(p.k===2){ if(a+b===n) m++; } else for(let c=b;c<=6;c++) if(a+b+c===n) m++;
    return W_r43math2(Q(r),[['the order of the dice is ignored',m],['the coefficient of the next power down is read',DICE_r43math2(p.k,n-1)],['one die fewer is counted',DICE_r43math2(p.k-1,n)],['the coefficient of the next power up is read',DICE_r43math2(p.k,n+1)]]); },
  ln:(x,p,r)=>'coefficient of z^'+qs(x)+' in (z + ⋯ + z⁶)'+(p.k===2?'²':'³')+' = '+r});
sd('43·math2.counts','43·math2','whole numbers and odd primes',()=>pick([pick([6,10,12,30,60,210,360]),pick([5,7,11,13,17,19,23,29,31,37,41,43,71,73]),pick([7,11,13,17,19,23,29,31]),pick([4,6,8,9,10,12]),pick([20,30,50,100])]));
