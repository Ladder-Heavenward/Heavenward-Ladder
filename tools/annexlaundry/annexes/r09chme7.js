/* 9·chme7 How Is a Column Drawn When the Feed Is Hot, Cold or Many-Sided? (chemical engineering). Techniques: working-line,
   falling-share, feed-line, heat-chart, key. Numbers only from the page: feed 100 kmol an hour; 100 back and 50 taken off, so 150 of
   vapour (step 2/3); a cold feed 40 degrees below boiling, warming about 0.16 MJ a kmol a degree and boiling about 32 MJ a kmol,
   q = 1.2, 20 kmol more vapour, 640 MJ more at the reboiler; feed-line step q/(q − 1); mixing 1 kmol at 10 MJ with 3 at 30 gives 25;
   keys sent 98% to their own end. Other reflux ratios, cold spans and key shares are cases.
   No new unit: the page's flows in kmol an hour are dealt as the moles a column passes in one hour (a pilot column, so the amounts stay
   small), and the cold feed's extra reboiler heat as kilojoules of heat in that hour (0.16 MJ a kmol a degree is 0.16 kJ a mole a degree).
   No station on the heat chart (its net point needs a heat per kmol, a unit that would lead nowhere): number link only. */
//@nl
const W3_r09chme7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* falling-share: a liquid feed d degrees below its boiling point has q = 1 + 0.16d/32 = 1 + d/200 */
nl('9·chme7.q',{cite:'the falling-share technique',mk:()=>({}),
  say:(p,x,nm)=>'a liquid feed comes to its column '+nm+' degrees below its boiling point; warming a kmol takes about 0.16 MJ for each degree and boiling a kmol about 32 MJ: give its falling share',
  f:x=>qpos(x)&&qlt(x,Q(400))?qa(Q(1),qm(x,Q(1,200))):null,
  w:x=>W3_r09chme7(qa(Q(1),qm(x,Q(1,200))),[['the 1 for the feed itself falling is left off',qm(x,Q(1,200))],['the heat to warm it is not divided by the heat to boil',qa(Q(1),qm(x,Q(4,25)))],['the cold is taken to lessen the share below 1',qlt(x,Q(200))?qsub(Q(1),qm(x,Q(1,200))):null],['the degrees are divided by 32 alone, the 0.16 left out',qa(Q(1),qm(x,Q(1,32)))]]),
  ln:(x,p,r)=>'q = 1 + 0.16 × '+qs(x)+' ÷ 32 = '+r});
/* working-line: liquid returned R times the product, vapour R + 1 times; the upper line's step is R/(R + 1) */
nl('9·chme7.step',{cite:'the working-line technique',mk:()=>({}),
  say:(p,x,nm)=>'the liquid sent back down from a column’s top is '+nm+' times the top product taken off, and the vapour rising is the two together; give the step of the upper working line, liquid over vapour',
  f:x=>qpos(x)?qd(x,qa(x,Q(1))):null,
  w:x=>W3_r09chme7(qd(x,qa(x,Q(1))),[['the step is turned upside down, vapour over liquid',qd(qa(x,Q(1)),x)],['the returned liquid is set over the product, not the vapour',x],['the product is set over the vapour',qi(qa(x,Q(1)))],['the vapour is taken as the product alone',qd(x,qa(x,Q(2)))]]),
  ln:(x,p,r)=>'step = L ÷ V = '+qs(x)+' ÷ ('+qs(x)+' + 1) = '+r});
/* feed-line: step q/(q − 1), here for a cold feed, q above 1 */
nl('9·chme7.feed',{cite:'the feed-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a cold feed has falling share '+nm+', more than 1; give the step of its feed line, q over q less 1',
  f:x=>qlt(Q(1),x)?qd(x,qsub(x,Q(1))):null,
  w:x=>W3_r09chme7(qd(x,qsub(x,Q(1))),[['the step is turned upside down',qd(qsub(x,Q(1)),x)],['the falling share is taken as the step',x],['the q on top is left out',qi(qsub(x,Q(1)))],['q over q plus 1 is used',qd(x,qa(x,Q(1)))]]),
  ln:(x,p,r)=>'step = q ÷ (q − 1) = '+qs(x)+' ÷ '+qs(qsub(x,Q(1)))+' = '+r});
/* heat-chart: a mixture lies on the line between its streams, weighted by their amounts */
nl('9·chme7.mix',{cite:'the heat-chart technique',mk:()=>{ const c=pick([[10,30],[20,40],[10,50],[30,50]]); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'on the heat chart, 1 kmol of a stream holding '+p.a+' MJ a kmol is mixed with '+nm+' kmol of one holding '+p.b+' MJ a kmol; give the heat content of the mixture, in MJ a kmol',
  f:(x,p)=>qpos(x)?qd(qa(Q(p.a),qm(x,Q(p.b))),qa(x,Q(1))):null,
  w:(x,p)=>W3_r09chme7(qd(qa(Q(p.a),qm(x,Q(p.b))),qa(x,Q(1))),[['the mixture is put halfway between its streams',Q(p.a+p.b,2)],['the weights are swapped, the larger stream given the smaller pull',qd(qa(qm(x,Q(p.a)),Q(p.b)),qa(x,Q(1)))],['the heats are weighted but not divided by the total amount',qa(Q(p.a),qm(x,Q(p.b)))]]),
  ln:(x,p,r)=>'('+p.a+' × 1 + '+p.b+' × '+qs(x)+') ÷ (1 + '+qs(x)+') = '+r});
sd('9·chme7.flows','9·chme7','degrees below boiling, ratios and amounts of stream',()=>pick([20,25,40,50,100,1,2,3,Q(3,2),Q(6,5),Q(5,4)]));
//@st
const qsub_r09chme7=(a,b)=>qa(a,qn(b));
const V3_r09chme7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* working-line: moles of top product taken off in an hour to the vapour rising in that hour, (R + 1) times it */
T('9·chme7.vapour','9·chme7','moles','moles','the working-line technique',
  q=>{ const R=pk([Q(1),Q(2),Q(3),Q(3,2)].filter(R=>nice(qm(q.v,qa(R,Q(1)))))); return R?{R}:null; },
  p=>'that is the top product a column gives in one hour; for each mole taken off, '+qs(p.R)+' '+(qe(p.R,Q(1))?'mole':'moles')+' of the condensed liquid '+(qe(p.R,Q(1))?'is':'are')+' sent back down, and a box round the top balances the vapour rising with the liquid falling and the product: find the vapour rising past each tray of the upper half in that hour, in moles',
  (p,x)=>qm(x,qa(p.R,Q(1))),
  (p,x)=>V3_r09chme7(qm(x,qa(p.R,Q(1))),[[qm(x,p.R),'only the returned liquid is counted'],[x,'the vapour is taken as the product alone'],[qm(x,qa(p.R,Q(2))),'the product is counted twice'],[qd(x,p.R),'the product is divided by the ratio']]));
/* falling-share: moles of feed in an hour to what it adds to the liquid below the feed, q times it */
T('9·chme7.fall','9·chme7','moles','moles','the falling-share technique',
  q=>{ const K=c=>c.d?qa(Q(1),Q(c.d,200)):c.l, c=pk([{d:40},{d:20},{l:Q(3,4)},{l:Q(1,2)},{l:Q(1,4)}].filter(c=>nice(qm(q.v,K(c))))); return c?Object.assign({k:K(c)},c):null; },
  p=>p.d?'that is the liquid feed a column takes in one hour, coming in '+p.d+' degrees below its boiling point; its falling share is 1 plus the heat to warm a mole to boiling, about 0.16 kJ for each degree, over the heat to boil a mole, about 32 kJ: find what it adds to the liquid going down below the feed in that hour, in moles'
    :'that is the feed a column takes in one hour, coming in part liquid and part vapour, '+qs(p.l)+' of it liquid by moles, and its falling share is that liquid part: find what it adds to the liquid going down below the feed in that hour, in moles',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09chme7(qm(x,p.k),p.d?[[x,'the feed is taken to fall whole, as if just boiling'],[qm(x,Q(p.d,200)),'only the extra over the feed is counted'],[qm(x,qa(Q(1),Q(4*p.d,25))),'the heat to warm is not divided by the heat to boil'],[qm(x,qsub_r09chme7(Q(1),Q(p.d,200))),'the cold is taken to lessen the share']]
    :[[x,'the feed is taken to fall whole, as if just boiling'],[qm(x,qsub_r09chme7(Q(1),p.l)),'the vapour part is counted as falling'],[qm(x,qa(Q(1),p.l)),'the liquid part is added on top of the whole feed'],[qd(x,p.l),'the feed is divided by the liquid part']]));
/* falling-share: moles of a cold feed in an hour to the extra reboiler heat in that hour, 0.16 kJ a mole a degree */
T('9·chme7.cold','9·chme7','moles','kilojoules of heat','the falling-share technique',
  q=>{ const d=pk([10,20,25,40,50].filter(d=>nice(qm(q.v,Q(4*d,25))))); return d?{d}:null; },
  p=>'that is the liquid feed a column takes in one hour, coming in '+p.d+' degrees below its boiling point; on the feed tray it is warmed to boiling by rising vapour that condenses, about 0.16 kJ a mole for each degree, and the reboiler must boil that much more vapour, at about 32 kJ a mole: find the extra heat the reboiler gives in that hour, in kilojoules',
  (p,x)=>qm(x,Q(4*p.d,25)),
  (p,x)=>V3_r09chme7(qm(x,Q(4*p.d,25)),[[qm(x,Q(p.d,200)),'the extra vapour in moles is given, not turned into heat'],[qm(qm(x,Q(32)),qa(Q(1),Q(p.d,200))),'the whole falling share is taken as extra, not the part over 1'],[qm(x,Q(4,25)),'the degrees are left out'],[qm(x,Q(32)),'the reboiler is taken to boil the whole feed again']]));
/* key: moles of light key fed in an hour to what goes up, the specified share */
T('9·chme7.key','9·chme7','moles','moles','the key technique',
  q=>{ const s=pk([98,95,90].filter(s=>nice(qm(q.v,Q(s,100))))); return s?{s}:null; },
  p=>'that is the light key a column is fed in one hour, the heaviest part that should mostly go up; the specification sends '+p.s+'% of it up and lets the rest cross to the foot: find the light key leaving at the top in that hour, in moles',
  (p,x)=>qm(x,Q(p.s,100)),
  (p,x)=>V3_r09chme7(qm(x,Q(p.s,100)),[[x,'the first estimate’s all-up rule for lighter parts is used on the key itself'],[qm(x,Q(100-p.s,100)),'the share allowed to cross is given instead'],[qd(x,Q(p.s,100)),'the flow is divided by the share']]));
//@src
S('9·chme7.s_flow','9·chme7','moles','a stream at a pilot column',()=>{ const n=pk([50,100,150,200,250,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter on a stream at a pilot column at '+AT()+': '+n+' moles passed in the last hour.'}; });
