/* 40·inde How Is the Route a Part Takes Through the Shop Written Down? (process planning). Techniques: route-sheet, order, family-route,
   rule-built route, standard-part, fewer-parts. Numbers only from the page: operations numbered in tens (10 to 60), a deburr between 30
   and 40 taking 35; set-ups of 10 (saw), 30 (lathe), 20 (mill), 25 (grinder) and 0 (inspection) minutes, 180 a furnace load; times for
   each part 0.8, 6, 3, 4 and 1.5 minutes, 15.3 in all; set-ups 85 + 180 = 265 minutes shared by a batch (50: 20.6, 10: 41.8 a shaft);
   the ratio list 1, 1.25, 1.6, 2, 2.5, 3.15, 4, 5, 6.3, 8, 10; the fitting score 3 seconds times the fewest parts over the time
   (3 × 2 / 60 = 0.10, then / 12 = 0.50); 3 motors, 4 frames, 2 controls: 24 machines from 9 modules.
   No link: family-route and rule-built route strike out or join operations by rules of order, not by amounts. */
//@nl
const W_r40inde=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* route-sheet: a route of n operations numbered 10, 20, …; one added between the last two takes 10(n − 1) + 5, no line renumbered */
nl('40·inde.slot',{cite:'the route-sheet technique',mk:()=>({}),
  say:(p,x,nm)=>'a route sheet lists '+nm+' operations numbered in tens from 10, and an operation is added between the last two; give the number it takes, so that no other line is renumbered',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=99?Q(10*(n-1)+5):null; },
  w:x=>{ const n=wh(x); return n?W_r40inde(Q(10*(n-1)+5),[['the new operation takes the last one’s number and the last is renumbered',10*n],['the new operation is put after the last',10*n+5],['the new operation is numbered one on from the one before',10*(n-1)+1]]):[]; },
  ln:(x,p,r)=>'the last two are '+(10*(wh(x)-1))+' and '+(10*wh(x))+': halfway, '+r});
/* standard-part: the next size up on the ratio list, ten steps a power of ten */
const R10_r40inde=[[10,1],[25,2],[16,1],[20,1],[25,1],[63,2],[40,1],[50,1],[63,1],[80,1],[100,1]];
nl('40·inde.ratio',{cite:'the standard-part technique',mk:()=>({}),
  say:(p,x,nm)=>'a standard list of screw lengths goes up by equal ratios, ten steps a power of ten: 10, 12.5, 16, 20, 25, 31.5, 40, 50, 63, 80, 100 mm; a design calls for a screw of '+nm+' mm, and the longer standard length nearest to it still does the job: give that length',
  f:x=>{ if(!x||!(x.p>0)||x.p/x.q<10||x.p/x.q>=100) return null; const i=R10_r40inde.findIndex(([a,b])=>a/b>x.p/x.q); return Q(R10_r40inde[i][0],R10_r40inde[i][1]); },
  w:x=>{ if(!x||!(x.p>0)) return []; const v=x.p/x.q, i=R10_r40inde.findIndex(([a,b])=>a/b>v); if(i<1) return []; const r=Q(R10_r40inde[i][0],R10_r40inde[i][1]), lo=R10_r40inde.filter(([a,b])=>a/b<=v).pop();
    return W_r40inde(r,[['the length is sent to the standard length below it, too short to grip',Q(lo[0],lo[1])],['the list is taken in equal steps of 10 mm',Q(Math.ceil((v+1e-9)/10)*10)],['a whole power of ten is taken as one step',Q(100)],['the next standard length after that is taken',i<10?Q(R10_r40inde[i+1][0],R10_r40inde[i+1][1]):null]]); },
  ln:(x,p,r)=>'on the ratio list, the first length above '+qs(x)+' is '+r});
/* fewer-parts: the fitting score, 3 seconds times the fewest parts over the time to assemble */
nl('40·inde.score',{cite:'the fewer-parts technique',mk:()=>({t:pick([12,18,24,30,36])}),
  say:(p,x,nm)=>'a design takes '+p.t+' seconds to assemble, and the three questions allow as few as '+nm+' parts; give its fitting score, 3 seconds times the fewest parts over the time',
  f:(x,p)=>{ const m=wh(x); return m&&m>=1&&3*m<=p.t?Q(3*m,p.t):null; },
  w:(x,p)=>{ const m=wh(x); return m?W_r40inde(Q(3*m,p.t),[['the score is turned over',Q(p.t,3*m)],['the 3 seconds a part are left out',Q(m,p.t)],['the fewest parts are left out',Q(3,p.t)],['one part more than the questions allow is counted',Q(3*m+3,p.t)]]):[]; },
  ln:(x,p,r)=>'3 × '+qs(x)+' ÷ '+p.t+' = '+r});
/* fewer-parts: modules with common joints give a product of variants from a sum of designs */
nl('40·inde.range',{cite:'the fewer-parts technique',mk:()=>({b:pick([2,3,4]),c:pick([2,3])}),
  say:(p,x,nm)=>'a range of machines is built from modules with matching joints: '+nm+' motor sizes, '+p.b+' frames and '+p.c+' controls; give how many different machines they make',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a*p.b*p.c<=999?Q(a*p.b*p.c):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r40inde(Q(a*p.b*p.c),[['the module designs are counted, not the machines',a+p.b+p.c],['the controls are left out',a*p.b],['the motors and frames are added before multiplying',(a+p.b)*p.c]]):[]; },
  ln:(x,p,r)=>qs(x)+' × '+p.b+' × '+p.c+' = '+r});
sd('40·inde.counts','40·inde','op numbers, sizes and seconds',()=>pick([pick([10,20,30,40,50,60]),pick([Q(25,2),16,20,25,40,50]),pick([12,24,30,60]),pick([2,3,5])]));
//@st
const OK_r40inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r40inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r40inde(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* order: minutes for each part to a batch's minutes at one work centre, its set-up once plus N parts */
const WC_r40inde=[['the saw',10],['the lathe',30],['the mill',20],['the grinder',25]];
T('40·inde.batch','40·inde','minutes','minutes','the order technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>60) return null; const m=pk(WC_r40inde.flatMap(([w,s])=>[5,10,20,50].map(N=>[w,s,N])).filter(([w,s,N])=>{ const r=qa(Q(s),qm(q.v,Q(N))); return OK_r40inde(r)&&V_r40inde(r,[[qm(q.v,Q(N)),''],[qm(qa(Q(s),q.v),Q(N)),''],[qa(Q(s),q.v),''],[qa(Q(s),qm(q.v,Q(N-1))),'']]).length===3; })); return m?{w:m[0],s:m[1],N:m[2]}:null; },
  p=>'that is the time for each part at '+p.w+', whose set-up takes '+p.s+' minutes once a batch, and a batch of '+p.N+' parts goes through it: find the batch’s minutes there',
  (p,x)=>qa(Q(p.s),qm(x,Q(p.N))),
  (p,x)=>V_r40inde(qa(Q(p.s),qm(x,Q(p.N))),[[qm(x,Q(p.N)),'the set-up is left out'],[qm(qa(Q(p.s),x),Q(p.N)),'the set-up is counted for every part'],[qa(Q(p.s),x),'the time for each part is counted once'],[qa(Q(p.s),qm(x,Q(p.N-1))),'the first part is taken to be made in the set-up']]),{par:1});
/* order: the set-up minutes of a route, shared by a batch of N, plus the 15.3 minutes each shaft takes, to minutes a shaft */
T('40·inde.share','40·inde','minutes','minutes','the order technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.p/q.v.q>2000) return null; const N=pk([5,10,20,25,50,100].filter(N=>{ const r=qa(qd(q.v,Q(N)),Q(153,10)); return OK_r40inde(r)&&V_r40inde(r,[[qa(q.v,Q(153,10)),''],[qd(q.v,Q(N)),''],[qd(qa(q.v,Q(153,10)),Q(N)),''],[qa(qm(q.v,Q(N)),Q(153,10)),''],[qa(qd(q.v,Q(N)),Q(153*N,10)),'']]).length===3; })); return N?{N}:null; },
  p=>'that is the set-up time of a shaft’s whole route, spent once a batch, and the route’s time for each shaft is 15.3 minutes; a batch of '+p.N+' shafts shares the set-ups: find the minutes a shaft',
  (p,x)=>qa(qd(x,Q(p.N)),Q(153,10)),
  (p,x)=>V_r40inde(qa(qd(x,Q(p.N)),Q(153,10)),[[qa(x,Q(153,10)),'the set-ups are not shared by the batch'],[qd(x,Q(p.N)),'the time for each shaft is left out'],[qd(qa(x,Q(153,10)),Q(p.N)),'the time for each shaft is shared by the batch too'],[qa(qm(x,Q(p.N)),Q(153,10)),'the set-ups are counted for every shaft'],[qa(qd(x,Q(p.N)),Q(153*p.N,10)),'the time for each shaft is counted for the whole batch']]),{par:1});
//@src
S('40·inde.s_each','40·inde','minutes','the time for each part at one machine',()=>{ const m=pk([[Q(4,5),'0.8'],[Q(3,2),'1.5'],[Q(3),'3'],[Q(4),'4'],[Q(6),'6']]), w=pk(WHO); return {v:m[0],story:w+' reads a route sheet at '+AT()+': one operation takes '+m[1]+' minutes for each part.'}; });
S('40·inde.s_setup','40·inde','minutes','the set-ups of a route',()=>{ const n=pk([150,200,265,300,400,500]), w=pk(WHO); return {v:Q(n),story:w+' adds up the set-ups on a route sheet at '+AT()+', furnace load included: '+n+' minutes.'}; });
