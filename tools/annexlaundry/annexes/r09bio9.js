/* 9·bio9 What Numbers Guide First Aid in the Field? (biology). Techniques: summed-score, airway, counted-breaths, squeeze, still,
   sun-dose. Numbers only from the page: breath bands 12 to 20 (0), 9 to 11 (1), 21 to 24 (2), 8 or fewer and 25 or more (3); a check
   of ten seconds, 12 to 20 breaths a minute giving 2 or 3; 30 presses at 100 to 120 a minute and 2 breaths, a cycle of 26 seconds
   giving about 69 presses a minute; 20 million joules of sunlight a square metre on a clear desert day, 30 in 100 put to vapour, 2.4
   million joules a kilogram, 2.5 kg a square metre; a dose of 6 sun-hours, half the light doubling and a third tripling the time.
   Other days' sunlight in the still link (12, 16, 24 million joules) are cases.
   No link: the squeeze technique compares a squeeze with the blood's top push of about 120 and reads above or below, a judgement
   with nothing to compute. */
//@nl
const W_r09bio9=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* summed-score: breaths a minute to points by the band of the line the reading falls in (a normal reading, 0 points, is left to other links) */
const PB_r09bio9=n=>n<=8||n>=25?3:n<=11?1:n<=20?0:2;
nl('9·bio9.points',{cite:'the summed-score technique',mk:()=>({}),
  say:(p,x,nm)=>'a casualty breathes '+nm+' times a minute; the warning score gives 0 points for 12 to 20, 1 for 9 to 11, 2 for 21 to 24, and 3 for 8 or fewer or 25 or more: give the points',
  f:x=>{ const n=wh(x); if(!n||n<1||n>60) return null; const r=PB_r09bio9(n); return r?Q(r):null; },
  w:x=>{ const r=PB_r09bio9(wh(x)); return (r===1?[['the 9 to 11 band is taken as normal',0],['the bands just below and just above normal are swapped',2],['the worst band is taken for any reading out of normal',3]]
    :r===2?[['the normal band is taken to run up to 24',0],['the bands just below and just above normal are swapped',1],['the worst band is taken for any reading out of normal',3]]
    :[['the band next nearer normal is read',2],['the 1 point of the 9 to 11 band is given to every low reading',1],['the reading is taken as normal',0]]).map(([why,v])=>[why,Q(v)]); },
  ln:(x,p,r)=>qs(x)+' breaths a minute falls in the band scoring '+r});
/* airway: the normal breaths to expect in a check of ten seconds, the rate times 10/60 */
nl('9·bio9.check',{cite:'the airway technique',mk:()=>({}),
  say:(p,x,nm)=>'a person out cold breathes '+nm+' times a minute: give the breaths to expect in a check of ten seconds',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(n,6):null; },
  w:x=>{ const n=wh(x); return W_r09bio9(Q(n,6),[['ten seconds are taken as a tenth of a minute',Q(n,10)],['the rate is multiplied by six, not divided',Q(6*n)],['the rate is taken a second, so ten seconds is left out',Q(n,60)],['ten seconds are taken as a quarter of a minute',Q(n,4)]]); },
  ln:(x,p,r)=>qs(x)+' × 10/60 = '+r});
/* counted-breaths: a cycle of 30 presses and 2 breaths taking c seconds gives 30 × 60 ÷ c presses a minute */
nl('9·bio9.presses',{cite:'the counted-breaths technique',mk:()=>({}),
  say:(p,x,nm)=>'a cycle of 30 chest presses and 2 breaths takes '+nm+' seconds in all: give the presses given in a minute',
  f:x=>{ const c=wh(x); return c&&c>=16&&c<=120?Q(1800,c):null; },
  w:x=>{ const c=wh(x); return W_r09bio9(Q(1800,c),[['the cycles in a minute are given, not the presses',Q(60,c)],['the two breaths are counted as presses',Q(1920,c)],['the minute is divided the wrong way up',Q(c*30,60)],['the press rate is taken with no breaks',Q(110)]]); },
  ln:(x,p,r)=>'30 × 60 ÷ '+qs(x)+' = '+r});
/* sun-dose: hours = a dose of 6 sun-hours over the brightness, a share of full sun */
nl('9·bio9.dose',{cite:'the sun-dose technique',mk:()=>({}),
  say:(p,x,nm)=>'a clear bottle of river water lies in light whose brightness is '+nm+' of full sun’s, and its germ-killing dose is 6 sun-hours: give the hours it needs',
  f:x=>qpos(x)&&qlt(x,Q(1))?qd(Q(6),x):null,
  w:x=>W_r09bio9(qd(Q(6),x),[['the weaker light is taken to need fewer hours, in proportion',qm(Q(6),x)],['the brightness is put over the dose',qd(x,Q(6))],['the cloud is taken to change nothing',Q(6)]]),
  ln:(x,p,r)=>'6 ÷ '+qs(x)+' = '+r});
sd('9·bio9.readings','9·bio9','breath rates, cycle times and shares of sun',()=>pick([pick([6,8,10,12,18,22,24,26,30]),pick([20,24,25,26,28,30]),pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4)])]));
//@st
const V_r09bio9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* still: square metres of tray to kilograms of water a day, sunlight × 0.3 ÷ 2.4 million joules a kilogram */
T('9·bio9.still','9·bio9','square metres','kilograms','the still technique',
  q=>{ const s=pk([[20,'a clear desert day'],[20,'a clear desert day'],[16,'a hazy day'],[24,'a long clear summer day'],[12,'a day of thin cloud']].filter(([S])=>nice(qm(q.v,Q(S,8)))&&qf(q.v)<=200)); return s?{S:s[0],d:s[1]}:null; },
  p=>'that is the area of a solar still’s tray on '+p.d+' giving '+p.S+' million joules of sunlight a square metre; the still puts 30 in 100 of the sunlight into making vapour, and a kilogram of water takes 2.4 million joules to turn into vapour: find the water it makes in a day, in kilograms',
  (p,x)=>qm(x,Q(p.S,8)),
  (p,x)=>V_r09bio9(qm(x,Q(p.S,8)),[[qm(x,Q(5*p.S,12)),'the share put to work is left out'],[qm(x,Q(3*p.S,10)),'the energy to turn water into vapour is left out'],[qm(x,Q(8,p.S)),'the rule is turned over']]));
/* sun-dose: hours in full sun to hours under cloud letting through a share 1/k of the light */
T('9·bio9.cloud','9·bio9','hours','hours','the sun-dose technique',
  q=>{ const k=pk([2,3].filter(k=>nice(qm(q.v,Q(k)))&&qf(q.v)<=12)); return k?{k}:null; },
  p=>'that is the time a clear bottle of water needs in full sun to take its germ-killing dose; the dose is brightness times time, and thin cloud lets through '+(p.k===2?'half':'a third')+' of the light: find the hours it needs under that cloud',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r09bio9(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'weaker light is taken to need fewer hours'],[qa(x,Q(p.k)),'the cloud is taken to add hours, not multiply them'],[qm(x,Q(p.k*p.k)),'the share of light is squared']]));
//@src
S('9·bio9.s_tray','9·bio9','square metres','a solar still',()=>{ const n=pk([1,2,3,4]), w=pk(WHO); return {v:Q(n),story:w+' builds a solar still at '+AT()+' over salty water, with a tray of '+n+' square metre'+(n===1?'':'s')+'.'}; });
S('9·bio9.s_need','9·bio9','kilograms','water for a camp',()=>{ const n=pk([2,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' works out the drinking water a camp at '+AT()+' needs each day: '+n+' kilograms.'}; });
