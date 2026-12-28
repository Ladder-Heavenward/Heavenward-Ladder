/* 17·chem13 Will It Go Into the Oil or Stay in the Water? (chemistry, rung 17). Techniques: oil-or-water, trapping, load, dissolving-rate,
   cube-root, root-of-time, wall, constant-product. Numbers only from the page: D = P over 1 + 10 to the pH less pKa (benzoic acid 74,
   pKa 4.2); a 10 mL sample trapped into 10 μL, 1000 times; the load number amount over volume times the most it holds, the crossing
   number time needed over time available (40 of 60 minutes); a tank half full in an hour; a ball's cube root falling steadily; dye
   released 10, 20, 30, 40 mg after 1, 4, 9, 16 hours; 110 mg a day through a pipe wall, 55 mg in 12 hours; flow over the thickness,
   wait as the thickness squared; level needed times film ratio the same for every vapour (100 and 500 ppm, 1,000 and 50).
   Other ratios, volumes, most-held amounts, times and thicknesses are made-up cases.
   Every technique linked; the trapping ratio itself (10 to the 7.8) is too large for a link, so the trapping link sizes the gain by
   the volumes, as the page does. */
//@nl
const P_r17chem13=e=>e===0?Q(1):e>0?Q(10):Q(1,10);
const W_r17chem13=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* oil-or-water: the overall ratio is the oil ratio over 1 + 10 to the pH less the mark (acid) or the mark less the pH (base) */
nl('17·chem13.overall',{cite:'the oil-or-water technique',mk:()=>({n:pick([0,1,-1]),b:pick([0,1])}),
  say:(p,x,nm)=>'a weak '+(p.b?'base':'acid')+'’s uncharged form is '+nm+' times as concentrated in an oil as in water, and the water’s pH sits '+(p.n===0?'at its mark':(Math.abs(p.n)+' unit '+(p.n>0?'above':'below')+' its mark'))+'; give its overall oil-to-water ratio',
  f:(x,p)=>{ const e=p.b?-p.n:p.n; return qpos(x)&&qlt(x,Q(91))?qd(x,qa(Q(1),P_r17chem13(e))):null; },
  w:(x,p)=>{ const e=p.b?-p.n:p.n; return W_r17chem13(qd(x,qa(Q(1),P_r17chem13(e))),[['the charged form is taken to go into the oil too',x],['the 1 is dropped, as if far past the mark',qd(x,P_r17chem13(e))],['the '+(p.b?'acid’s':'base’s')+' form of the power is used',qd(x,qa(Q(1),P_r17chem13(-e)))],['the oil ratio is multiplied by the bracket, not divided',qm(x,qa(Q(1),P_r17chem13(e)))]]); },
  ln:(x,p,r)=>{ const e=p.b?-p.n:p.n; return 'D = '+qs(x)+' ÷ (1 + 10'+(e===0?'⁰':e>0?'¹':'⁻¹')+') = '+r; }});
/* dissolving-rate: half full after one hour, the gap from full halves each hour */
nl('17·chem13.halves',{cite:'the dissolving-rate technique',mk:()=>({}),
  say:(p,x,nm)=>'a tank over a dissolving solid, its face nearly unchanged, is half full after one hour; give the share of full it reaches after '+nm+' hours',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=3?qsub(Q(1),Q(1,Math.pow(2,n))):null; },
  w:x=>{ const n=wh(x); return W_r17chem13(qsub(Q(1),Q(1,Math.pow(2,n))),[['the tank is taken to fill in a straight line, half each hour, so full in two',Q(1)],['the gap left is given, not the share filled',Q(1,Math.pow(2,n))],['the gap is taken to shrink by a half each hour, not to a half',qsub(Q(1),Q(1,n+1))]]); },
  ln:(x,p,r)=>'gap from full = (1/2)'+(wh(x)===1?'¹':wh(x)===2?'²':'³')+', share = 1 − 1/'+Math.pow(2,wh(x))+' = '+r});
/* constant-product: the level needed times the film-over-air ratio is the same for every vapour */
nl('17·chem13.product',{cite:'the constant-product technique',mk:()=>pick([{a:100,b:1000},{a:1000,b:100},{a:100,b:500},{a:1000,b:3000},{a:200,b:100},{a:300,b:100}]),
  say:(p,x,nm)=>'a film sensor gives its set shift with a vapour at '+nm+' ppm in the air, the vapour’s film-over-air ratio being '+p.a.toLocaleString('en-US')+'; give the level, in ppm, at which a vapour with ratio '+p.b.toLocaleString('en-US')+' gives the same shift',
  f:(x,p)=>qpos(x)?qm(x,Q(p.a,p.b)):null,
  w:(x,p)=>W_r17chem13(qm(x,Q(p.a,p.b)),[['the ratios are put the wrong way up',qm(x,Q(p.b,p.a))],['every vapour is taken to need the same level',x],['the line is drawn with slope minus two',qm(x,Q(p.a*p.a,p.b*p.b))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.a+' ÷ '+p.b+' = '+r});
sd('17·chem13.ratios','17·chem13','oil ratios, hours and levels',()=>pick([pick([74,20,50,22,11,40]),pick([2,3]),pick([500,50,60,5,100,30])]));
//@st
const SI_r17chem13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chem13=v=>nice(v)&&SI_r17chem13(v);
const V_r17chem13=(r,c,ok)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!(ok||OK_r17chem13)(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['milligrams a day']=SING['milligrams a day']||'milligram a day';
/* trapping: the level in a sample to the level in the small pool it is all crowded into, by the ratio of the volumes */
T('17·chem13.gain','17·chem13','milligrams a litre','milligrams a litre','the trapping technique',
  (q,c)=>{ if(!(qf(q.v)<=10)) return null; const m=pk([[10,10],[5,10],[2,10],[4,20],[1,10],[10,25],[6,20]].filter(([s,a])=>OK_r17chem13(qm(q.v,Q(1000*s,a))))); return m?{s:m[0],a:m[1]}:null; },
  p=>'that is the level of a weak acid in a '+p.s+' mL water sample made acid, and an oil-soaked wall passes its uncharged form into '+p.a+' μL of water at a high pH, where it is charged and trapped until the sample runs out; with all of it crowded inside, find the level inside, in milligrams a litre',
  (p,x)=>qm(x,Q(1000*p.s,p.a)),
  (p,x)=>V_r17chem13(qm(x,Q(1000*p.s,p.a)),[[qm(x,Q(p.s,p.a)),'the millilitres and microlitres are read as the same unit'],[qm(x,Q(p.a,1000*p.s)),'the volumes are divided the wrong way up'],[x,'the levels are taken to even out across the wall, as for a form that is never charged'],[qm(x,Q(1000*p.s,2*p.a)),'half the acid is taken to stay behind']]));
/* load: an amount of a powder to its load number, the amount over the volume times the most that volume can hold */
T('17·chem13.load','17·chem13','grams','plain numbers','the load technique',
  (q,c)=>{ if(!(qf(q.v)<=50)) return null; const m=pk([[Q(1,5),5],[Q(1,4),4],[Q(1,2),2],[Q(1,10),10],[Q(1),4],[Q(1,2),8],[Q(1,5),10]].filter(([v,s])=>nice(qd(q.v,qm(v,Q(s)))))); return m?{v:m[0],s:m[1]}:null; },
  p=>'that is a powder stirred into '+qs(p.v)+' L of water, which holds at most '+p.s+' g of it in each litre, before it crosses an oil-soaked wall; the load number is the amount over the volume times the most it holds: find the load number, as a plain number',
  (p,x)=>qd(x,qm(p.v,Q(p.s))),
  (p,x)=>V_r17chem13(qd(x,qm(p.v,Q(p.s))),[[qd(x,Q(p.s)),'the volume is left out'],[qd(qm(p.v,Q(p.s)),x),'the number is turned upside down'],[qm(x,qm(p.v,Q(p.s))),'the most it holds is multiplied in, not divided'],[qd(x,p.v),'the most it holds in a litre is left out']],nice));
/* load: the time a crossing needs to the crossing number, over the time available */
T('17·chem13.cross','17·chem13','minutes','plain numbers','the load technique',
  (q,c)=>{ if(!(qf(q.v)<=600)) return null; const a=pk([60,30,120,90,40].filter(a=>nice(qd(q.v,Q(a))))); return a?{a}:null; },
  p=>'that is the time a dissolved substance needs to cross an oil-soaked wall, and '+p.a+' minutes are available; the crossing number is the time needed over the time available: find it, as a plain number',
  (p,x)=>qd(x,Q(p.a)),
  (p,x)=>V_r17chem13(qd(x,Q(p.a)),[[qd(Q(p.a),x),'the time available is put over the time needed'],[qd(x,Q(60)),'an hour is taken as the time available'],[qd(x,Q(60*p.a)),'the time available is turned into seconds and the time needed is not']],nice));
/* dissolving-rate: the time to half full to the time to a share of full, the gap halving in each such time */
T('17·chem13.tank','17·chem13','hours','hours','the dissolving-rate technique',
  (q,c)=>{ if(!(qf(q.v)<=48)) return null; const m=pk([[Q(3,4),2],[Q(7,8),3],[Q(15,16),4]]); return {s:m[0],n:m[1]}; },
  p=>'that is the time a tank of water over a dissolving solid, its face nearly unchanged, takes to come half full; the gap from full shrinks in proportion to itself, so it halves again in each such time: find the time to come '+qs(p.s)+' full, in hours',
  (p,x)=>qm(x,Q(p.n)),
  (p,x)=>V_r17chem13(qm(x,Q(p.n)),[[qm(x,qm(Q(2),p.s)),'the tank is taken to fill in a straight line'],[qm(x,Q(2)),'half full in that time is taken to mean full in twice it'],[qm(x,Q(Math.pow(2,p.n))),'the time is doubled for each halving instead of added'],[qm(x,Q(p.n+1)),'the first half is counted twice']],nice));
/* cube-root: the time a shape-keeping solid takes to shrink to a share of its size to the time it takes to go */
T('17·chem13.cube','17·chem13','minutes','minutes','the cube-root technique',
  (q,c)=>{ if(!(qf(q.v)<=300)) return null; const m=pk([[Q(7,8),Q(1,2)],[Q(26,27),Q(1,3)],[Q(19,27),Q(2,3)],[Q(37,64),Q(3,4)]]); return nice(qd(q.v,qa(Q(1),qn(m[1]))))?{m:m[0],s:m[1]}:null; },
  p=>'that is the time a pressed ball of dye in a fast stream, keeping its shape, takes to lose '+qs(p.m)+' of its mass, its size falling to '+qs(p.s)+' of what it was; the cube root of its mass falls at a steady rate: find the time until it is gone, in minutes',
  (p,x)=>qd(x,qa(Q(1),qn(p.s))),
  (p,x)=>V_r17chem13(qd(x,qa(Q(1),qn(p.s))),[[qd(x,p.m),'the mass is taken to fall in step with time'],[qm(x,Q(2)),'the rest is taken to go in the same time again'],[qd(x,qa(Q(1),qn(qm(p.s,p.s)))),'the face, not the size, is taken to fall steadily'],[qm(x,qd(Q(1),p.s)),'the time is divided by the size left']],nice));
/* root-of-time: the dye released by a packed block after a time to that after k² times as long */
T('17·chem13.root','17·chem13','milligrams','milligrams','the root-of-time technique',
  (q,c)=>{ if(!(qf(q.v)<=2000)) return null; const k=pk([2,3,4,5].filter(k=>OK_r17chem13(qm(q.v,Q(k))))); return k?{k}:null; },
  p=>'that is the dye a block packed with more than its pores can dissolve has released early on, while its emptied zone is still thin; release grows as the root of time: find the dye released after '+(p.k*p.k)+' times as long, in milligrams',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17chem13(qm(x,Q(p.k)),[[qm(x,Q(p.k*p.k)),'release is taken to grow in step with time'],[qm(x,Q(p.k-1)),'only the release in the added time is given, and that wrongly'],[qd(x,Q(p.k)),'the root is taken the wrong way'],[qm(x,Q(p.k*p.k*p.k)),'the time is cubed']]));
/* wall: the daily amount through a plastic wall to that through a wall k times as thick */
T('17·chem13.wall','17·chem13','milligrams a day','milligrams a day','the wall technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const k=pk([Q(2),Q(3),Q(4),Q(5),Q(1,2)].filter(k=>OK_r17chem13(qd(q.v,k)))); return k?{k}:null; },
  p=>'that is the steady flow of a compound through a plastic pipe’s wall, and a pipe the same in all else has a wall '+(qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' as thick; the flow goes as one over the thickness: find the new daily flow, in milligrams a day',
  (p,x)=>qd(x,p.k),
  (p,x)=>V_r17chem13(qd(x,p.k),[[qm(x,p.k),'a thicker wall is taken to pass more'],[qd(x,qm(p.k,p.k)),'the flow is taken to fall as the thickness squared, as the wait grows'],[x,'the wall’s thickness is taken not to matter']]));
/* wall: the wait before steady flow through a wall to the wait through one k times as thick, as the thickness squared */
T('17·chem13.wait','17·chem13','days','days','the wall technique',
  (q,c)=>{ if(!(qf(q.v)<=60)) return null; const k=pk([Q(2),Q(3),Q(1,2),Q(3,2)].filter(k=>nice(qm(q.v,qm(k,k))))); return k?{k}:null; },
  p=>'that is the wait before a compound flows steadily through a plastic wall, the thickness squared over six times its spreading constant, and another wall of the same plastic is '+(qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' as thick: find its wait, in days',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r17chem13(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the wait is taken to grow as the thickness'],[qd(x,qm(p.k,p.k)),'the thickness squared is divided by, not multiplied'],[qm(x,qd(qm(p.k,p.k),Q(6))),'the six is used a second time']],nice));
/* wall: the daily flow into a pipe to what still water in it gathers in some hours */
T('17·chem13.stand','17·chem13','milligrams a day','milligrams','the wall technique',
  (q,c)=>{ if(!(qf(q.v)<=5000)) return null; const h=pk([12,6,8,48,36].filter(h=>OK_r17chem13(qm(q.v,Q(h,24))))); return h?{h}:null; },
  p=>'that is the steady flow of a compound through the whole wall of a water pipe, and water stands in the pipe for '+p.h+' hours: find what it gathers, in milligrams',
  (p,x)=>qm(x,Q(p.h,24)),
  (p,x)=>V_r17chem13(qm(x,Q(p.h,24)),[[qm(x,Q(p.h)),'the daily flow is taken as a flow each hour'],[x,'a whole day’s flow is given'],[qd(x,Q(p.h)),'the daily flow is divided by the hours']]));
//@src
S('17·chem13.s_wait','17·chem13','days','the wait before steady flow',()=>{ const n=pk([17,12,8,20,6]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' how long a petrol compound takes to fill a plastic pipe’s wall before it flows through steadily: about '+n+' days.'}; });
S('17·chem13.s_dye','17·chem13','milligrams','dye from a packed block',()=>{ const n=pk([10,20,30,40,15]), w=pk(WHO); return {v:Q(n),story:w+' weighs the dye released in the first hour by a block of plaster packed with dye at '+AT()+': '+n+' milligrams.'}; });
S('17·chem13.s_pipe','17·chem13','milligrams a day','a compound through a pipe wall',()=>{ const n=pk([110,100,120,60,48]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' that a petrol compound crosses the whole wall of a buried plastic water pipe at '+n+' milligrams a day.'}; });
S('17·chem13.s_tank','17·chem13','hours','a brine tank',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' refills a brine tank over rock salt at '+AT()+', and it is half full after '+n+' hour'+(n===1?'':'s')+'.'}; });
S('17·chem13.s_sample','17·chem13','milligrams a litre','a trace in a water sample',()=>{ const n=pk([Q(1,2),Q(1,5),Q(1,10),Q(1),Q(2)]), w=pk(WHO); return {v:n,story:w+' has a water sample from '+AT()+' holding a weak acid at '+qs(n)+' milligrams a litre, too dilute to read.'}; });
