/* 30·stat3 When Does One Statistic Tell You Nothing About Another? (statistics, rung 30). Techniques: knob-free, blind-spot,
   free-of-the-full, ratio-split. Numbers only from the page: five weighings of a parcel; two bean seeds, counts 0, 1, 2 with
   chances (1 − p)², 2p(1 − p), p²; four waits between buses at rate λ, E T = 4/λ, E M = (1/λ)(1/4 + 1/3 + 1/2 + 1) = 25/(12λ),
   E[M/T] = 25/48.
   Teaching cases: two, three or four waits, and the average total of the waits in minutes.
   Station: ratio-split (the average total of n waits, in minutes, to the average longest wait, in minutes).
   Number link: ratio-split (a count of waits to the average longest, in average waits).
   No link: knob-free and blind-spot work on chance patterns and scores that are zero for every setting, not on an amount in and
   out; free-of-the-full is a proof that gives independence, used here only through the ratio-split. */
//@nl
const W_r30stat3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const H_r30stat3=n=>{ let s=Q(0); for(let i=1;i<=n;i++) s=qa(s,Q(1,i)); return s; };
/* ratio-split: the longest of n waits averages 1 + 1/2 + … + 1/n average waits */
nl('30·stat3.longest',{cite:'the ratio-split technique',mk:()=>({}),
  say:(p,x,nm)=>'buses come as a rare-arrival stream, and '+nm+' waits between them are timed; the first of them to end does so after one wait’s average over their count, and by forgetting the rest start afresh: give the average longest wait, in average waits',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=4?H_r30stat3(n):null; },
  w:x=>{ const n=wh(x), h=H_r30stat3(n); return W_r30stat3(h,[['the longest is taken as one average wait',1],['the longest is taken as the whole total',n],['the 1 for the last wait left is dropped',qsub(h,Q(1))],['the average share of the total, not the average longest, is given',qd(h,x)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return [1,2,3,4].slice(0,n).map(i=>i===1?'1':'1/'+i).join(' + ')+' = '+r; }});
sd('30·stat3.waits','30·stat3','counts of waits',()=>pick([2,3,4]));
//@st
const OK_r30stat3=v=>{ if(!v||!(v.p>0)||!nice(v)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30stat3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r30stat3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r30stat3=(a,b)=>qa(a,qn(b));
const HS_r30stat3={2:[Q(3,2),'1 + 1/2'],3:[Q(11,6),'1 + 1/2 + 1/3'],4:[Q(25,12),'1 + 1/2 + 1/3 + 1/4']};
/* ratio-split: E M = E[M/T] E T, so the average longest is the average total times (1 + 1/2 + … + 1/n) ÷ n */
T('30·stat3.split','30·stat3','minutes','minutes','the ratio-split technique',
  q=>{ if(q.sub&&q.sub!=='four waits') return null; if(!(qf(q.v)>0&&qf(q.v)<=900)) return null; const n=q.sub?(OK_r30stat3(qm(q.v,qd(HS_r30stat3[4][0],Q(4))))?4:null):pk([2,3,4].filter(n=>OK_r30stat3(qm(q.v,qd(HS_r30stat3[n][0],Q(n)))))); return n?{n}:null; },
  p=>'that is the average total of '+p.n+' waits between buses that come as a rare-arrival stream; the total is a full, blind-spot-free summary of the rate and the longest wait’s share of it is knob-free, so the two are independent; the longest averages '+HS_r30stat3[p.n][1]+' times one wait’s average, and the total '+p.n+' times it: find the average longest wait in minutes',
  (p,x)=>qm(x,qd(HS_r30stat3[p.n][0],Q(p.n))),
  (p,x)=>{ const h=HS_r30stat3[p.n][0]; return V_r30stat3(qm(x,qd(h,Q(p.n))),[[qd(x,Q(p.n)),'the longest is taken as an average wait'],[qm(x,h),'the total is taken as one average wait'],[qd(x,Q(2)),'the longest is taken as half the total'],[qm(x,qd(qsub_r30stat3(h,Q(1)),Q(p.n))),'the 1 for the last wait left is dropped']]); });
//@src
S('30·stat3.s_buses','30·stat3','minutes','four waits between buses',()=>{ const n=pk([24,36,48,60,72,96]), w=pk(WHO); return {v:Q(n),sub:'four waits',story:w+' times four waits between buses at '+AT()+' on many days: on average the four add up to '+n+' minutes.'}; });
