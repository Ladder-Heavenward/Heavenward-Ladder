/* 17·crypt3 Can a Login Be Copied and Replayed? (cryptography, rung 17). Techniques: fresh-question, sent-back, stored-value, relay,
   distance-bound, trusted-path, ring-back. Numbers only from the page: questions of 64 bits, 10⁶ ≈ 2²⁰ recordings, a chance of at most
   n/2⁶⁴, so 2⁻⁴⁴; radio covers about 30 centimetres a nanosecond, d ≤ ct/2 (2 m needs at least 13 ns, 1 µs of slack is 150 m); a guessed
   round is wrong at least a quarter of the time. Other sizes are made-up cases.
   No link: sent-back, stored-value, relay, trusted-path and ring-back are about who answers and who started the talk, not amounts; the
   rounds a relay must face, from (3/4)ⁿ ≤ 2⁻ᵏ, need ln(4/3), which is not exact. */
//@nl
const W_r17crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fresh-question: b bits of question and 2ᵐ recordings leave a chance of at most 2 to the minus (b − m) */
nl('17·crypt3.fresh',{cite:'the fresh-question technique',mk:()=>({m:pick([4,8,10,20,30])}),
  say:(p,x,nm)=>'a checker asks a fresh random question of '+nm+' bits each login, and a listener holds 2 to the power '+p.m+' recorded answers; the chance one fits is at most 2 to the minus what: give that power',
  f:(x,p)=>{ const b=wh(x); return b>p.m&&b<=256?Q(b-p.m):null; },
  w:(x,p)=>{ const b=wh(x); return W_r17crypt3(Q(b-p.m),[['the recordings’ power is added, not taken off',b+p.m],['the recordings are ignored',b],['the powers are divided, not taken off',Q(b,p.m)],['the question’s bits are halved first',b%2===0&&b/2>p.m?b/2-p.m:null]]); },
  ln:(x,p,r)=>'2^'+p.m+' ÷ 2^'+qs(x)+' = 2^−('+qs(x)+' − '+p.m+'), so '+r});
/* distance-bound: a guessed round is wrong at least a quarter of the time */
nl('17·crypt3.rounds',{cite:'the distance-bound technique',mk:()=>({}),
  say:(p,x,nm)=>'a relay that must answer before the real key has heard each question guesses '+nm+' one-bit rounds, and a guessed round is wrong at least a quarter of the time; give the fewest rounds it gets wrong on average',
  f:x=>{ const n=wh(x); return n>=4&&n<=999&&n%4===0?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W_r17crypt3(Q(n/4),[['the rounds it gets right are given',3*n/4],['a guess is taken to be wrong half the time',n/2],['a single wrong round is taken as all it needs',1],['each round is taken as wrong',n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 4 = '+r});
sd('17·crypt3.counts','17·crypt3','question bits and rounds',()=>pick([pick([32,40,48,64,128]),pick([8,12,16,20,24,40,48])]));
//@st
const SI_r17crypt3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17crypt3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17crypt3(v);
const V_r17crypt3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17crypt3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* distance-bound: a round trip of t nanoseconds bounds the distance by ct/2, radio covering 0.3 m a nanosecond */
T('17·crypt3.reach','17·crypt3','nanoseconds','metres','the distance-bound technique',
  q=>OK_r17crypt3(qm(q.v,Q(3,20)))?{}:null,
  ()=>'that is the time from a question going out by radio to its answer coming back, and radio covers about 30 centimetres a nanosecond, the speed of light, out and back: find the farthest the answerer can be, in metres',
  (p,x)=>qm(x,Q(3,20)),
  (p,x)=>V_r17crypt3(qm(x,Q(3,20)),[[qm(x,Q(3,10)),'the round trip is not halved'],[qm(x,Q(3,40)),'the time is halved twice'],[qm(x,Q(15)),'30 centimetres a nanosecond is read as 30 metres'],[qm(x,Q(3,5)),'the time is doubled, not halved']]));
//@src
S('17·crypt3.s_time','17·crypt3','nanoseconds','a timed answer',()=>{ const n=pk([20,40,60,100,200,400,1000]), w=pk(WHO); return {v:Q(n),story:w+' times a key’s answer to a car’s radio question at '+AT()+': '+n.toLocaleString('en-US')+' nanoseconds out and back.'}; });
