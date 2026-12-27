/* 6·bio2 How Do You Rebuild a Molecule From Its Pieces? (biology, rung 6: fractions, squares). Techniques: map, band, flight,
   mass-list, pair-score, wheel. Numbers only from the page: a! · b! placings (A 2 pieces, B 2: four); a cross of two three-band
   plants gives 1/4 two-band, 1/2 three-band, 1/4 one-band; known ion 400 at 20 millionths of a second, unknown at 30: 400 · 9/4 = 900;
   a piece weighs its units plus 18 for the end water and 1 for the charge; pair score = sum × 10 ÷ units, line at 40 (10 units, sums
   53 and 21); unit k stands at 100(k − 1) degrees less whole turns. Other known ions and chain lengths are stated cases.
   All techniques linked; the map's mirror and the band technique's crossing-out work on lists, not amounts. */
//@nl
const W_r06bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const fct_r06bio2=n=>{ let f=1; for(let i=2;i<=n;i++) f*=i; return f; };
/* map: enzyme A alone gives a pieces and B gives b, all of different lengths: a! · b! placings to check */
nl('6·bio2.placings',{cite:'the map technique',mk:()=>({b:pick([2,2,3])}),
  say:(p,x,nm)=>'one enzyme alone cuts a piece of DNA into '+nm+' pieces and a second alone into '+p.b+', every length different; give how many placings of the cut sites must be worked out to build the cut map',
  f:(x,p)=>{ const a=wh(x); return a&&a>=2&&a<=5?Q(fct_r06bio2(a)*fct_r06bio2(p.b)):null; },
  w:(x,p)=>{ const a=wh(x); return W_r06bio2(Q(fct_r06bio2(a)*fct_r06bio2(p.b)),[['the pieces are multiplied, not their arrangements',a*p.b],['the two counts of arrangements are added, not multiplied',fct_r06bio2(a)+fct_r06bio2(p.b)],['all the pieces are arranged as one row',fct_r06bio2(a+p.b)],['only the first enzyme’s arrangements are counted',fct_r06bio2(a)]]); },
  ln:(x,p,r)=>qs(x)+'! · '+p.b+'! = '+fct_r06bio2(wh(x))+' · '+fct_r06bio2(p.b)+' = '+r});
/* band: offspring of two plants that each show three bands, a quarter two-band, a half three-band, a quarter one-band */
nl('6·bio2.bands',{cite:'the band technique',mk:()=>pick([{k:'three',s:Q(1,2)},{k:'two',s:Q(1,4)},{k:'one',s:Q(1,4)}]),
  say:(p,x,nm)=>'two plants that each show three bands, one form with the cut site and one without, are crossed and give '+nm+' offspring; give how many are expected to show '+p.k+' band'+(p.k==='one'?'':'s'),
  f:(x,p)=>{ const n=wh(x); return n&&n>=4&&n%4===0&&n<=400?qm(x,p.s):null; },
  w:(x,p)=>{ const n=wh(x); return W_r06bio2(qm(x,p.s),[[p.k==='three'?'the three-band share is taken as a quarter, like the others':'the share of three-band offspring, a half, is used',p.k==='three'?Q(n,4):Q(n,2)],['the three kinds are taken as equal shares',Q(n,3)],['the offspring that show the band pattern are counted as the rest',qm(x,qa(Q(1),qm(p.s,Q(-1))))],['every offspring is taken to show the parents’ pattern',p.k==='three'?n:null]]); },
  ln:(x,p,r)=>qs(x)+' · '+qs(p.s)+' = '+r});
/* wheel: unit k of a spiral chain stands 100(k − 1) degrees round, less every whole turn of 360 */
nl('6·bio2.wheel',{cite:'the wheel technique',mk:()=>({}),
  say:(p,x,nm)=>'in a spiral chain each unit stands 100 degrees round from the one before, unit 1 at 0; give where unit '+nm+' stands, in degrees, less every whole turn',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=18?Q((100*(k-1))%360):null; },
  w:x=>{ const k=wh(x), r=(100*(k-1))%360; return W_r06bio2(Q(r),[['the units are counted from 1, so unit 1 is put at 100',(100*k)%360],['the whole turns are not taken off',100*(k-1)],['the angle is read the other way round the wheel',360-r],['each unit is put 10 degrees round, not 100',10*(k-1)]]); },
  ln:(x,p,r)=>'100 · ('+qs(x)+' − 1) = '+(100*(wh(x)-1))+', less whole turns of 360: '+r});
/* pair-score: the sum of neighbouring pairs' weights, times 10, over the number of units */
nl('6·bio2.score',{cite:'the pair-score technique',mk:()=>({L:pick([10,10,5,8,12,20])}),
  say:(p,x,nm)=>'a protein chain '+p.L+' units long has neighbouring-pair weights from the table adding to '+nm+'; give its pair score',
  f:(x,p)=>{ const s=wh(x); return s&&s>=1&&s<=400?qd(qm(x,Q(10)),Q(p.L)):null; },
  w:(x,p)=>W_r06bio2(qd(qm(x,Q(10)),Q(p.L)),[['the sum is used without scaling by the length',x],['the sum is divided by the '+(p.L-1)+' pairs, not the '+p.L+' units',qd(qm(x,Q(10)),Q(p.L-1))],['the ten is left out',qd(x,Q(p.L))],['the sum is multiplied by the length',qd(qm(x,Q(p.L)),Q(10))]]),
  ln:(x,p,r)=>qs(x)+' · 10 ÷ '+p.L+' = '+r});
/* mass-list: a piece weighs its units' masses plus 18 for the end water and 1 for the charge */
nl('6·bio2.piece',{cite:'the mass-list technique',mk:()=>({}),
  say:(p,x,nm)=>'the units of a protein piece cut by the enzyme add to '+nm+' in mass; give the mass the flight machine reads for it, with the end water and the charge',
  f:x=>{ const s=wh(x); return s&&s>=100&&s<=980?Q(s+19):null; },
  w:x=>W_r06bio2(qa(x,Q(19)),[['the charge is forgotten',qa(x,Q(18))],['the end water is forgotten',qa(x,Q(1))],['the end water is counted at each end',qa(x,Q(37))]]),
  ln:(x,p,r)=>qs(x)+' + 18 + 1 = '+r});
sd('6·bio2.counts','6·bio2','pieces, offspring, units and pair sums',()=>pick([pick([2,3,4]),pick([8,12,16,20,40,100]),pick([4,5,8,11,12,15,18]),pick([21,53,40,30,60]),pick([357,372,470,568,594])]));
//@st
const V_r06bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* flight: microseconds of flight to mass units, mass = known mass × (time ÷ known time)²; the way back needs a root, so not walked back */
T('6·bio2.flight','6·bio2','microseconds','mass units','the flight technique',
  (q,c)=>{ const m=pk([[400,20],[400,20],[100,10],[900,30],[1600,40],[200,20]].filter(([M,t])=>{ const r=qd(q.v,Q(t)), v=qm(Q(M),qm(r,r)); return nice(v)&&v.q===1&&qf(r)>=0.25&&qf(r)<=6; })); return m?{M:m[0],t:m[1]}:null; },
  p=>'that is the flight time of an ion with one charge down the tube of a flight machine set with an ion of mass '+p.M+' that flies in '+p.t+' microseconds; for ions of one charge the mass goes with the square of the time: find the ion’s mass in mass units',
  (p,x)=>{ const r=qd(x,Q(p.t)); return qm(Q(p.M),qm(r,r)); },
  (p,x)=>{ const r=qd(x,Q(p.t)); return V_r06bio2(qm(Q(p.M),qm(r,r)),[[qm(Q(p.M),r),'twice the time is taken as twice the mass'],[qd(Q(p.M),qm(r,r)),'the ratio of times is put the wrong way up'],[qm(r,r),'the known mass is left out'],[qm(Q(p.M),qm(r,Q(2))),'the ratio is doubled, not squared']]); });
//@src
S('6·bio2.s_flight','6·bio2','microseconds','a protein piece’s flight time',()=>{ const n=pk([10,15,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' times a protein piece down a flight machine’s tube at '+AT()+': it takes '+n+' microseconds.'}; });
