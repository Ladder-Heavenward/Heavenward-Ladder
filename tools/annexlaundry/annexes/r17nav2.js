/* 17·nav2 How Does Air Change as You Climb? (navigation, rung 17). Techniques: pressure-height, sea-level, two-column, sorting,
   wind-height, carry-distance. Numbers only from the page: e-fold height H = RT/g, about 8.4 km at 15 °C, so pressure halves every
   H ln 2, about 5.8 km; near sea level about 8 m of climb a hectopascal; above the stirring ceiling H = RT/(Mg), 33 km for nitrogen
   (M 28) at the page's temperature, 58 for oxygen atoms (16), 231 for helium (4), 924 for hydrogen atoms (1): H goes as 1/M; the log
   law u(z)/u(10) = ln(z/z₀)/ln(10/z₀). Still heights that are powers of ten (1 mm, 1 cm, 10 cm, 1 m) and heights of 1 m and 100 m are
   made-up cases, so the logs of the log law come out exact as counts of tenfolds.
   No link: the two-column technique compares e^(−z/H) for two temperatures and the breeze's √(2Δp/ρ), never exact; the overtaking
   heights of the sorting technique are ln r over a difference, not exact; the carry-distance technique's drag speed needs κ and logs
   of the sea's 0.0002 m, not exact. */
//@nl
const W_r17nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pressure-height: equal climbs, equal factors; a fall by 2ᵏ takes k climbs of about 5.8 km */
nl('17·nav2.climb',{cite:'the pressure-height technique',mk:()=>({}),
  say:(p,x,nm)=>'in air at about 15 °C the pressure halves every 5.8 km or so of climb; the pressure at the ground is '+nm+' times the pressure aloft: give the climb between them, in km',
  f:x=>{ const n=wh(x); if(!n||n<4||n>64) return null; const k=Math.round(Math.log2(n)); return Math.pow(2,k)===n?qm(Q(k),Q(29,5)):null; },
  w:x=>{ const k=Math.round(Math.log2(x.p)); return W_r17nav2(qm(Q(k),Q(29,5)),[['the pressure is taken to fall by equal amounts, one halving height for each step of the ratio',qm(Q(x.p-1),Q(29,5))],['the ratio is multiplied by the halving height',qm(x,Q(29,5))],['the e-fold height is used for a halving',qm(Q(k),Q(42,5))],['the ground is counted as a halving too',qm(Q(k+1),Q(29,5))]]); },
  ln:(x,p,r)=>'2ᵏ = '+qs(x)+', so k = '+Math.round(Math.log2(x.p))+' halvings of 5.8 km: '+Math.round(Math.log2(x.p))+' × 5.8 = '+r});
const MC_r17nav2=x=>[['the e-fold height is taken to grow with the mass',qm(Q(33,28),x)],['every gas is given nitrogen’s 33 km, as below the stirring ceiling',Q(33)],['the gas is taken in pairs, its mass doubled',Q(462,x.p)],['nitrogen’s 33 km is divided by the new mass alone',Q(33,x.p)]];
/* sorting: above the stirring ceiling a gas's e-fold height goes as one over its molecular mass */
nl('17·nav2.mass',{cite:'the sorting technique',mk:()=>({}),
  say:(p,x,nm)=>'above the stirring ceiling nitrogen molecules, of mass 28, have an e-fold height of 33 km; a gas whose molecules have mass '+nm+' has its own: give it, in km',
  f:x=>{ const m=wh(x); return m&&m>=1&&m<=60&&m!==28&&sm(Q(924,m))&&W_r17nav2(Q(924,m),MC_r17nav2(x)).length>=3?Q(924,m):null; },
  w:x=>W_r17nav2(Q(924,x.p),MC_r17nav2(x)),
  ln:(x,p,r)=>'H = 33 × 28 ÷ '+qs(x)+' = '+r});
sd('17·nav2.counts','17·nav2','pressure ratios and molecular masses',()=>pick([pick([2,4,8,16,32,64]),pick([1,2,4,7,14,16,28,32,44])]));
//@st
const SI_r17nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17nav2=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17nav2(v);
const V_r17nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17nav2=a=>a.p/a.q;
const T0_r17nav2=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17nav2(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17nav2(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17nav2(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* pressure-height: the pressure below to the pressure n halving heights higher, p ÷ 2ⁿ */
T('17·nav2.halve','17·nav2','kilopascals','kilopascals','the pressure-height technique',
  (q,c)=>{ if(F_r17nav2(q.v)<10||F_r17nav2(q.v)>200) return null; const n=pk([1,2,3].filter(n=>OK_r17nav2(qd(q.v,Q(Math.pow(2,n)))))); return n?{n}:null; },
  p=>'that is the air pressure at some height; in air at about 15 °C, with an e-fold height of 8.4 km, the pressure halves for every 5.8 km or so of climb (8.4 × ln 2): find the pressure '+(p.n*29/5)+' km higher, in kilopascals',
  (p,x)=>qd(x,Q(Math.pow(2,p.n))),
  (p,x)=>V_r17nav2(qd(x,Q(Math.pow(2,p.n))),[[qd(x,Q(2*p.n)),'the halvings are added, not multiplied'],[qd(x,Q(p.n+1)),'the pressure is shared out over the climbs'],[qd(x,Q(Math.pow(2,p.n+1))),'the starting height is counted as a halving too'],[qd(x,Q(p.n*p.n+1)),'the halvings are squared'],[qm(x,Q(Math.pow(2,p.n))),'the pressure is taken to grow with height']]));
/* sea-level: a station's height in metres to the pressure its imagined column adds near sea level, about 1 hPa each 8 m (0.1 kPa) */
T('17·nav2.reduce','17·nav2','metres','kilopascals','the sea-level technique',
  q=>{ const h=F_r17nav2(q.v); return h>=8&&h<=600&&OK_r17nav2(qd(q.v,Q(80)))?{}:null; },
  ()=>'that is the height of a weather station above the sea; near sea level the imagined column of air down to the sea adds about 1 hectopascal, a tenth of a kilopascal, for each 8 m: find the pressure it adds, in kilopascals',
  (p,x)=>qd(x,Q(80)),
  (p,x)=>V_r17nav2(qd(x,Q(80)),[[qd(x,Q(8)),'the hectopascals are read as kilopascals'],[qd(x,Q(800)),'a hectopascal is taken as a hundredth of a kilopascal'],[qm(x,Q(8,10)),'the height is multiplied by the 8 m']]));
/* sorting: nitrogen's e-fold height above the stirring ceiling to another gas's, times 28 over its molecular mass */
T('17·nav2.sort','17·nav2','kilometres','kilometres','the sorting technique',
  (q,c)=>{ const h=F_r17nav2(q.v); if(h<1||h>300) return null; const m=pk([['oxygen atoms',16],['helium',4],['hydrogen atoms',1],['oxygen molecules',32],['argon',40]].filter(m=>OK_r17nav2(qm(q.v,Q(28,m[1]))))); return m?{g:m[0],M:m[1]}:null; },
  p=>'that is the e-fold height of nitrogen molecules, of mass 28, above the stirring ceiling, where each gas settles by its own weight with its own e-fold height RT/(Mg); find the e-fold height of '+p.g+', of mass '+p.M+', at the same temperature, in kilometres',
  (p,x)=>qm(x,Q(28,p.M)),
  (p,x)=>V_r17nav2(qm(x,Q(28,p.M)),[[qm(x,Q(p.M,28)),'a heavier gas is taken to thin out more slowly'],[x,'all gases are given one e-fold height, as below the stirring ceiling'],[qm(x,Q(14,p.M)),'the mass of a nitrogen atom, 14, is used for the molecule'],[qm(x,Q(28,2*p.M)),'the gas is taken in pairs, its mass doubled']]));
/* wind-height: the wind at 10 m to the wind at z, by ln(z/z₀) ÷ ln(10/z₀), still heights and heights powers of ten */
T('17·nav2.wind','17·nav2','metres a second','metres a second','the wind-height technique',
  (q,c)=>{ const u=F_r17nav2(q.v); if(u<1||u>40) return null; const m=pk([[-3,'1 mm',2],[-3,'1 mm',0],[-2,'1 cm',2],[-2,'1 cm',0],[-1,'10 cm',2],[-1,'10 cm',0],[0,'1 m',2]].filter(([a,s,b])=>OK_r17nav2(qm(q.v,Q(b-a,1-a)))));
    return m?{a:m[0],s:m[1],b:m[2],r:Q(m[2]-m[0],1-m[0])}:null; },
  p=>'that is the wind 10 m above a surface whose still height is '+p.s+'; in steadily stirred air the speeds at two heights stand in the ratio of the logs of each height over the still height, and 10 m is a power of ten above it: find the wind '+(p.b===2?'100 m':'1 m')+' up, in metres a second',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r17nav2(qm(x,p.r),[[qm(x,Q(p.b===2?10:1,p.b===2?1:10)),'the wind is taken to grow in step with height'],[qd(x,p.r),'the ratio of the logs is turned upside down'],[qm(x,Q(p.b===2?2:1,1)),'the still height is left out of the logs'],[x,'the wind is taken to be the same at every height']]));
}
//@src
S('17·nav2.s_baro','17·nav2','kilopascals','a barometer at the shore',()=>{ const n=pk([96,98,100,102,104]), w=pk(WHO); return {v:Q(n),story:w+' reads a barometer at the shore near '+AT()+': '+n+' kPa.'}; });
S('17·nav2.s_wind','17·nav2','metres a second','a forecast wind',()=>{ const n=pk([4,6,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' hears the forecast at '+AT()+': a wind of '+n+' m/s at 10 m over open ground.'}; });
