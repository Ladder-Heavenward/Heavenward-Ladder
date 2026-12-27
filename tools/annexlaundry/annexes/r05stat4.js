/* 5·stat4 Why Does a Rule of Thumb Work? (statistics, rung 5). Techniques: sky-rule, thirds, dose-rule, square, split-guess,
   intent, marking, length-to-weight. Numbers only from the page: a tank holds its litres times its bar (10 · 200 = 2000, 12 · 210 =
   2520 surface litres), a third of the smaller supply; dose rules: weight over 70 kg, age over age plus 12, months over 150 (500 mg
   at 20 kg gives about 143); groups in the ratio r hear r² times the remarks (4 to 1, 16); intent: weighted share 0.18, half hear of
   it, 60% can find it (0.054); marking: 50 marked, 40 caught, 8 tagged, 250 fish; a fish twice as long weighs 2³ = 8 times as much.
   Other weights, ages, catches and shares are made-up cases.
   No link: the sky-rule technique is a chain of ifs with no amount in it; the split-guess technique multiplies a population of a
   million by guessed shares, and its numbers run past what a card may show before the chain comes down to a small count. */
//@nl
const W_r05stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* square: two groups mixing in the ratio r, each member of the smaller hears r² times as many remarks */
nl('5·stat4.square',{cite:'the square technique',mk:()=>({}),
  say:(p,x,nm)=>'two groups mix, one '+nm+' times the size of the other, and the same share of each sends the same number of remarks to the other group; give how many times as many remarks each member of the smaller group receives as each member of the larger',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r05stat4(Q(n*n),[['the ratio is taken to act once',n],['the ratio is doubled, not squared',2*n],['the ratio is cubed',n*n*n],['the two groups are taken to hear the same',1]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* thirds: a single diver turns when a third of the gas is used, at two thirds of the full reading */
nl('5·stat4.turn',{cite:'the thirds technique',mk:()=>({}),
  say:(p,x,nm)=>'a diver’s tank is filled to '+nm+' bar and holds the smaller supply of the pair; by the rule of thirds, give the gauge reading at which the diver turns back, in bar',
  f:x=>{ const n=wh(x); return n!==null&&n>=30&&n%3===0&&n<=300?Q(2*n/3):null; },
  w:x=>{ const n=wh(x); return W_r05stat4(Q(2*n/3),[['the third used going in is given, not what is left',n/3],['the turn is taken at half the gas',n%2?null:n/2],['a third is added to the reading, not taken off',4*n/3],['a quarter is taken, not a third',n%4?null:3*n/4]]); },
  ln:(x,p,r)=>qs(x)+' − '+qs(x)+' ÷ 3 = '+r});
sd('5·stat4.counts','5·stat4','ratios of groups and tank readings',()=>pick([pick([2,3,4,5,6,8,10]),pick([180,200,210,230,240,300])]));
//@st
const V_r05stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* thirds: a tank's litres to its surface litres of gas, litres times bar */
T('5·stat4.gas','5·stat4','litres','litres of gas','the thirds technique',
  q=>{ const b=pk([200,210,232,300].filter(b=>nice(qm(q.v,Q(b)))&&qf(q.v)*b<=99999)); return b?{b}:null; },
  p=>'that is the water a dive tank holds, and it is filled to '+p.b+' bar; a tank holds about its litres times its bar of air as breathed at the surface: find that gas in litres',
  (p,x)=>qm(x,Q(p.b)),
  (p,x)=>V_r05stat4(qm(x,Q(p.b)),[[qa(x,Q(p.b)),'the litres and bar are added'],[qd(Q(p.b),x),'the bar are divided by the litres'],[qm(x,Q(p.b,10)),'the bar are read as tens']]));
/* thirds: the smaller supply to the gas each diver may use going in */
T('5·stat4.third','5·stat4','litres of gas','litres of gas','the thirds technique',
  q=>nice(qd(q.v,Q(3)))?{}:null,
  ()=>'that is the gas, as breathed at the surface, in the smaller of two divers’ tanks; by the rule of thirds a third goes in, a third comes back and a third is kept for the partner: find the gas each may use going in, in litres',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r05stat4(qd(x,Q(3)),[[qd(x,Q(2)),'half is used going in'],[qm(x,Q(2,3)),'the way in and the way back are both counted'],[qd(x,Q(4)),'the gas is split in four']]));
/* dose-rule: an adult dose to a child's by one of the old ratios */
T('5·stat4.dose','5·stat4','milligrams','milligrams','the dose-rule technique',
  q=>{ const c=pk([['weight',20,Q(2,7)],['weight',14,Q(1,5)],['weight',35,Q(1,2)],['age',6,Q(1,3)],['age',4,Q(1,4)],['age',3,Q(1,5)],['infant',15,Q(1,10)],['infant',30,Q(1,5)]].filter(c=>nice(qm(q.v,c[2])))); return c?{k:c[0],a:c[1],r:c[2]}:null; },
  p=>'that is an adult’s dose in an old medicine book, scaled for a child by its '+(p.k==='weight'?'weight rule, the child’s weight over 70 kg, for a child of '+p.a+' kg':p.k==='age'?'age rule, the age in years over the age plus 12, for a child of '+p.a+' years':'infant rule, the age in months over 150, for a baby of '+p.a+' months')+': find the child’s dose by that rule in milligrams',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r05stat4(qm(x,p.r),p.k==='weight'?[[qm(x,Q(p.a,p.a+12)),'the age rule’s form is used on the weight'],[qm(x,Q(p.a,100)),'the weight is taken over 100'],[qm(x,Q(70,p.a)),'the weight share is turned upside down'],[qm(x,qa(Q(1),qn(p.r))),'the share is taken off the adult dose']]
    :p.k==='age'?[[qm(x,Q(p.a,12)),'the age is put over 12, not over the age plus 12'],[qm(x,Q(p.a,70)),'the age is used as a weight over 70'],[qm(x,Q(p.a+12,p.a)),'the age share is turned upside down'],[qm(x,qa(Q(1),qn(p.r))),'the share is taken off the adult dose']]
    :[[qm(x,Q(p.a,12*12)),'the months are put over 144'],[qm(x,Q(p.a,70)),'the months are used as a weight over 70'],[qm(x,Q(150,p.a)),'the infant share is turned upside down'],[qm(x,qa(Q(1),qn(p.r))),'the share is taken off the adult dose']]));
/* marking: fish marked to fish in the pond, marked times catch over tagged in the catch */
T('5·stat4.pond','5·stat4','fish','fish','the marking technique',
  q=>{ const c=pk([[40,8],[50,10],[60,12],[30,5],[100,20],[40,5]].filter(([C,m])=>nice(qm(q.v,Q(C,m)))&&qf(q.v)*C/m<=99999)); return c?{C:c[0],m:c[1]}:null; },
  p=>'those are the fish caught, tagged and let go in a pond; a later catch of '+p.C+' fish, after the tagged ones have mixed in, holds '+p.m+' with tags: find the fish in the pond',
  (p,x)=>qm(x,Q(p.C,p.m)),
  (p,x)=>V_r05stat4(qm(x,Q(p.C,p.m)),[[qm(x,Q(p.m,p.C)),'the catch and the tagged are swapped'],[qa(x,Q(p.C-p.m)),'only the fish seen are counted'],[qm(x,Q(p.C)),'the tagged in the second catch are left out']]));
/* length-to-weight: a fish k times as long weighs k³ times as much */
T('5·stat4.fish','5·stat4','grams','grams','the length-to-weight technique',
  q=>{ const k=pk([Q(2),Q(3),Q(3,2)].filter(k=>{ const v=qm(q.v,qm(k,qm(k,k))); return nice(v)&&qf(v)<=99999; })); return k?{k}:null; },
  p=>'that is the weight of a fish of one kind, and a fish of the same kind and shape is '+qs(p.k)+' times as long; every side of it is '+qs(p.k)+' times as large: find its weight in grams',
  (p,x)=>qm(x,qm(p.k,qm(p.k,p.k))),
  (p,x)=>V_r05stat4(qm(x,qm(p.k,qm(p.k,p.k))),[[qm(x,p.k),'a straight line is stretched from one fish'],[qm(x,qm(p.k,p.k)),'only the length and depth are scaled'],[qm(x,qm(Q(3),p.k)),'the length is multiplied by 3, not cubed']]));
/* intent: a market's buyers to the buyers forecast, weighted share times heard of it times can find it */
T('5·stat4.buy','5·stat4','people','people','the intent technique',
  q=>{ const c=pk([[Q(9,50),Q(1,2),Q(3,5)],[Q(1,5),Q(1,2),Q(1,2)],[Q(1,10),Q(3,4),Q(2,3)],[Q(3,20),Q(1,2),Q(2,3)]].filter(c=>nice(qm(q.v,qm(c[0],qm(c[1],c[2])))))); return c?{s:c[0],h:c[1],f:c[2]}:null; },
  p=>'those are the people who buy juice; a survey weighted by past launches says '+qs(p.s)+' of those who know a new juice and can find it would buy it, '+qs(p.h)+' will hear of it in the first year, and its shops reach '+qs(p.f)+': find the buyers forecast',
  (p,x)=>qm(x,qm(p.s,qm(p.h,p.f))),
  (p,x)=>V_r05stat4(qm(x,qm(p.s,qm(p.h,p.f))),[[qm(x,p.s),'the shares who hear of it and can find it are left out'],[qm(x,qm(p.h,p.f)),'the buy weights are left out, as if everyone who knows buys'],[qm(x,qm(p.s,p.h)),'the shops’ reach is left out']]));
//@src
S('5·stat4.s_dose','5·stat4','milligrams','an adult dose in an old book',()=>{ const n=pk([250,500,1000,700,350]), w=pk(WHO); return {v:Q(n),story:w+' reads an adult dose in an old medicine book at '+AT()+': '+n+' mg.'}; });
S('5·stat4.s_tag','5·stat4','fish','fish tagged in a pond',()=>{ const n=pk([20,30,40,50,60,100]), w=pk(WHO); return {v:Q(n),story:w+' nets fish in a pond at '+AT()+', tags each one and lets it go: '+n+' fish.'}; });
S('5·stat4.s_tank','5·stat4','litres','a dive tank',()=>{ const n=pk([7,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' checks a dive tank at '+AT()+': it holds '+n+' litres of water.'}; });
