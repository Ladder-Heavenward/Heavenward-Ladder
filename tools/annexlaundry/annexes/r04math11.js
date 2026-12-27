/* 4·math11 Which Doors Are Left Open? (number theory, rung 4: whole numbers only). Techniques: divisor-pair, multiple-count,
   crossing-out, prime-rich, place-sieve, prime-maker, factorial-power, divisor-count, run, collector. Numbers only from the page:
   100 doors, the ten squares left open; fizz 33 − 6 = 27, buzz 20 − 6 = 14 up to 100; cross out to 100, stop at 11 since 11 · 11 = 121;
   n · n + n + 41 is 41 · 43 at n = 41; 2 · 3 · 7 + 1 = 43, 1807 = 13 · 139; zeros of 100!: 20 + 4 = 24; 360 has 24 divisors;
   15 has odd divisors 1, 3, 5, 15, so 3 runs. No units on the page: number links only.
   No link: the place-sieve technique crosses out by place in a list as it stands, a process run on a whole list, not a step on one
   number; the collector technique judges orders of takes in a game, not an amount. */
//@nl
const W_r04math11=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<1||v>999||v===r||o.some(z=>z[1].p===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const DV_r04math11=n=>{ const o=[]; for(let d=1;d<=n;d++) if(n%d===0) o.push(d); return o; };
const PR_r04math11=n=>n>1&&DV_r04math11(n).length===2;
const SQ_r04math11=n=>{ let k=0; while((k+1)*(k+1)<=n) k++; return k; };
/* divisor-pair: the doors left open among 1 to n are the squares */
nl('4·math11.doors',{cite:'the divisor-pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a corridor has '+nm+' closed doors, and person d changes every door whose number d divides, for every d up to the last door; give how many doors stand open at the end',
  f:x=>{ const n=wh(x); return n!==null&&n>=10&&n<=999?Q(SQ_r04math11(n)):null; },
  w:x=>{ const n=wh(x), k=SQ_r04math11(n); return W_r04math11(k,[['the closed doors are counted',n-k],['the doors with an odd number are counted',Math.ceil(n/2)],['the doors with a prime number are counted',Array.from({length:n},(_,i)=>i+1).filter(PR_r04math11).length],['a square is counted past the last door',k+1],['door 1 is left out',k-1]]); },
  ln:(x,p,r)=>{ const k=SQ_r04math11(wh(x)); return 'squares 1, 4, … , '+k*k+' up to '+qs(x)+': '+r; }});
/* divisor-count: the divisors of n, from its prime list */
nl('4·math11.divisors',{cite:'the divisor-count technique',mk:()=>({}),
  say:(p,x,nm)=>'read the prime list of '+nm+' and multiply one more than each power: give how many divisors it has',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=999?Q(DV_r04math11(n).length):null; },
  w:x=>{ const n=wh(x); if(n===null) return []; const c=DV_r04math11(n).length; let m=n, pw=[]; for(let q=2;q<=m;q++){ let e=0; while(m%q===0){ m/=q; e++; } if(e) pw.push(e); }
    return W_r04math11(c,[['the powers are multiplied without adding one to each',pw.reduce((a,e)=>a*e,1)],['one more than each power is added, not multiplied',pw.reduce((a,e)=>a+e+1,0)],['the number itself is not counted as a divisor',c-1],['the pairs are counted, not the divisors',Math.ceil(c/2)],['each divisor is counted again as the partner of another',2*c],['every number up to it is taken as a divisor',n]]); },
  ln:(x,p,r)=>{ let m=wh(x), f=[], c=[]; for(let q=2;q<=m;q++){ let e=0; while(m%q===0){ m/=q; e++; } if(e){ f.push(e>1?q+(e===2?'²':e===3?'³':'^'+e):String(q)); c.push('('+e+' + 1)'); } } return qs(x)+' = '+f.join(' · ')+': '+c.join(' · ')+' = '+r; }});
/* multiple-count: fizz only, or buzz only, up to n */
nl('4·math11.fizz',{cite:'the multiple-count technique',mk:()=>pick([{d:3,o:5,w:'fizz'},{d:5,o:3,w:'buzz'}]),
  say:(p,x,nm)=>'counting from 1 to '+nm+', a multiple of 3 is said as fizz, a multiple of 5 as buzz, and a multiple of both as fizz buzz; give how many times plain “'+p.w+'” is said',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=15&&n<=999?Q(Math.floor(n/p.d)-Math.floor(n/15)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04math11(Math.floor(n/p.d)-Math.floor(n/15),[['the multiples of 15, said as fizz buzz, are not taken away',Math.floor(n/p.d)],['the multiples of '+p.o+' are taken away instead of the multiples of 15',Math.floor(n/p.d)-Math.floor(n/p.o)],['only the fizz buzz count is given',Math.floor(n/15)],['the multiples of 15 are added, not taken away',Math.floor(n/p.d)+Math.floor(n/15)],['the other word’s count is given',Math.floor(n/p.o)-Math.floor(n/15)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' gives '+Math.floor(wh(x)/p.d)+', '+qs(x)+' ÷ 15 gives '+Math.floor(wh(x)/15)+': '+Math.floor(wh(x)/p.d)+' − '+Math.floor(wh(x)/15)+' = '+r});
/* crossing-out: the last prime whose multiples must be crossed out, the biggest with p · p not past n */
nl('4·math11.sieve',{cite:'the crossing-out technique',mk:()=>({}),
  say:(p,x,nm)=>'the primes up to '+nm+' are listed by crossing out multiples, stopping once the next prime times itself passes the bound; give the last prime whose multiples are crossed out',
  f:x=>{ const n=wh(x); if(n===null||n<4||n>999) return null; let q=SQ_r04math11(n); while(!PR_r04math11(q)) q--; return Q(q); },
  w:x=>{ const n=wh(x); let q=SQ_r04math11(n); while(!PR_r04math11(q)) q--; let nx=q+1; while(!PR_r04math11(nx)) nx++; let h=Math.floor(n/2); while(h>1&&!PR_r04math11(h)) h--;
    return W_r04math11(q,[['the prime whose square passes the bound is crossed with too',nx],['the crossing goes on to half the bound',h],['the biggest whole number whose square fits is given, prime or not',SQ_r04math11(n)],['only the multiples of 2 are crossed out',2],['the square of the last prime is given, not the prime',q*q],['two primes past the last are crossed with too',(()=>{ let t=nx+1; while(!PR_r04math11(t)) t++; return t; })()]]); },
  ln:(x,p,r)=>{ const n=wh(x); let q=SQ_r04math11(n); while(!PR_r04math11(q)) q--; let nx=q+1; while(!PR_r04math11(nx)) nx++; return r+' · '+r+' = '+q*q+' ≤ '+n+', next prime '+nx+' · '+nx+' = '+nx*nx+' > '+n+': '+r; }});
/* prime-rich: n · n + n + c with c in place of n is c · (c + 2), a multiple of c */
nl('4·math11.rich',{cite:'the prime-rich technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule gives m · m + m + '+nm+' for m = 0, 1, 2 and on; put '+nm+' in place of m and give the value, a multiple of it that is not prime',
  f:x=>{ const c=wh(x); return c!==null&&c>=2&&c<=29?Q(c*(c+2)):null; },
  w:x=>{ const c=wh(x); return W_r04math11(c*(c+2),[['the last added number is left out',c*c+c],['only the first term is kept',c*c],['m is put as 1, not as the last added number',c+2],['the last added number is counted once too often',c*(c+3)]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' + '+qs(x)+' + '+qs(x)+' = '+qs(x)+' · '+(wh(x)+2)+' = '+r});
/* prime-maker: the least prime divisor of a product of different primes, plus 1 */
nl('4·math11.maker',{cite:'the prime-maker technique',mk:()=>({}),
  say:(p,x,nm)=>'the primes found so far multiply to '+nm+'; add 1 and give the least divisor of the answer above 1, the new prime',
  f:x=>{ const n=wh(x); if(n===null||n<5||n>998) return null; for(let q=2;q*q<=n;q++) if(n%(q*q)===0) return null; let m=n+1, q=2; while(m%q) q++; return Q(q); },
  w:x=>{ const n=wh(x); let m=n+1, q=2; while(m%q) q++; let o=2; while(n%o) o++; return W_r04math11(q,[['the product plus 1 is taken to be prime itself',n+1],['the least prime already in the product is given',o],['1 is taken from the product, not added',(()=>{ let t=n-1, s=2; if(t<2) return null; while(t%s) s++; return s; })()],['the product itself is given',n],['2, the first prime, is taken every time',2],['the biggest divisor below the answer is given',(n+1)/q>1&&(n+1)/q<n+1?(n+1)/q:null]]); },
  ln:(x,p,r)=>qs(x)+' + 1 = '+(wh(x)+1)+', least divisor above 1: '+r});
/* factorial-power: zeros at the end of n!, quotients by 5, 25, 125, 625 */
nl('4·math11.zeros',{cite:'the factorial-power technique',mk:()=>({}),
  say:(p,x,nm)=>'the product of 1 to '+nm+' ends in zeros, one for each factor 5 in its prime list; give how many zeros',
  f:x=>{ const n=wh(x); if(n===null||n<10||n>999) return null; let z=0; for(let q=5;q<=n;q*=5) z+=Math.floor(n/q); return Q(z); },
  w:x=>{ const n=wh(x); let z=0; for(let q=5;q<=n;q*=5) z+=Math.floor(n/q); return W_r04math11(z,[['each multiple of 5 is counted once only',Math.floor(n/5)],['the tens are counted, not the 5s',Math.floor(n/10)],['the multiples of 5 and of 10 are added',Math.floor(n/5)+Math.floor(n/10)],['every factor 5 is taken to give two zeros',2*z],['the 2s are counted, not the 5s',(()=>{ let t=0; for(let q=2;q<=n;q*=2) t+=Math.floor(n/q); return t; })()]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let q=5;q<=n;q*=5) t.push(Math.floor(n/q)); return 'quotients of '+n+' by '+[5,25,125,625].slice(0,t.length).join(', ')+': '+t.join(' + ')+' = '+r; }});
/* run: the sums of two or more numbers in a row are as many as the odd divisors above 1 */
nl('4·math11.runs',{cite:'the run technique',mk:()=>({}),
  say:(p,x,nm)=>'give in how many ways '+nm+' is a sum of two or more whole numbers above 0 in a row, one way for each of its odd divisors above 1',
  f:x=>{ const n=wh(x); if(n===null||n<6||n>999||(n&(n-1))===0) return null; return Q(DV_r04math11(n).filter(d=>d%2).length-1); },
  w:x=>{ const n=wh(x), d=DV_r04math11(n), o=d.filter(v=>v%2).length; return W_r04math11(o-1,[['the odd divisor 1 is counted too',o],['every divisor above 1 is counted, odd or even',d.length-1],['the even divisors are counted',d.length-o],['every divisor is counted',d.length],['every divisor is counted twice, as a pair',2*d.length],['one more is counted for the number alone',o],['the number less one is given',n-1]]); },
  ln:(x,p,r)=>'odd divisors of '+qs(x)+': '+DV_r04math11(wh(x)).filter(v=>v%2).join(', ')+'; leave out 1: '+r});
sd('4·math11.counts','4·math11','numbers of doors and bounds',()=>pick([pick([100,60,50,30,120]),pick([12,9,15,360,36,48,24]),pick([7,30,210,6,42,2]),pick([41,5,11,13])]));
