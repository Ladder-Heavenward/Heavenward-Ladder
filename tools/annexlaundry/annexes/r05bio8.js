/* 5·bio8 How Do You Keep the Books on a Cell’s Chemistry? (biology, rung 5: whole numbers only). Techniques: ledger, backwards,
   carbon-column, ferry, nitrogen, fat-chain, loss-chain. Numbers only from the page: the sugar route nets 2 tokens; the muscle to liver
   loop loses 4 tokens a turn (+2 − 6); the seed shortcut makes one four-carbon piece from two two-carbon pieces; one glucose burned
   earns 32 tokens by the heart’s ferry and 30 by the leg’s (older books 38 and 36); protein about 16% nitrogen, nitrogen 14 grams a mole,
   two nitrogens to a urea of 60 grams a mole, four tokens a turn of the disposal wheel; a chain of 2n carbons gives n pieces in n − 1 cuts,
   each cut’s carriers worth 2.5 + 1.5 = 4 tokens, each piece 10 tokens round the wheel, starting costs 2; building costs one token to
   ferry each piece out and one for each piece after the first; 8 photons a carbon fixed.
   No link: the loss-chain technique multiplies fractions, which wait past this rung (only its photon count is linked). */
//@nl
const W3_r05bio8=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<0||v>99999||v===wh(r)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
const EV_r05bio8=x=>{ const n=wh(x); return n&&n>0&&n%2===0&&n>=4&&n<=30?n/2:null; };
/* fat-chain: a chain of 2n carbons is cut into n two-carbon pieces in n − 1 cuts */
nl('5·bio8.cuts',{cite:'the fat-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a fat chain of '+nm+' carbons is cut two carbons at a time, and the last cut leaves two pieces at once; give how many cuts it takes',
  f:x=>{ const n=EV_r05bio8(x); return n?Q(n-1):null; },
  w:x=>{ const n=EV_r05bio8(x); return W3_r05bio8(Q(n-1),[['one cut is counted for every two-carbon piece',n],['every join between two carbons is taken to be cut',2*n-1],['the carbons are counted, not the cuts',2*n],['a cut is added for the end piece',n+1]]); },
  ln:(x,p,r)=>qs(x)+' carbons make '+(wh(x)/2)+' pieces; cuts = '+(wh(x)/2)+' − 1 = '+r});
/* fat-chain: the tokens a chain yields, the cuts' carriers plus the pieces round the wheel less the start */
nl('5·bio8.fat',{cite:'the fat-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a fat chain of '+nm+' carbons is cut two carbons at a time; each cut loads carriers worth 4 tokens together, each two-carbon piece yields 10 tokens round the wheel, and starting the chain costs 2 tokens: give the tokens it yields',
  f:x=>{ const n=EV_r05bio8(x); return n?Q(4*(n-1)+10*n-2):null; },
  w:x=>{ const n=EV_r05bio8(x); return W3_r05bio8(Q(14*n-6),[['a cut is counted for every piece, though the last cut leaves two',14*n-2],['the cost of starting the chain is left out',14*n-4],['the carriers loaded by cutting are forgotten',10*n-2],['the start cost is added, not taken away',14*n-2]]); },
  ln:(x,p,r)=>{ const n=wh(x)/2; return (n-1)+' cuts · 4 + '+n+' pieces · 10 − 2 = '+(4*(n-1))+' + '+(10*n)+' − 2 = '+r; }});
/* fat-chain: building a chain costs one token to ferry each piece out and one for each piece added after the first */
nl('5·bio8.build',{cite:'the fat-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell builds a fat chain of '+nm+' carbons from two-carbon pieces, paying one token to ferry each piece out to where fat is built and one more for each piece added after the first; give the tokens it pays',
  f:x=>{ const n=EV_r05bio8(x); return n?Q(2*n-1):null; },
  w:x=>{ const n=EV_r05bio8(x); return W3_r05bio8(Q(2*n-1),[['only the ferrying is counted',n],['the first piece is taken to be added too',2*n],['only the pieces added are counted',n-1],['a token is counted for every carbon',2*n+1]]); },
  ln:(x,p,r)=>{ const n=wh(x)/2; return n+' pieces ferried + '+(n-1)+' added = '+r; }});
/* ferry: glucose burned all the way to CO₂, 32 tokens each by the heart's ferry, 30 by the leg's */
nl('5·bio8.burn',{cite:'the ferry technique',mk:()=>pick([{w:'heart',k:32,o:30,old:38},{w:'leg muscle',k:30,o:32,old:36}]),
  say:(p,x,nm)=>'cells of the '+p.w+' burn '+nm+' glucose all the way to CO₂, and their ferry brings the sugar route’s loads in so that each glucose earns '+p.k+' tokens; give the tokens earned',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=2000?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio8(Q(n*p.k),[['the other ferry’s total is used',n*p.o],['the older worths of the carriers are used',n*p.old],['only the sugar route’s 2 tokens are counted',n*2]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r});
/* backwards: one turn of the muscle to liver loop, +2 in the muscle and −6 in the liver, loses 4 tokens */
nl('5·bio8.loop',{cite:'the backwards technique',mk:()=>({}),
  say:(p,x,nm)=>'a glucose goes round the loop between muscle and liver '+nm+' times; each turn the muscle makes 2 tokens splitting it to lactate and the liver spends 6 building it back: give the tokens lost',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=5000?Q(4*n):null; },
  w:x=>{ const n=wh(x); return W3_r05bio8(Q(4*n),[['the way back is taken to cost what the way forwards made',0],['only the liver’s cost is counted',6*n],['the muscle’s 2 are added to the liver’s 6',8*n],['the way back is taken to cost 2, so a turn loses 2 more than it makes',2*n]]); },
  ln:(x,p,r)=>'(6 − 2) · '+qs(x)+' = '+r});
/* carbon-column: the seed's shortcut makes one four-carbon piece from two two-carbon pieces, losing no carbon */
nl('5·bio8.seed',{cite:'the carbon-column technique',mk:()=>({}),
  say:(p,x,nm)=>'a sprouting seed has '+nm+' two-carbon pieces from its oil, and its shortcut joins two two-carbon pieces into one four-carbon piece without losing carbon; give how many four-carbon pieces it can make for new sugar',
  f:x=>{ const n=wh(x); return n&&n>0&&n%2===0&&n<=20000?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W3_r05bio8(Q(n/2),[['each piece is fed round the wheel, which sends its two carbons off as CO₂',0],['one four-carbon piece is taken for each two-carbon piece',n],['the carbons are counted, not the pieces',2*n]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* loss-chain: four hydrogens a carbon, two photons each, one at each light station */
nl('5·bio8.photons',{cite:'the loss-chain technique',mk:()=>({}),
  say:(p,x,nm)=>'a leaf fixes '+nm+' carbons from CO₂ into sugar; each carbon needs four hydrogens’ worth loaded onto carriers, and each of the four needs two photons, one at each of two light stations: give the photons needed',
  f:x=>{ const n=wh(x); return n&&n>0&&n<=5000?Q(8*n):null; },
  w:x=>{ const n=wh(x); return W3_r05bio8(Q(8*n),[['one photon is counted for each hydrogen',4*n],['two photons are counted for each carbon, one at each station',2*n],['the 48 photons of a whole glucose are taken for each carbon',48*n]]); },
  ln:(x,p,r)=>'4 · 2 · '+qs(x)+' = '+r});
sd('5·bio8.counts','5·bio8','carbons in fat chains, glucoses and turns',()=>pick([pick([12,14,16,18,20,22]),pick([1,2,3,4,5,6,10])]));
//@st
const V3_r05bio8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* nitrogen: grams of protein to grams of nitrogen, about 16 in every 100 by mass */
T('5·bio8.nitro','5·bio8','grams','grams','the nitrogen technique',
  (q,c)=>q.v.q===1&&q.v.p%25===0&&q.v.p<=20000?{}:null,
  ()=>'that is protein eaten in a day, and protein is about 16 parts in every 100 nitrogen by mass: find the nitrogen it brings, in grams',
  (p,x)=>qm(x,Q(16,100)),
  (p,x)=>V3_r05bio8(qm(x,Q(16,100)),[[x,'the protein is taken to be all nitrogen'],[qm(x,Q(84,100)),'the part that is not nitrogen is given'],[qm(x,Q(16,10)),'16 in every 100 is read as 16 in every 10']]));
/* nitrogen: grams of nitrogen to moles of urea, 14 grams a mole of nitrogen and two nitrogens a urea */
T('5·bio8.urea','5·bio8','grams','moles','the nitrogen technique',
  (q,c)=>q.v.q===1&&q.v.p%28===0&&q.v.p<=20000?{}:null,
  ()=>'that is nitrogen leaving the body; at 14 grams a mole of nitrogen, each turn of the disposal wheel sends out two nitrogens as one urea: find the urea made, in moles',
  (p,x)=>qd(x,Q(28)),
  (p,x)=>V3_r05bio8(qd(x,Q(28)),[[qd(x,Q(14)),'each nitrogen is taken to make a urea of its own'],[qm(qd(x,Q(28)),Q(60)),'the urea’s grams are given, not its moles'],[qm(qd(x,Q(28)),Q(4)),'the tokens spent are given, not the urea'],[qd(x,Q(56)),'the two nitrogens a turn are counted twice']]));
/* nitrogen: moles of urea to moles of tokens spent, four a turn */
T('5·bio8.bill','5·bio8','moles','moles','the nitrogen technique',
  (q,c)=>q.v.q===1&&q.v.p<=20000?{}:null,
  ()=>'that is urea made by the disposal wheel, one urea a turn; each turn spends three ATP, one of them down two steps, so the ledger counts four tokens a turn: find the tokens spent, in moles',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V3_r05bio8(qm(x,Q(4)),[[qm(x,Q(3)),'the three ATP are counted, not the four tokens'],[qm(x,Q(2)),'one token is counted for each nitrogen'],[x,'one token is counted a turn']]));
/* nitrogen: moles of urea to grams, CO(NH₂)₂ at 12 + 16 + 2 · 14 + 4 = 60 grams a mole */
T('5·bio8.ureag','5·bio8','moles','grams','the nitrogen technique',
  (q,c)=>q.v.q===1&&q.v.p<=1500?{}:null,
  ()=>'that is urea, CO(NH₂)₂, sent out by the disposal wheel, and a mole of it weighs 12 + 16 + 2 · 14 + 4 = 60 grams: find its mass in grams',
  (p,x)=>qm(x,Q(60)),
  (p,x)=>V3_r05bio8(qm(x,Q(60)),[[qm(x,Q(56)),'the four hydrogens are left out'],[qm(x,Q(28)),'only the nitrogen is weighed'],[qm(x,Q(44)),'one NH₂ is counted, not two']]));
//@src
S('5·bio8.s_meal','5·bio8','grams','protein eaten in a day',()=>{ const n=pk([175,200,350,525,700,875]), w=pk(WHO); return {v:Q(n),story:w+' eats steak and beans at '+AT()+' and takes in '+n+' grams of protein in the day.'}; });
