/* 17·cvl5 How Does a Pool Keep Its Level of Cleaner? (civil engineering, rung 17). Techniques: acting-volume, plateau, saw-tooth,
   readable-time, turnover, mean-stay. Numbers only from the page: 100 g raises the level 1.6 mg/L, 1.6 g a cubic metre, so 62.5 m³;
   the gap to the plateau halves each half-life (seven eighths after three); the plateau is the feed over the wipe-out flow; peak over
   trough e^(kτ), 16 for four half-lives, peak (D/V)/(1 − q); readable time half-life × log₂(start over cut-off), 2 days, 0.1 and
   0.5 µg/L; a pump of 15 m³ an hour on 60 m³, a turnover every 4 hours; share removed one less after over before; mean stay against
   volume over flow (32.5 of 45 minutes). Other amounts, rises, flows, half-lives and readings are made-up cases.
   No link: the wipe-out flow and keep-up rate need k = ln 2 over the half-life, and the turnovers delivered need ln of a reading
   ratio, neither exact; the mean of a saw-tooth needs k too; the tracer's areas need a whole table of readings. */
//@nl
const W_r17cvl5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17cvl5=x=>{ const n=wh(x); if(!(n>=2)) return null; let j=0, m=n; while(m%2===0){ m/=2; j++; } return m===1?j:null; };
const HL_r17cvl5=n=>n===1?'one half-life':n+' half-lives';
/* plateau: after n half-lives a steady feed from nothing has closed all but 1/2ⁿ of the gap */
nl('17·cvl5.gap',{cite:'the plateau technique',mk:()=>({n:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a steady feed into a pool that starts with no cleaner has a plateau of '+nm+' mg/L, and the gap to the plateau halves each half-life; give the level after '+HL_r17cvl5(p.n)+', in mg/L',
  f:(x,p)=>qpos(x)?qm(x,qsub(Q(1),Q(1,Math.pow(2,p.n)))):null,
  w:(x,p)=>W_r17cvl5(qm(x,qsub(Q(1),Q(1,Math.pow(2,p.n)))),[['the gap still left is given, not the level',qm(x,Q(1,Math.pow(2,p.n)))],['half the gap is closed once, whatever the time',qm(x,Q(1,2))],['the plateau is taken as reached',x],['the gap is taken to close by equal steps',p.n<4?qm(x,Q(p.n,4)):null]]),
  ln:(x,p,r)=>qs(x)+' × (1 − 1/2^'+p.n+') = '+r});
/* plateau: the plateau is the feed over the wipe-out flow, so it scales with the feed */
nl('17·cvl5.feed',{cite:'the plateau technique',mk:()=>pick([{f:Q(2),s:'doubled'},{f:Q(3),s:'tripled'},{f:Q(1,2),s:'halved'},{f:Q(3,2),s:'raised by half'}]),
  say:(p,x,nm)=>'a steady feed holds a pool at a plateau of '+nm+' mg/L; then the feed is '+p.s+', the sun and dirt the same: give the new plateau, in mg/L',
  f:(x,p)=>qpos(x)?qm(x,p.f):null,
  w:(x,p)=>W_r17cvl5(qm(x,p.f),[['the plateau is taken to stay, only reached sooner',x],['the change is put the wrong way up',qd(x,p.f)],['the change is squared',qm(x,qm(p.f,p.f))]]),
  ln:(x,p,r)=>'C_p = R ÷ kV: '+qs(x)+' × '+qs(p.f)+' = '+r});
/* saw-tooth: peak over trough is e^(kτ) = 2 to the power of the gap in half-lives */
nl('17·cvl5.swing',{cite:'the saw-tooth technique',mk:()=>({h:pick([1,2,3,4,6,8,12])}),
  say:(p,x,nm)=>'a pool’s cleaner halves every '+(p.h===1?'hour':p.h+' hours')+', and equal scoops go in every '+nm+' hours; give the peak over the trough of its saw-tooth',
  f:(x,p)=>{ const n=wh(x); return n&&n%p.h===0&&n/p.h>=1&&n/p.h<=8?Q(Math.pow(2,n/p.h)):null; },
  w:(x,p)=>{ const n=x.p/p.h; return W_r17cvl5(Q(Math.pow(2,n)),[['the gap in half-lives is doubled, not two raised to it',2*n],['the trough over the peak is given',Q(1,Math.pow(2,n))],['the gap in half-lives is taken as the ratio',n],['one half-life too many is counted',Math.pow(2,n+1)]]); },
  ln:(x,p,r)=>'e^(kτ) = 2^('+qs(x)+' ÷ '+p.h+') = '+r});
/* readable-time: the half-lives a level takes to fall from the start to the cut-off, log₂ of their ratio */
nl('17·cvl5.halvings',{cite:'the readable-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a dye’s level falls by halves and starts '+nm+' times the meter’s cut-off; give how many half-lives it stays readable',
  f:x=>{ const j=L2_r17cvl5(x); return j&&j<=12?Q(j):null; },
  w:x=>{ const j=L2_r17cvl5(x); return W_r17cvl5(Q(j),[['the ratio is halved, not its log taken',Q(x.p,2)],['the start is counted as a halving too',j+1],['one halving too few is counted',j-1],['the ratio is taken as the half-lives',x]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* turnover: hours of pumping to turnovers, the volume pumped over the pool's */
nl('17·cvl5.turns',{cite:'the turnover technique',mk:()=>pick([{q:15,v:60},{q:10,v:50},{q:20,v:80},{q:25,v:100},{q:30,v:90},{q:12,v:48}]),
  say:(p,x,nm)=>'a pump sends '+p.q+' m³ an hour of a '+p.v+' m³ pool through a filter for '+nm+' hours; give the turnovers, the volume pumped over the pool’s',
  f:(x,p)=>qpos(x)&&qf_r17cvl5(x)<=48?qm(x,Q(p.q,p.v)):null,
  w:(x,p)=>W_r17cvl5(qm(x,Q(p.q,p.v)),[['the pool’s volume is put over the flow',qm(x,Q(p.v,p.q))],['the hours are taken as the turnovers',x],['the volume pumped is not divided by the pool’s',qm(x,Q(p.q))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.q+' ÷ '+p.v+' = '+r});
const qf_r17cvl5=a=>a.p/a.q;
/* turnover: the share removed, one less after over before */
nl('17·cvl5.removed',{cite:'the turnover technique',mk:()=>({a:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a pool’s cloudiness reads '+nm+' before a filter runs and '+p.a+' after; give the share of the cloudiness removed',
  f:(x,p)=>qpos(x)&&qlt(Q(p.a),x)?qsub(Q(1),qd(Q(p.a),x)):null,
  w:(x,p)=>W_r17cvl5(qsub(Q(1),qd(Q(p.a),x)),[['the share left is given',qd(Q(p.a),x)],['the fall is put over the reading after',qd(qsub(x,Q(p.a)),Q(p.a))],['the fall is not divided at all',qsub(x,Q(p.a))]]),
  ln:(x,p,r)=>'1 − '+p.a+' ÷ '+qs(x)+' = '+r});
/* mean-stay: the share of a tank working, the mean stay over volume over flow */
nl('17·cvl5.working',{cite:'the mean-stay technique',mk:()=>({t:pick([30,40,45,60,90,120])}),
  say:(p,x,nm)=>'a tracer gives a settling tank a mean stay of '+nm+' minutes, and its volume over its flow is '+p.t+' minutes; give the share of the tank that is working',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.t))?qd(x,Q(p.t)):null,
  w:(x,p)=>W_r17cvl5(qd(x,Q(p.t)),[['the ratio is put the wrong way up',qd(Q(p.t),x)],['the share that never takes part is given',qsub(Q(1),qd(x,Q(p.t)))],['the minutes lost are given',qsub(Q(p.t),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' = '+r});
sd('17·cvl5.counts','17·cvl5','levels, gaps, ratios and readings',()=>pick([pick([1,2,3,4,8]),pick([6,12,24]),pick([8,16,64,128,500]),pick([4,8,12,6]),pick([5,6,8,10]),pick([Q(65,2),36,30,27])]));
//@st
const SI_r17cvl5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17cvl5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17cvl5(v);
const V_r17cvl5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17cvl5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* acting-volume: grams added to the cubic metres the pool acts as, the amount over the rise it makes */
T('17·cvl5.acting','17·cvl5','grams','cubic metres','the acting-volume technique',
  q=>{ const r=pk([[Q(8,5),'1.6'],[Q(2),'2'],[Q(1,2),'0.5'],[Q(5,4),'1.25'],[Q(4,5),'0.8'],[Q(5,2),'2.5'],[Q(4),'4']].filter(r=>OK_r17cvl5(qd(q.v,r[0]))&&qf(qd(q.v,r[0]))<=5000)); return r?{r:r[0],s:r[1]}:null; },
  p=>'that is the chlorine added to a well-mixed pool, and the meter reads a rise of '+p.s+' mg/L, which is '+p.s+' grams in each cubic metre; the acting volume is the amount added over the rise: find it in cubic metres',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r17cvl5(qd(x,p.r),[[qm(x,p.r),'the amount is multiplied by the rise'],[qd(x,qm(p.r,Q(1000))),'milligrams a litre are taken as grams a litre'],[qd(p.r,x),'the rise is put over the amount']]));
/* saw-tooth: the rise one scoop makes to the peak level once the saw-tooth settles, (D/V)/(1 − 1/2ⁿ) */
T('17·cvl5.peak','17·cvl5','milligrams a litre','milligrams a litre','the saw-tooth technique',
  q=>{ const n=pk([1,2,3,4].filter(n=>OK_r17cvl5(qd(q.v,qsub_r17cvl5(Q(1),Q(1,Math.pow(2,n)))))&&qf(q.v)<=20)); return n?{n}:null; },
  p=>'that is the rise one scoop of cleaner makes in a pool, and equal scoops go in '+(p.n===1?'every half-life':'every '+p.n+' half-lives')+', the level falling to 1/'+Math.pow(2,p.n)+' between them; old scoops shrink but add up: find the settled peak level in milligrams a litre',
  (p,x)=>qd(x,qsub_r17cvl5(Q(1),Q(1,Math.pow(2,p.n)))),
  (p,x)=>V_r17cvl5(qd(x,qsub_r17cvl5(Q(1),Q(1,Math.pow(2,p.n)))),[[qm(x,Q(Math.pow(2,p.n))),'the rise is divided by the share left, not the share lost'],[qm(x,qa(Q(1),Q(1,Math.pow(2,p.n)))),'only the scoop before is counted'],[qm(x,Q(2)),'the peak is taken as twice the rise, whatever the gap']]));
const qsub_r17cvl5=(a,b)=>qa(a,qn(b));
/* readable-time: days of half-life to days the dye stays above the cut-off, half-life × log₂(start over cut-off) */
T('17·cvl5.readable','17·cvl5','days','days','the readable-time technique',
  (q,c)=>{ if(qf(q.v)>30) return null; const k=pk([[8,'0.5',4],[16,'0.5',5],[32,'0.5',6],[4,'0.5',3],['6.4','0.1',6],['3.2','0.1',5],['12.8','0.1',7],['1.6','0.1',4]].filter(k=>OK_r17cvl5(qm(q.v,Q(k[2]))))); return k?{s:k[0],c:k[1],n:k[2],r:Math.pow(2,k[2])}:null; },
  p=>'that is the half-life of a glowing dye in a pond; it starts at '+p.s+' µg/L and the meter’s cut-off is '+p.c+' µg/L, so it falls to the cut-off after log₂ '+p.r+' half-lives: find how long it stays readable, in days',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17cvl5(qm(x,Q(p.n)),[[qm(x,Q(p.r)),'the ratio is used, not its log'],[qm(x,Q(p.n+1)),'the start is counted as a halving too'],[qd(x,Q(p.n)),'the half-life is divided by the halvings'],[qm(x,Q(p.r,2)),'the ratio is halved, not its log taken']]));
/* turnover: cubic metres of pool to the hours of one turnover, at a pump's flow */
T('17·cvl5.turnover','17·cvl5','cubic metres','hours','the turnover technique',
  q=>{ const f=pk([10,12,15,20,25,30,40,50].filter(f=>OK_r17cvl5(qd(q.v,Q(f)))&&qf(q.v)/f<=48&&qf(q.v)/f>=1)); return f?{f}:null; },
  p=>'that is the water in a well-mixed pool, and its pump sends '+p.f+' cubic metres an hour through the filter; a turnover is the pump moving one pool’s volume: find how long one turnover takes, in hours',
  (p,x)=>qd(x,Q(p.f)),
  (p,x)=>V_r17cvl5(qd(x,Q(p.f)),[[qm(x,Q(p.f)),'the volume is multiplied by the flow'],[qd(Q(p.f),x),'the flow is put over the volume'],[qm(qd(x,Q(p.f)),Q(60)),'the hours are worked out as minutes']]));
//@src
S('17·cvl5.s_scoop','17·cvl5','grams','chlorine for a pool',()=>{ const n=pk([50,80,100,125,150,200,250,400]), w=pk(WHO); return {v:Q(n),story:w+' weighs out chlorine for a pool at '+AT()+': '+n+' grams.'}; });
S('17·cvl5.s_pool','17·cvl5','cubic metres','a pool’s water',()=>{ const n=pk([30,45,48,60,75,90,120]), w=pk(WHO); return {v:Q(n),story:w+' works out the water in a pool at '+AT()+': '+n+' cubic metres.'}; });
S('17·cvl5.s_dye','17·cvl5','days','a dye in a pond',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' pours a glowing dye into a pond at '+AT()+' and finds its level halves every '+(n===1?'day':n+' days')+'.'}; });
