/* 17·chme6 How Fast Can Current Lay Down Copper, Zinc or a Light Metal? (chemical engineering, rung 17). Techniques: winning,
   refining, push, feed-limit, anodising, melt, stack. Numbers only from the page: 96,500 coulombs a mole of electrons (26.8 Ah);
   copper 63.5 g a mole, two electrons an atom; sodium 23, one electron; chlorine 35.5; laying shares 0.92 (copper won), 0.95
   (refined), nine tenths (zinc), 0.9 (sodium), selectivity 0.88; cell volts 2.0 winning, 0.3 refining, 3.4 zinc, 7 sodium, 3.8 a
   stack cell; anodes 0.15% nickel, bleed held at 15 g a litre; oxide 102 g a formula, six electrons, a third dissolved; b = 0.118 V
   a tenfold; tankhouses run at a third to a half of the feed limit, a thinner still layer raising it in proportion; 24 cells in a
   stack. Other strengths, layers and counts are cases.
   No link: the push for a doubling (0.118 log 2) and the push at any ratio not a power of ten are not exact; the feed limit itself
   (nFDc/δ) is never a clean figure from the page's values. */
//@nl
const W_r17chme6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* push: a current raised a power of ten over the exchange current costs 118 millivolts for each tenfold */
nl('17·chme6.tenfold',{cite:'the push technique',mk:()=>({}),
  say:(p,x,nm)=>'a plate reaction under a large push carries 10 to the power '+nm+' times its exchange current, and each tenfold of current costs a push of 118 millivolts at a share of one half; give the push, in millivolts',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=8?Q(118*k):null; },
  w:x=>{ const k=wh(x); return W_r17chme6(Q(118*k),[['the push is taken as one tenfold’s worth whatever the current',118],['the tenfolds are counted one too many, from the digits of the number',118*(k+1)],['the share of one half is left out of b, so a tenfold is taken to cost ln 10 ÷ 38.9, about 59',59*k],['each tenfold is taken to cost 36 millivolts, the push for a doubling',36*k]]); },
  ln:(x,p,r)=>'log₁₀ of 10^'+qs(x)+' = '+qs(x)+' tenfolds; '+qs(x)+' × 118 = '+r});
/* feed-limit: the most current is nFDc/δ, so thinning the still layer k times raises the limit k times */
nl('17·chme6.thin',{cite:'the feed-limit technique',mk:()=>({k:pick([2,3,4]),s:pick([[3,10],[1,5],[2,5]])}),
  say:(p,x,nm)=>'a cathode’s feed limit is '+nm+' amps a square metre with a still layer '+qs(Q(p.s[0],p.s[1]))+' mm thick; stirring thins the layer to '+qs(Q(p.s[0],p.s[1]*p.k))+' mm: give the new feed limit, in amps a square metre',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(250))?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17chme6(qm(x,Q(p.k)),[['the limit is taken to fall with a thinner layer',qd(x,Q(p.k))],['the limit is taken to grow as the square of the thinning',qm(x,Q(p.k*p.k))],['the thinning is added, not multiplied',qa(x,Q(p.k))],['the layer is taken not to matter, only the strength',x]]),
  ln:(x,p,r)=>'i_L goes as 1/δ: '+qs(x)+' × '+p.k+' = '+r});
/* feed-limit: a tankhouse runs at a share of the feed limit, a third to a half */
nl('17·chme6.run',{cite:'the feed-limit technique',mk:()=>({s:pick([[1,3],[1,2],[2,5]])}),
  say:(p,x,nm)=>'a cathode’s feed limit is '+nm+' amps a square metre, and the tankhouse keeps its current at '+qs(Q(p.s[0],p.s[1]))+' of the limit so the copper lays down as a dense sheet: give that current, in amps a square metre',
  f:(x,p)=>qpos(x)&&x.q<=3&&qlt(x,Q(1000))?qm(x,Q(p.s[0],p.s[1])):null,
  w:(x,p)=>W_r17chme6(qm(x,Q(p.s[0],p.s[1])),[['the current is run at the limit itself',x],['the share is taken off the limit, not taken of it',qm(x,Q(p.s[1]-p.s[0],p.s[1]))],['the limit is divided by the share',qd(x,Q(p.s[0],p.s[1]))],['three quarters of the limit is taken as safe',qm(x,Q(3,4))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(p.s[0],p.s[1]))+' = '+r});
/* stack: two-faced plates put the cells in a row, so their voltages add */
nl('17·chme6.stack',{cite:'the stack technique',mk:()=>({v:pick([Q(19,5),Q(3),Q(4),Q(7,2)])}),
  say:(p,x,nm)=>'a stack of two-faced plates holds '+nm+' cells in a row, each needing '+qs(p.v)+' volts: give the voltage across the whole stack',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=200?qm(x,p.v):null; },
  w:(x,p)=>W_r17chme6(qm(x,p.v),[['the stack is taken to run at one cell’s voltage, as plates side by side do',p.v],['the cell voltage is divided among the cells',qd(p.v,x)],['the plates are counted, one more than the cells',qm(qa(x,Q(1)),p.v)],['the voltages are added once per cell but the cell count is halved, two faces a plate',qm(qd(x,Q(2)),p.v)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.v)+' = '+r});
sd('17·chme6.counts','17·chme6','cells, ratios and limits',()=>pick([1,2,3,4,5,6,7,24,12,20,30,300,405,600]));
//@st
const SI_r17chme6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme6=v=>nice(v)&&v.p<=99999*v.q&&SI_r17chme6(v);
const V_r17chme6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme6(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* winning: moles of electrons to coulombs, 96,500 a mole (26.8 amp hours) */
T('17·chme6.charge','17·chme6','moles of electrons','coulombs','the winning technique',
  q=>{ const v=qm(q.v,Q(96500)); return qf(q.v)<=1&&OK_r17chme6(v)&&V_r17chme6(v,[[qd(q.v,Q(96500)),''],[qm(q.v,Q(965)),''],[qm(q.v,Q(9650)),''],[qm(q.v,Q(96500,2)),''],[qm(q.v,Q(268,10)),'']]).length>=3?{}:null; },
  ()=>'those are the moles of electrons a winning cell must pass, and every mole of electrons is 96,500 coulombs, the 26.8 amp hours of a mole: find the charge, in coulombs',
  (p,x)=>qm(x,Q(96500)),
  (p,x)=>V_r17chme6(qm(x,Q(96500)),[[qd(x,Q(96500)),'the moles are divided by the charge per mole'],[qm(x,Q(965)),'the charge per mole is read as 965'],[qm(x,Q(96500,2)),'the charge is halved for the two electrons a copper atom takes, though the moles are already of electrons'],[qm(x,Q(9650)),'a nought is dropped from 96,500'],[qm(x,Q(268,10)),'the amp hours of a mole are taken as coulombs']]));
/* winning: moles of electrons to grams of metal laid at full share, the metal's grams a mole over its electrons an atom */
T('17·chme6.metal','17·chme6','moles of electrons','grams','the winning technique',
  q=>{ if(!(qf(q.v)<=4000)) return null; const m=pk([['copper',Q(127,2),2],['sodium',Q(23),1]].filter(m=>OK_r17chme6(qd(qm(q.v,m[1]),Q(m[2]))))); return m?{s:m[0],M:m[1],n:m[2]}:null; },
  p=>'those are the moles of electrons that lay down '+p.s+', '+qs(p.M)+' grams a mole, '+(p.n===1?'one electron':p.n+' electrons')+' to each atom, every electron going to metal: find the metal laid, in grams',
  (p,x)=>qd(qm(x,p.M),Q(p.n)),
  (p,x)=>V_r17chme6(qd(qm(x,p.M),Q(p.n)),[[qm(x,p.M),p.n===1?'':'each electron is taken to lay a whole atom'],[qm(qm(x,p.M),Q(p.n===1?2:p.n)),'the moles of electrons are multiplied by the electrons an atom, not divided'],[qd(x,p.M),'the moles are divided by the grams a mole'],[qm(x,p.n===1?Q(127,4):Q(23)),'the other metal’s grams for each electron are used'],[qd(qm(x,p.M),Q(p.n*10)),'a tenth is lost to a misplaced point']].filter(a=>a[1])));
/* winning: grams the charge could lay to grams laid, times the laying share */
T('17·chme6.lay','17·chme6','grams','grams','the winning technique',
  q=>{ if(!(qf(q.v)<=900000)) return null; const s=pk([[Q(23,25),'a copper winning cell'],[Q(19,20),'a copper refining cell'],[Q(9,10),'a zinc winning cell'],[Q(9,10),'a sodium cell']].filter(s=>OK_r17chme6(qm(q.v,s[0]))&&V_r17chme6(qm(q.v,s[0]),[[q.v,''],[qd(q.v,s[0]),''],[qm(q.v,qa(Q(1),qn(s[0]))),''],[qm(q.v,qm(s[0],s[0])),'']]).length>=3)); return s?{k:s[0],c:s[1]}:null; },
  p=>'that is the metal the charge passed by '+p.c+' could lay if every electron went to metal, and the cell’s laying share is '+qs(p.k)+', the rest of the charge making gas: find the metal laid, in grams',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme6(qm(x,p.k),[[x,'the laying share is left out'],[qd(x,p.k),'the metal is divided by the share, as the energy a tonne is'],[qm(x,qa(Q(1),qn(p.k))),'the share lost to gas is given'],[qm(x,qm(p.k,p.k)),'the share is used twice']]));
/* winning: coulombs to joules, times the cell voltage (winning 2.0, refining 0.3, zinc 3.4, sodium 7) */
T('17·chme6.energy','17·chme6','coulombs','joules','the winning technique',
  q=>{ const c=pk([[Q(2),'a copper winning cell, which splits water'],[Q(3,10),'a copper refining cell, which only moves metal across'],[Q(17,5),'a zinc winning cell'],[Q(7),'a sodium cell on melted salt']].filter(c=>OK_r17chme6(qm(q.v,c[0]))&&V_r17chme6(qm(q.v,c[0]),[[q.v,''],[qd(q.v,c[0]),''],[qm(q.v,Q(2)),''],[qm(q.v,Q(3,10)),''],[qm(q.v,Q(10))]]).length>=2)); return c?{v:c[0],c:c[1]}:null; },
  p=>'that is the charge passed through '+p.c+', at '+qs(p.v)+' volts across the cell: find the energy, the charge times the cell voltage, in joules',
  (p,x)=>qm(x,p.v),
  (p,x)=>V_r17chme6(qm(x,p.v),[[qd(x,p.v),'the charge is divided by the voltage'],[x,'the voltage is left out'],[qe(p.v,Q(2))?qm(x,Q(3,10)):qm(x,Q(2)),qe(p.v,Q(2))?'the refining cell’s few tenths of a volt are used':'the two volts of a copper winning cell are used'],[qm(x,qm(p.v,Q(10))),'the volts are read ten times too big']]));
/* refining: tonnes of anode dissolved a day to kilograms of nickel gathering in the liquor, at 0.15% nickel */
T('17·chme6.nickel','17·chme6','tonnes','kilograms','the refining technique',
  q=>{ const v=qm(q.v,Q(3,2)); return qf(q.v)<=5000&&OK_r17chme6(v)?{}:null; },
  ()=>'that is the copper anode dissolved in a refinery each day, carrying 0.15% nickel, which dissolves but is not laid down: find the nickel gathering in the liquor each day, in kilograms',
  (p,x)=>qm(x,Q(3,2)),
  (p,x)=>V_r17chme6(qm(x,Q(3,2)),[[qm(x,Q(15)),'0.15% is read as 1.5%'],[qm(x,Q(150)),'0.15% is read as 0.15 of the whole'],[qm(x,Q(3,2000)),'the tonnes are left as tonnes'],[qd(x,Q(3,2)),'the anode is divided by the share']]));
/* refining: kilograms of a base metal dissolved a day to the cubic metres of liquor bled off, at the strength allowed */
T('17·chme6.bleed','17·chme6','kilograms','cubic metres','the refining technique',
  q=>{ if(!(qf(q.v)<=20000)) return null; const s=pk([15,10,20,12,5].filter(s=>OK_r17chme6(qd(q.v,Q(s))))); return s?{s}:null; },
  p=>'that is the nickel that dissolves into a refinery’s liquor each day and is not laid down; to hold it steady at '+p.s+' grams a litre, a bleed takes out each day what dissolves, a gram a litre being a kilogram a cubic metre: find the bleed, in cubic metres a day',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>V_r17chme6(qd(x,Q(p.s)),[[qm(x,Q(p.s)),'the nickel is multiplied by the strength'],[qd(x,Q(p.s*1000)),'grams a litre are taken as kilograms a litre'],[qd(x,Q(2*p.s)),'the strength is doubled, as if the bleed were to halve it'],[x,'one cubic metre is bled for each kilogram']]));
/* anodising: moles of electrons to grams of oxide, six electrons for each formula of 102 grams */
T('17·chme6.oxide','17·chme6','moles of electrons','grams','the anodising technique',
  q=>{ const v=qm(q.v,Q(17)); return qf(q.v)<=3000&&OK_r17chme6(v)&&V_r17chme6(v,[[qm(q.v,Q(102)),''],[qm(q.v,Q(34)),''],[qd(q.v,Q(17)),''],[qm(q.v,Q(51)),'']]).length>=3?{}:null; },
  ()=>'those are the moles of electrons passed by aluminium frames as the anode in a cooled acid; each formula of oxide grown, 102 grams, takes six electrons: find the oxide made, in grams, before the acid dissolves any',
  (p,x)=>qm(x,Q(17)),
  (p,x)=>V_r17chme6(qm(x,Q(17)),[[qm(x,Q(102)),'the six electrons a formula are forgotten'],[qm(x,Q(34)),'three electrons are taken for a formula holding two aluminium atoms'],[qd(x,Q(17)),'the moles are divided by the grams for each electron'],[qm(x,Q(51)),'two electrons a formula are used']]));
/* anodising: the skin the charge alone would grow to the skin kept, a third being dissolved by the acid */
T('17·chme6.skin','17·chme6','micrometres','micrometres','the anodising technique',
  q=>{ const v=qm(q.v,Q(2,3)); return qf(q.v)<=300&&OK_r17chme6(v)&&V_r17chme6(v,[[q.v,''],[qm(q.v,Q(1,3)),''],[qm(q.v,Q(3,2)),''],[qm(q.v,Q(4,3)),'']]).length>=3?{}:null; },
  ()=>'that is the oxide skin the charge alone would grow on anodised aluminium if none dissolved, and the acid that keeps the pores open dissolves about a third of it: find the skin left, in micrometres',
  (p,x)=>qm(x,Q(2,3)),
  (p,x)=>V_r17chme6(qm(x,Q(2,3)),[[x,'the skin is taken from the charge alone'],[qm(x,Q(1,3)),'the dissolved third is given, not the skin kept'],[qm(x,Q(3,2)),'the skin is divided by two thirds'],[qm(x,Q(4,3)),'the third is added, as if the pores swelled']]));
/* melt: moles of sodium laid down to grams of chlorine at the anode, one chlorine atom of 35.5 g for each */
T('17·chme6.chlor','17·chme6','moles','grams','the melt technique',
  q=>{ const v=qm(q.v,Q(71,2)); return qf(q.v)<=20000&&OK_r17chme6(v)&&V_r17chme6(v,[[qm(q.v,Q(71)),''],[qm(q.v,Q(23)),''],[qm(q.v,Q(71,4)),''],[qd(q.v,Q(71,2)),'']]).length>=3?{}:null; },
  ()=>'those are the moles of sodium a melted-salt cell lays at its cathode; for each sodium atom one chlorine atom, 35.5 grams a mole, leaves the salt at the anode: find the chlorine made, in grams',
  (p,x)=>qm(x,Q(71,2)),
  (p,x)=>V_r17chme6(qm(x,Q(71,2)),[[qm(x,Q(71)),'a chlorine molecule of two atoms is counted for each sodium'],[qm(x,Q(23)),'sodium’s 23 grams a mole are used'],[qm(x,Q(71,4)),'a chlorine molecule is counted for each sodium but then halved twice'],[qd(x,Q(71,2)),'the moles are divided by the grams a mole']]));
//@src
S('17·chme6.s_anode','17·chme6','tonnes','anodes dissolved in a refinery',()=>{ const n=pk([100,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' reads the day’s log at a copper refinery at '+AT()+': '+n+' tonnes of anode dissolved.'}; });
S('17·chme6.s_charge','17·chme6','coulombs','charge through a cell',()=>{ const n=pk([9650,19300,48250,96500,38600]), w=pk(WHO); return {v:Q(n),story:w+' reads the charge meter on a small test cell at '+AT()+': '+n.toLocaleString('en-US')+' coulombs have passed.'}; });
S('17·chme6.s_frame','17·chme6','moles of electrons','charge through a small cell',()=>{ const n=pk([Q(1),Q(1),Q(1,5),Q(1,10),Q(1,2),Q(2),Q(3),Q(6)]), w=pk(WHO); return {v:n,story:w+' works out from a meter at '+AT()+' that '+qs(n)+' '+(qe(n,Q(1))?'mole':'moles')+' of electrons have passed through one small cell.'}; });
