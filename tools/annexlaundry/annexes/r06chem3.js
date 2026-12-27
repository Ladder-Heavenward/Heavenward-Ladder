/* 6·chem3 Who Hands Electrons to Whom? (chemistry, rung 6: fractions, small negatives as the page uses them). Techniques: ladder,
   fermentation-books, pairing, taker-order, self-feeding, film. Numbers only from the page: alcohol −1, aldehyde +1, acid +3, ketone
   +2, plain chain −2, two electrons a gap; balance number 2·O − H, sugar 0, H₂ −2, 100 mmol of sugar giving 100 acid, 100 alcohol and
   200 CO₂, balance +400, so 200 mmol of H₂; ammonium −3, nitrite +3, nitrate +5, O₂ takes 4: 2 ammonium to 3 O₂, 2 nitrite to 1 O₂;
   acetic acid gives 8, nitrate takes 5: 5 acid for 8 nitrate; hypophosphite P +1 to +3 gives 2, Ni²⁺ takes 2, one giver for each nickel (5.9 g, 0.1 mol);
   developer gives 2, silver takes 1, Ag 108, developer 110 g a mole. All techniques linked. */
//@nl
const W_r06chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const lcm_r06chem3=(a,b)=>{ const g=(x,y)=>y?g(y,x%y):x; return a*b/g(a,b); };
/* fermentation-books: the products' balance numbers come out b above the sugar's; the missed hydrogen gas is b ÷ 2, at −2 each */
nl('6·chem3.hydrogen',{cite:'the fermentation-books technique',mk:()=>({}),
  say:(p,x,nm)=>'the measured products of a fermentation have balance numbers adding to '+nm+' more than the sugar’s, though their carbon adds up; give how many molecules of hydrogen gas, each scoring −2, were missed',
  f:x=>{ const b=wh(x); return b&&b>=2&&b%2===0&&b<=1000?Q(b/2):null; },
  w:x=>{ const b=wh(x); return W_r06chem3(Q(b/2),[['each hydrogen gas is taken to score −1',b],['the surplus is doubled, not halved',2*b],['each hydrogen gas is taken to score −2 for each atom, so −4',Q(b,4)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* pairing: a giving half moves g electrons and a taking half t; scale both to lcm(g, t): lcm ÷ g givers */
nl('6·chem3.pairs',{cite:'the pairing technique',mk:()=>({t:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a giving half gives '+nm+' electrons for each atom and a taking half takes '+p.t+'; scale both to the lowest common multiple of the counts and give how many of the giver go with the takers',
  f:(x,p)=>{ const g=wh(x); return g&&g>=2&&g<=12?Q(lcm_r06chem3(g,p.t)/g):null; },
  w:(x,p)=>{ const g=wh(x), L=lcm_r06chem3(g,p.t); return W_r06chem3(Q(L/g),[['the number of takers is given',L/p.t],['the common multiple itself is given',L],['the taker’s count is given',p.t],['one giver for one taker is assumed',1],['the giver’s own count is given',g]]); },
  ln:(x,p,r)=>{ const g=wh(x); return 'lcm('+g+', '+p.t+') = '+lcm_r06chem3(g,p.t)+', ÷ '+g+' = '+r; }});
/* ladder: each hydrogen gap traded for an oxygen gap moves the carbon 2 up the ladder */
nl('6·chem3.gaps',{cite:'the ladder technique',mk:()=>({}),
  say:(p,x,nm)=>'a carbon trades '+nm+' of its hydrogen gaps for oxygen gaps; give how many electrons must leave it',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=4?Q(2*n):null; },
  w:x=>{ const n=wh(x); return W_r06chem3(Q(2*n),[['one electron is counted for each gap traded',n],['four are counted for each, both gaps changing',4*n],['the carbon’s new number is taken as the count',n<=2?2*n-1:null],['two are counted in all, whatever the gaps',n>1?2:null]]); },
  ln:(x,p,r)=>'2 · '+qs(x)+' = '+r});
sd('6·chem3.counts','6·chem3','electron counts and balance surpluses',()=>pick([pick([1,2,3]),pick([2,4,6,8]),pick([100,200,400,600])]));
//@st
const V_r06chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r06chem3=a=>a.p/a.q;
/* ladder: moles of molecules to moles of electrons moved by the changing carbon */
T('6·chem3.ladder','6·chem3','moles','moles of electrons','the ladder technique',
  (q,c)=>{ if(!(q.v.p>0)||!nice(qm(q.v,Q(4)))||F_r06chem3(q.v)>5000) return null; const m=pk([['an alcohol turned to its aldehyde','−1','+1',2,'leave',1],['an alcohol turned to its acid','−1','+3',4,'leave',3],['an aldehyde turned to its acid','+1','+3',2,'leave',3],['a ketone brought down to a plain chain','+2','−2',4,'arrive',2]]); return {sub:m[0],a:m[1],b:m[2],k:m[3],d:m[4],n:m[5]}; },
  p=>'that is the amount of '+p.sub.replace(/^an? /,'')+', its changing carbon going from '+p.a+' to '+p.b+' on the carbon ladder: find the moles of electrons that must '+p.d,
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r06chem3(qm(x,Q(p.k)),[[x,'one electron is counted for each molecule'],[qm(x,Q(p.k/2)),'one electron is counted for each gap traded'],[qm(x,Q(p.n)),'the carbon’s new number is taken as the count'],[qm(x,Q(2*p.k)),'four electrons are counted for each gap traded']]));
/* fermentation-books: millimoles of sugar split by a gut bacterium to millimoles of hydrogen gas missed; the page's products */
T('6·chem3.books','6·chem3','millimoles','millimoles','the fermentation-books technique',
  (q,c)=>q.v.p>0&&nice(qm(q.v,Q(2)))&&F_r06chem3(q.v)<=20000?{}:null,
  ()=>'that is the sugar a gut bacterium split; for each sugar, of balance number 0, it made one acid of vinegar, balance 0, one alcohol, −4, and two carbon dioxides, +4 each, so the products are +4 over, and hydrogen gas scores −2: find the millimoles of hydrogen gas that were missed',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r06chem3(qm(x,Q(2)),[[qm(x,Q(4)),'the surplus is taken as the hydrogen gas'],[x,'one hydrogen gas is taken for each sugar'],[qd(x,Q(2)),'the surplus is divided by 2 twice'],[qm(x,Q(6)),'the carbons are counted instead']]));
/* pairing: moles of a nitrogen form to moles of oxygen that take its electrons, O₂ taking 4 */
T('6·chem3.oxygen','6·chem3','moles','moles','the pairing technique',
  (q,c)=>{ const m=pk([['ammonium','nitrite','−3','+3',6],['ammonium','nitrite','−3','+3',6],['nitrite','nitrate','+3','+5',2],['ammonium','nitrate','−3','+5',8]].filter(m=>q.v.p>0&&nice(qm(q.v,Q(m[4],4)))&&F_r06chem3(q.v)<=5000)); return m?{f:m[0],t:m[1],a:m[2],b:m[3],k:m[4]}:null; },
  p=>'that is the '+p.f+' that microbes in a filter turn into '+p.t+', the nitrogen going from '+p.a+' to '+p.b+', and oxygen gas takes 4 electrons for each molecule: find the moles of oxygen gas used',
  (p,x)=>qm(x,Q(p.k,4)),
  (p,x)=>V_r06chem3(qm(x,Q(p.k,4)),[[x,'one oxygen is taken for each nitrogen'],[qm(x,Q(4,p.k)),'the scaling is turned round'],[qm(x,Q(p.k,2)),'each oxygen gas is taken to take 2'],[qm(x,Q(p.k)),'the electrons are given, not the oxygen']]));
/* taker-order: moles of nitrate to moles of acetic acid fed as the giver, 8 nitrate to 5 acid */
T('6·chem3.dose','6·chem3','moles','moles','the taker-order technique',
  q=>q.v.p>0&&nice(qm(q.v,Q(5,8)))&&F_r06chem3(q.v)<=5000?{}:null,
  ()=>'that is the nitrate a works’ airless tank must clear, each nitrate taking 5 electrons as its nitrogen leaves as gas, and the works feeds acetic acid as the giver, each giving 8: find the least moles of acetic acid to add',
  (p,x)=>qm(x,Q(5,8)),
  (p,x)=>V_r06chem3(qm(x,Q(5,8)),[[qm(x,Q(8,5)),'the scaling is turned round'],[x,'one acid is taken for each nitrate'],[qm(x,Q(5)),'the electrons the nitrate takes are given'],[qm(x,Q(5,4)),'each acid is taken to give 4, for one carbon']]));
/* self-feeding: moles of nickel laid down to the moles of electrons its dissolved giver hands over, 2 for each nickel */
T('6·chem3.nickel','6·chem3','moles','moles of electrons','the self-feeding technique',
  (q,c)=>q.v.p>0&&nice(qm(q.v,Q(2)))&&F_r06chem3(q.v)<=20000?{}:null,
  ()=>'that is the nickel laid down on steel parts in a bath with no wire, each nickel ion taking 2 electrons from the dissolved giver, hypophosphite, whose phosphorus goes from +1 to +3, one giver for each nickel: find the moles of electrons the giver hands over',
  (p,x)=>qm(x,Q(2)),
  (p,x)=>V_r06chem3(qm(x,Q(2)),[[x,'one electron is counted for each nickel'],[qm(x,Q(4)),'the giver’s 2 and the nickel’s 2 are both counted'],[qd(x,Q(2)),'the nickel is divided by 2, not multiplied'],[qm(x,Q(3)),'the phosphorus’s new number is taken as the count']]));
/* film: moles of silver turned to metal in a roll to grams of developer to add back, two silvers for each, 110 g a mole */
T('6·chem3.film','6·chem3','moles','grams','the film technique',
  (q,c)=>q.v.p>0&&nice(qm(q.v,Q(55)))&&F_r06chem3(q.v)<=500?{}:null,
  ()=>'that is the silver a developer turned to metal in film, each silver taking 1 electron and each developer giving 2, and a mole of developer weighs 110 grams: find the grams of developer to add back to keep the bath at strength',
  (p,x)=>qm(x,Q(55)),
  (p,x)=>V_r06chem3(qm(x,Q(55)),[[qm(x,Q(110)),'one developer is taken for each silver'],[qm(x,Q(220)),'two developers are taken for each silver'],[qm(x,Q(54)),'the silver’s 108 grams a mole is used'],[qm(x,Q(108)),'the silver’s weight is given']]));
//@src
S('6·chem3.s_sugar','6·chem3','millimoles','sugar fed to a bacterium',()=>{ const n=pk([50,100,150,200,250]), w=pk(WHO); return {v:Q(n),story:w+' feeds sugar to a flask of gut bacteria at '+AT()+': '+n+' millimoles.'}; });
S('6·chem3.s_nickel','6·chem3','moles','a nickel coat',()=>{ const n=pk([['5.9 grams, a tenth of a mole',Q(1,10)],['59 grams, one mole',Q(1)],['118 grams, two moles',Q(2)],['11.8 grams, a fifth of a mole',Q(1,5)]]), w=pk(WHO); return {v:n[1],story:w+' weighs the nickel coat laid down on a batch of steel parts at '+AT()+': '+n[0]+'.'}; });
S('6·chem3.s_tank','6·chem3','moles','nitrate in a tank',()=>{ const n=pk([8,16,24,40,80]), w=pk(WHO); return {v:Q(n),story:w+' works out the nitrate in a sewage tank at '+AT()+': '+n+' moles.'}; });
