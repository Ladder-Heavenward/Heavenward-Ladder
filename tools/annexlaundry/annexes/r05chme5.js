/* 5·chme5 How Does a Brewery or Winery Turn Grain and Grapes Into Drink? (chemical engineering, rung 5: fractions as Q values).
   Techniques: malting, rinse, counterflow, heat, press-order, clearing. Numbers only from the page: barley at 12% water, dry part 880 of
   1000 kg, steeped to 44% water (880/0.56), 80 kg of the 880 lost to breathing and rootlets (1 in 11), kilned to 4% water (800/0.96);
   a bed holding back 1 unit, one rinse of 3 leaves 1/4, two of 3/2 leave 2/5 each, 4/25 in all; wort 98 °C, water 4 °C at equal flow,
   against each other wort leaves at 12 and water at 90, same way both near 51; sugar used on four days 2, 6, 4, 1, average 3 1/4,
   cooling sized for 6.
   No link: the press-order technique (press before the tank or after) and the clearing technique (cheap steps first, the filter last)
   decide an order, with no amount worked. */
//@nl
const F_r05chme5=a=>a.p/a.q;
const W_r05chme5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rinse: one rinse of w units over a bed that holds back 1 leaves 1/(1 + w) of the sugar */
nl('5·chme5.rinse',{cite:'the rinse technique',mk:()=>({}),
  say:(p,x,nm)=>'a drained grain bed holds back 1 unit of liquid and is rinsed once with water in the ratio '+nm+' to the 1 it holds back, mixed through; give the share of the sugar left in the bed',
  f:x=>qpos(x)&&F_r05chme5(x)<=20?qd(Q(1),qa(Q(1),x)):null,
  w:x=>W_r05chme5(qd(Q(1),qa(Q(1),x)),[['the share rinsed out is given, not the share left',qd(x,qa(Q(1),x))],['the bed’s own hold-back is left out',qd(Q(1),x)],['the share is squared, as if the water went in twice',qd(Q(1),qm(qa(Q(1),x),qa(Q(1),x)))],['the hold-back is taken off the water, not added to it',qlt(Q(1),x)?qd(Q(1),qsub(x,Q(1))):null],['the hold-back is counted twice',qd(Q(1),qa(Q(2),x))]]),
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(x)+') = '+r});
/* rinse: the same water split into two equal rinses leaves (1/(1 + w/2))² */
nl('5·chme5.two',{cite:'the rinse technique',mk:()=>({}),
  say:(p,x,nm)=>'a drained grain bed holds back 1 unit of liquid, and rinse water in the ratio '+nm+' to the 1 it holds back is split into two equal rinses, each mixed through and drained; give the share of the sugar left in the bed after both',
  f:x=>qpos(x)&&F_r05chme5(x)<=20?qm(qd(Q(1),qa(Q(1),qd(x,Q(2)))),qd(Q(1),qa(Q(1),qd(x,Q(2))))):null,
  w:x=>{ const h=qd(Q(1),qa(Q(1),qd(x,Q(2)))), o=qd(Q(1),qa(Q(1),x)); return W_r05chme5(qm(h,h),[['all the water is used in one rinse',o],['only one of the two rinses is counted',h],['each rinse is taken to use all the water',qm(o,o)]]); },
  ln:(x,p,r)=>'each rinse leaves 1 ÷ (1 + '+qs(x)+'/2); two leave that squared = '+r});
/* counterflow: at equal flows against each other, the water rises as much as the wort falls */
nl('5·chme5.warm',{cite:'the counterflow technique',mk:()=>({}),
  say:(p,x,nm)=>'in a plate cooler, wort comes in at 98 °C and cooling water at 4 °C, at equal flows against each other, and the wort leaves at '+nm+' °C; give the temperature the water leaves at, in °C',
  f:x=>{ const t=wh(x); return t&&t>=5&&t<=45?Q(102-t):null; },
  w:x=>{ const t=wh(x); return W_r05chme5(Q(102-t),[['the wort’s drop is given, not where the water ends',Q(98-t)],['the streams are taken to run the same way and meet in the middle',Q(51)],['the water is taken to leave where the wort leaves',Q(t)]]); },
  ln:(x,p,r)=>'the water rises as the wort falls: 4 + (98 − '+qs(x)+') = '+r});
/* heat: the cooling for the average day to the cooling for the busiest, days 2, 6, 4, 1 */
nl('5·chme5.peak',{cite:'the heat technique',mk:()=>({}),
  say:(p,x,nm)=>'a fermenting tank uses sugar on its four days in the parts 2, 6, 4 and 1, and the cooling for its average day would carry '+nm+' kilowatts; the heat follows the sugar used, so give the cooling sized for the busiest day, in kilowatts',
  f:x=>{ const n=wh(x); return n&&n%13===0&&n<=390?Q(24*n/13):null; },
  w:x=>{ const n=wh(x); return W_r05chme5(Q(24*n/13),[['the cooling is sized for the average day',x],['the busiest day is taken as exactly twice the average',Q(2*n)],['the busiest day’s share of the whole, 6 in 13, is taken of the average',Q(6*n/13)],['the average is divided by the busiest share',Q(13*n/24)]]); },
  ln:(x,p,r)=>'average = 13/4 parts, busiest = 6 parts: '+qs(x)+' × 6 ÷ 13/4 = '+r});
sd('5·chme5.counts','5·chme5','rinse waters, temperatures and coolings',()=>pick([pick([1,2,3,4,6]),pick([10,12,20,30]),pick([13,26,39,52,65])]));
//@st
const V_r05chme5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* malting: kilograms of barley at 12% water to steeped grain at 44% water, the dry part kept: 0.88/0.56 = 11/7 */
T('5·chme5.steep','5·chme5','kilograms','kilograms','the malting technique',
  q=>{ const v=qm(q.v,Q(11,7)); return nice(v)&&qf(q.v)<=30000?{}:null; },
  ()=>'that is the barley into a steep tank at 12% water, and it takes up water until it is 44% water, the dry part keeping its mass: find the steeped grain, in kilograms',
  (p,x)=>qm(x,Q(11,7)),
  (p,x)=>V_r05chme5(qm(x,Q(11,7)),[[qm(x,Q(33,25)),'the 32 points of water are added as a share of the barley'],[qm(x,Q(2)),'the dry part is divided by the water share, not the dry share'],[qm(x,Q(616,1250)),'the dry shares are multiplied']]));
/* malting: kilograms of barley at 12% water to the dry part left after sprouting, 80 of every 880 used up */
T('5·chme5.left','5·chme5','kilograms','kilograms','the malting technique',
  q=>{ const v=qm(q.v,Q(4,5)); return nice(v)&&qf(q.v)<=30000?{}:null; },
  ()=>'that is the barley into a maltings at 12% water, and sprouting uses up 80 kg of every 880 kg of its dry part in breathing and rootlets: find the dry part left, in kilograms',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r05chme5(qm(x,Q(4,5)),[[qm(x,Q(22,25)),'the dry part lost to sprouting is forgotten'],[qm(x,Q(10,11)),'the water in the barley is forgotten'],[qm(x,Q(2,25)),'the dry part lost is given, not what is left']]));
/* malting: kilograms of dry part to kilograms of malt kilned to 4% water */
T('5·chme5.kiln','5·chme5','kilograms','kilograms','the malting technique',
  q=>{ const v=qm(q.v,Q(25,24)); return nice(v)&&qf(q.v)<=30000?{}:null; },
  ()=>'that is the dry part of sprouted grain, and the kiln dries it gently until it is 4% water: find the malt, the dry part divided by the dry share, in kilograms',
  (p,x)=>qm(x,Q(25,24)),
  (p,x)=>V_r05chme5(qm(x,Q(25,24)),[[qm(x,Q(24,25)),'the dry part is multiplied by the dry share'],[qm(x,Q(26,25)),'4% of the dry part is added'],[x,'the malt is taken as dry']]));
//@src
S('5·chme5.s_barley','5·chme5','kilograms','barley into a maltings',()=>{ const n=pk([700,1000,1400,2000,7000,10000]), w=pk(WHO); return {v:Q(n),story:w+' weighs barley into the steep tanks at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
