/* 5·bio6 How Do You Count What You Cannot See One by One? (lab and field methods, rung 5: whole numbers only here). Techniques:
   plate, chamber, egg, companion, marker, dose, snapshot, halving-row, swarm. Numbers only from the page: 0.1 mL spread from the
   last tube, 30 to 300 colonies trusted; a chamber square a ten-thousandth of a millilitre, cells mixed half and half with dye, so
   20 thousand live cells a millilitre for each cell a square; cells doubling once a day, three days a split of one to eight; a plug
   of 41.7 mg (24 to a gram), two floating chambers holding 0.02 g of stool (factor 50); parasites against 200 white cells, 8,000
   white cells a cubic millimetre; creatinine about a gram a day (600 mg protein, 1,200 mg creatinine a litre); 2,000 cells read,
   5 litres of blood, one vial for 30 mL, rounded up; 600 cells read, a 20-hour cycle; a halving row 64, 32 ... 0.5 mg a litre;
   a swarm 160 km wide, 15 km an hour for 10 hours, 50 million locusts a square kilometre, 2 g each a day.
   All techniques linked. */
//@nl
const W3_r05bio6=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio6=(r,c)=>W3_r05bio6(r,c).length===3?r:null;
/* plate: colonies from 0.1 mL of the last tube, so ten times as many in a millilitre of it */
const C_plate_r05bio6=n=>[['the 0.1 mL spread is taken as a whole millilitre',n],['the count is multiplied by 0.1, not divided by it',n/10],['the count is divided by 0.01, as if the plate held a hundredth',100*n],['10 is added, not multiplied',n+10],['the 9 mL of water in each tenfold step is used for the factor',9*n]];
nl('5·bio6.plate',{cite:'the plate technique',mk:()=>({}),
  say:(p,x,nm)=>'0.1 mL from the last tube of a dilution row is spread on a dish of food jelly and grows '+nm+' colonies'+(wh(x)>=30?', a count labs trust':', fewer than the 30 labs trust, though the sum is the same')+'; give the live cells in a millilitre of that last tube',
  f:x=>{ const n=wh(x); return n>=1&&n<=99?OK_r05bio6(10*n,C_plate_r05bio6(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio6(10*n,C_plate_r05bio6(n)); },
  ln:(x,p,r)=>qs(x)+' in 0.1 mL: '+qs(x)+' × 10 = '+r});
/* chamber: a square holds a ten-thousandth of a millilitre and the dye doubled the volume, so 20 thousand a millilitre for each cell a square */
const C_chm_r05bio6=n=>[['the dye’s doubling of the volume is forgotten',10*n],['the dye is taken to halve the count, not double it',5*n],['the dye’s doubling is counted twice',40*n],['the ten thousand squares a millilitre are left out',2*n]];
nl('5·bio6.chamber',{cite:'the chamber technique',mk:()=>({}),
  say:(p,x,nm)=>'cells mixed half and half with a dye fill a counting chamber whose large squares each hold a ten-thousandth of a millilitre, and the mean count of clear, live cells is '+nm+' a square; give the live cells in a millilitre of the flask, in thousands',
  f:x=>{ const n=wh(x); return n>=1&&n<=49?OK_r05bio6(20*n,C_chm_r05bio6(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio6(20*n,C_chm_r05bio6(n)); },
  ln:(x,p,r)=>qs(x)+' × 10,000 × 2 = '+r+' thousand'});
/* chamber: cells that double once a day are split one to 2ⁿ to fill the flask again in n days */
const C_split_r05bio6=n=>[['the doublings are added, not multiplied',2*n],['one doubling too many is counted',Math.pow(2,n+1)],['the days are taken as the split',n],['the days are squared',n*n]];
nl('5·bio6.split',{cite:'the chamber technique',mk:()=>({}),
  say:(p,x,nm)=>'cells in a flask double about once a day, and the flask is to be full again in '+nm+' days; give the split, one part put back in how many',
  f:x=>{ const n=wh(x); return n>=2&&n<=7?OK_r05bio6(Math.pow(2,n),C_split_r05bio6(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio6(Math.pow(2,n),C_split_r05bio6(n)); },
  ln:(x,p,r)=>'2 to the power '+qs(x)+' = '+r});
/* egg: eggs counted in a known mass of stool times the grams over that mass: 24 for the plug, 50 for the floating chambers */
const EG_r05bio6=[[24,'a fixed plug of about one twenty-fourth of a gram'],[50,'two floating chambers that hold 0.02 g of stool between them']];
const C_egg_r05bio6=(n,k)=>k===24?[['the plug is taken as a gram',n],['24 is added, not multiplied',n+24],['the plug’s 41.7 mg are taken as 40 to a gram',40*n],['the plug is taken as one twelfth of a gram',12*n]]
  :[['the eggs are counted for one chamber’s stool, though both were read',100*n],['the 60 mL over 4 g are used as the factor',15*n],['the chambers are taken as a gram',n],['50 is added, not multiplied',n+50]];
nl('5·bio6.eggs',{cite:'the egg technique',mk:()=>({i:pick([0,1])}),
  say:(p,x,nm)=>{ const [k,what]=EG_r05bio6[p.i]; return 'a stool sample shows '+nm+' worm eggs in '+what+'; give the eggs a gram'; },
  f:(x,p)=>{ const n=wh(x), k=EG_r05bio6[p.i][0]; return n>=1&&n<=40?OK_r05bio6(k*n,C_egg_r05bio6(n,k)):null; },
  w:(x,p)=>{ const n=wh(x), k=EG_r05bio6[p.i][0]; return W3_r05bio6(k*n,C_egg_r05bio6(n,k)); },
  ln:(x,p,r)=>qs(x)+' × '+EG_r05bio6[p.i][0]+' = '+r});
/* companion: parasites counted by the time 200 white cells are counted, blood holding about 8,000 white cells a cubic millimetre */
const C_comp_r05bio6=n=>[['the parasites counted are given as the number in the blood',n],['a nought is dropped from the 8,000',4*n],['the white cells counted are taken as 400',20*n],['the white cells counted are taken as 100',80*n]];
nl('5·bio6.companion',{cite:'the companion technique',mk:()=>({}),
  say:(p,x,nm)=>'in a thick drop of blood of unknown volume, '+nm+' malaria parasites are counted by the time 200 white cells are counted, and blood holds about 8,000 white cells a cubic millimetre; give the parasites in a cubic millimetre',
  f:x=>{ const n=wh(x); return n>=1&&n<=24?OK_r05bio6(40*n,C_comp_r05bio6(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio6(40*n,C_comp_r05bio6(n)); },
  ln:(x,p,r)=>qs(x)+' ÷ 200 × 8,000 = '+r});
/* snapshot: the share of 600 cells caught dividing, times a cycle of c hours, in minutes: x × c × 60 ÷ 600 */
const C_snap_r05bio6=(n,c)=>[['the count is taken as the minutes',n],['the count is read as a share of 100 cells, not 600',6*n*c/10],['the 600 cells are left out and the hours not turned into minutes',n*c],['the cells not dividing are counted',(600-n)*c/10]];
nl('5·bio6.snap',{cite:'the snapshot technique',mk:()=>({c:pick([20,30])}),
  say:(p,x,nm)=>'of 600 cells in a root tip, spread evenly through a cycle of about '+p.c+' hours, '+nm+' are caught dividing; give the minutes a cell spends dividing',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=60?OK_r05bio6(n*p.c/10,C_snap_r05bio6(n,p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio6(n*p.c/10,C_snap_r05bio6(n,p.c)); },
  ln:(x,p,r)=>qs(x)+' ÷ 600 × '+p.c+' × 60 = '+r});
/* halving-row: the first clear tube places the true value above the next tube down, half as strong */
const C_mic_r05bio6=n=>[['the first clear tube is taken as the true value',n],['the next tube up is read',2*n],['one is taken off, as if the tubes went up by ones',n-1],['the row is taken to go down by quarters',n/4]];
nl('5·bio6.mic',{cite:'the halving-row technique',mk:()=>({}),
  say:(p,x,nm)=>'in a row of tubes each with half the drug of the one before, the weakest that stays clear holds '+nm+' mg a litre; give the strength of the next tube down, the one the true value lies above',
  f:x=>{ const n=wh(x); return n>=4&&n<=512&&n%2===0?OK_r05bio6(n/2,C_mic_r05bio6(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio6(n/2,C_mic_r05bio6(n)); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('5·bio6.counts','5·bio6','counts of cells, eggs and colonies',()=>pick([3,4,8,9,12,15,16,30,32,48,50,64]));
//@st
const V3_r05bio6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[0].p===v)) continue; o.push([Q(v),why]); } return o.slice(0,3); };
SING['square kilometres']='square kilometre';
/* swarm: a swarm's speed to its length, speed times the hours it takes to pass */
const C_slen_r05bio6=(n,h)=>[[n+h,'the hours are added, not multiplied'],[n,'the speed is taken as the length'],[n*h*60,'the hours are turned into minutes first'],[n*h*2,'the swarm is counted there and back']];
T('5·bio6.length','5·bio6','kilometres an hour','kilometres','the swarm technique',
  q=>{ if(q.v.q!==1) return null; const n=q.v.p, h=pk([5,8,10,12]); return n>=1&&n<=200&&V3_r05bio6(n*h,C_slen_r05bio6(n,h)).length===3?{h}:null; },
  p=>'that is the speed of a swarm of locusts crossing a farm, and it takes '+p.h+' hours to pass over: find the swarm’s length from front to back, in kilometres',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V3_r05bio6(x.p*p.h,C_slen_r05bio6(x.p,p.h)));
/* swarm: a swarm's length to the ground it covers, length times the width of its front */
const C_sarea_r05bio6=(n,w)=>[[n+w,'the length and width are added'],[2*(n+w),'the way round is found, not the area'],[n*w*1000,'the kilometres are turned into metres on one side only'],[n*w/2,'the swarm is taken as a triangle']];
T('5·bio6.area','5·bio6','kilometres','square kilometres','the swarm technique',
  q=>{ if(q.v.q!==1) return null; const n=q.v.p; const w=pk([2,5,10,20,40,160].filter(w=>n*w<=99999&&V3_r05bio6(n*w,C_sarea_r05bio6(n,w)).length===3)); return w?{w}:null; },
  p=>'that is the length of a swarm of locusts from front to back, and its front is '+p.w+' km wide: find the ground it covers, in square kilometres',
  (p,x)=>qm(x,Q(p.w)),
  (p,x)=>V3_r05bio6(x.p*p.w,C_sarea_r05bio6(x.p,p.w)));
/* swarm: square kilometres of swarm to tonnes eaten a day, 50 million locusts a square kilometre at 2 g each, 100 tonnes */
T('5·bio6.eat','5·bio6','square kilometres','tonnes','the swarm technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=999?{}:null,
  ()=>'that is the ground a swarm of locusts covers, at about 50 million locusts to a square kilometre, each eating its own 2 grams a day, which comes to 100 tonnes a day on every square kilometre: find the swarm’s food for a day, in tonnes',
  (p,x)=>qm(x,Q(100)),
  (p,x)=>V3_r05bio6(x.p*100,[[x.p*2,'the grams each locust eats are taken as the tonnes'],[x.p*50,'the millions of locusts are counted, not the grams they eat'],[x.p*1000,'a tonne is taken as a hundred thousand grams']]));
/* marker: milligrams of protein in a litre of one sample to milligrams a day, over creatinine at about 1,000 mg a day */
const C_mark_r05bio6=(n,c)=>[[n,'the litre is taken as a day’s output'],[c*1000/n,'the ratio is turned upside down'],[n*c/1000,'the protein is multiplied by the creatinine'],[n+c,'the two figures are added']];
T('5·bio6.marker','5·bio6','milligrams','milligrams','the marker technique',
  (q,c0)=>{ if(q.v.q!==1) return null; const n=q.v.p; const c=pk([500,600,1200,2000].filter(c=>(n*1000)%c===0&&n*1000/c<=99999&&V3_r05bio6(n*1000/c,C_mark_r05bio6(n,c)).length===3)); return c?{c}:null; },
  p=>'that is the protein in a litre of one urine sample, and the same litre holds '+p.c.toLocaleString('en-US')+' mg of creatinine, a waste that leaves the body at a nearly steady 1,000 mg a day; protein over creatinine, times the creatinine’s daily rate, estimates the day’s protein: find the day’s protein in milligrams',
  (p,x)=>Q(x.p*1000/p.c),
  (p,x)=>V3_r05bio6(x.p*1000/p.c,C_mark_r05bio6(x.p,p.c)));
/* dose: dark cells among 2,000 read to vials, a share of 5,000 mL of blood over 30 mL a vial, rounded up (no walk back) */
const C_dose_r05bio6=n=>[[Math.floor(n/12),'the vials are rounded down, leaving part of the blood unprotected'],[Math.ceil(5*n/2),'the millilitres that crossed are given, not the vials'],[Math.ceil(n/30),'the dark cells are taken as the millilitres that crossed'],[n,'each dark cell is taken as a vial']];
T('5·bio6.dose','5·bio6','cells','vials','the dose technique',
  (q,c)=>{ if(q.v.q!==1) return null; const n=q.v.p; return n>=2&&n<=400&&n%12!==0&&V3_r05bio6(Math.ceil(n/12),C_dose_r05bio6(n)).length===3?{}:null; },
  ()=>'those cells are the dark ones, the baby’s, found among 2,000 read on an acid-washed slide of a new mother’s blood; she holds about 5,000 mL of blood, so every 2 dark cells stand for 5 mL that crossed, and one vial of protecting antibody covers 30 mL, and half a vial protects nobody, so the count is rounded up: find the number of vials',
  (p,x)=>Q(Math.ceil(x.p/12)),
  (p,x)=>V3_r05bio6(Math.ceil(x.p/12),C_dose_r05bio6(x.p)));
//@src
S('5·bio6.s_swarm','5·bio6','kilometres an hour','a swarm on the move',()=>{ const n=pk([10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' hears at '+AT()+' that a swarm of locusts is moving at '+n+' kilometres an hour.'}; });
S('5·bio6.s_urine','5·bio6','milligrams','protein in one sample',()=>{ const n=pk([300,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+'’s clinic at '+AT()+' finds '+n.toLocaleString('en-US')+' milligrams of protein in a litre of one urine sample.'}; });
S('5·bio6.s_slide','5·bio6','cells','dark cells on a slide',()=>{ const n=pk([10,20,30,40,50,70]), w=pk(WHO); return {v:Q(n),story:w+' counts the dark cells on an acid-washed slide of blood at '+AT()+': '+n+' cells.'}; });
