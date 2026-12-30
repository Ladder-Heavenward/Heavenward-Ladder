/* 31·econ5 Can a Contract Make Someone Try Hard When You Cannot Watch? (economics, rung 31). Techniques: hidden-effort, team,
   keep-working, log-wage, turned-away, equal-margin, roof, lost-trade.
   Numbers only from the page: best share b = 1/(1 + rσ²), ½ at rσ² = 1, with 0.25 lost to hidden effort; output 2 times the sum of
   efforts, cost e²/2, effort 1 when two share and 2 when best; premium e(1 + (1 − δ)/(δq)), 1.10e at q = 0.1 and 2.01e at q = 0.01
   (so (1 − δ)/δ about 1/100); eight in ten safe borrowers returning 120, two in ten risky returning 200 with chance ½, a lender
   earning 1.08 at 20%; repairs costing 10 and 50, priced 30 and 70 for equal margins; three in ten good machines, a pass chance
   of 0.6 with the best test. Other efforts, loans, costs, team sizes and shares are cases.
   No link: log-wage (e to the slope is not exact); lost-trade (the share of gains kept, 1 − 3a² + 2a³, comes out over 64 at a
   quarter, past what a number link may show). */
//@nl
const W_r31econ5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r31econ5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* hidden-effort: the best share of a noisy result is 1/(1 + rσ²) */
nl('31·econ5.share',{cite:'the hidden-effort technique',mk:()=>({}),
  say:(p,x,nm)=>'a worker paid a fixed sum and a share of a noisy harvest chooses effort equal to the share, effort costing e²/2; the worker’s dislike of risk times the noise’s spread, rσ², is '+nm+': give the share of the harvest that does best for both',
  f:x=>{ if(!(x.p>0)) return null; const r=qi(qa(Q(1),x)); return OK_r31econ5(r)?r:null; },
  w:x=>W_r31econ5(qi(qa(Q(1),x)),[['the 1 for the effort bought is left out, so the share is 1/(rσ²)',qi(x)],['the whole harvest is paid, as if the effort were seen',Q(1)],['the share is put as rσ² over 1 + rσ², the part lost to risk',qd(x,qa(Q(1),x))]]),
  ln:(x,p,r)=>'b = 1 ÷ (1 + '+qs(x)+') = '+r});
/* hidden-effort: the total falls from ½ (effort seen) to b/2, so the loss is rσ²/(2(1 + rσ²)) */
nl('31·econ5.lost',{cite:'the hidden-effort technique',mk:()=>({}),
  say:(p,x,nm)=>'a worker chooses effort equal to the share b of a noisy result, effort costing e²/2, and rσ² is '+nm+'; with effort seen the total for both is ½, and with the best share b = 1/(1 + rσ²) it is b/2: give the total lost to the hidden effort',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,qm(Q(2),qa(Q(1),x))); return OK_r31econ5(r)?r:null; },
  w:x=>W_r31econ5(qd(x,qm(Q(2),qa(Q(1),x))),[['the total kept, b/2, is given instead of the loss',qd(Q(1),qm(Q(2),qa(Q(1),x)))],['the loss is not halved',qd(x,qa(Q(1),x))],['everything with effort seen is taken as lost',Q(1,2)]]),
  ln:(x,p,r)=>'½ − ½ · 1/(1 + '+qs(x)+') = '+r});
/* team: a team sharing exactly its output equally, output c × the sum of efforts, each puts in c/n */
nl('31·econ5.team',{cite:'the team technique',mk:()=>({c:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a team of '+nm+' members makes '+p.c+' times the sum of their efforts, effort e costing each e²/2, and shares out exactly its output in equal parts; give the effort each member puts in',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2)||n>40) return null; const r=Q(p.c,n); return OK_r31econ5(r)?r:null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r31econ5(Q(p.c,n),[['each member is taken to keep all they add, the team’s best',Q(p.c)],['the share is squared',Q(p.c,n*n)],['the output’s multiple is left out',Q(1,n)],['the share is taken as one less than the members',Q(p.c*(n-1),n)]]):[]; },
  ln:(x,p,r)=>'each keeps 1/'+qs(x)+' of what they add: e = '+p.c+' ÷ '+qs(x)+' = '+r});
/* roof: with a gain of 1 above a chance of ½, the best test sells a share 2p of the machines, p below ½ */
nl('31·econ5.roof',{cite:'the roof technique',mk:()=>({}),
  say:(p,x,nm)=>'a share '+nm+' of the machines for sale are good, below the ½ a buyer needs; the seller designs the test in advance, and the roof of the gain runs straight from (0, 0) to (½, 1): give the share of machines that sell',
  f:x=>x.p>0&&2*x.p<x.q?qm(x,Q(2)):null,
  w:x=>W_r31econ5(qm(x,Q(2)),[['a test that shows the truth is taken as best, so only the good sell',x],['half of them are taken to sell, the buyer’s bar',Q(1,2)],['the bad machines’ pass chance is given',qd(x,qsub(Q(1),x))],['the bar is added to the share',qa(x,Q(1,2))]]),
  ln:(x,p,r)=>'roof at '+qs(x)+': 2 · '+qs(x)+' = '+r});
/* turned-away: at a rate up to 20% both kinds borrow, and each 100 lent brings back (0.8 + 0.2 · ½)(100 + i) */
nl('31·econ5.back',{cite:'the turned-away technique',mk:()=>({}),
  say:(p,x,nm)=>'a lender charges '+nm+' percent a year, at most 20%, so safe borrowers, eight in ten, repay for sure, and risky ones, two in ten, repay only with chance ½; give the amount the lender expects back for each 100 lent',
  f:x=>{ const n=wh(x); if(!(n>0)||n>20) return null; const r=Q(9*(100+n),10); return OK_r31econ5(r)?r:null; },
  w:x=>{ const n=wh(x); return n?W_r31econ5(Q(9*(100+n),10),[['every borrower is taken to repay',Q(100+n)],['the risky are taken never to repay',Q(4*(100+n),5)],['the interest is left out',Q(90)],['the safe are taken to stay away',Q(100+n,2)]]):[]; },
  ln:(x,p,r)=>'(0.8 + 0.2 · ½) · (100 + '+qs(x)+') = '+r});
sd('31·econ5.seed','31·econ5','spreads, team sizes, rates and shares',()=>pick([pick([1,2,3,4,5,7]),pick([2,3,4,6]),pick([5,10,15,20]),pick([Q(3,10),Q(1,4),Q(1,3),Q(1,5),Q(2,5)])]));
//@st
const SI_r31econ5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r31econ5=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r31econ5(v);
const V_r31econ5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r31econ5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* keep-working: a month's effort cost to the least premium over the going rate, e(1 + (1 − δ)/(δq)), with (1 − δ)/δ = 1/100 */
const KC_r31econ5=[[10,Q(11,10)],[20,Q(6,5)],[50,Q(3,2)],[100,Q(2)]];
const KW_r31econ5=(x,n,k)=>V_r31econ5(qm(x,k),[[x,'the premium is taken as the effort alone, as if a slacker were always caught'],[qm(x,Q(n,100)),'the 1 is left off'],[qm(x,qa(Q(1),Q(100,n))),'the chance of being caught is put over the impatience'],[qm(x,qa(Q(1),Q(n,10))),'the impatience is taken as 1 in 10']]);
T('31·econ5.premium','31·econ5','dollars','dollars','the keep-working technique',
  q=>{ if(qf(q.v)>20000) return null; const c=pk(KC_r31econ5.filter(([n,k])=>OKS_r31econ5(qm(q.v,k))&&KW_r31econ5(q.v,n,k).length===3)); return c?{n:c[0],k:c[1]}:null; },
  p=>'that is what a month of careful work costs a worker in effort, effort a slacker saves; slacking is caught with chance 1 in '+p.n+' each month and then the worker is sacked to the going rate, and months ahead count by δ with (1 − δ)/δ = 1/100, so pay must stand above the going rate by the effort times 1 + (1 − δ)/(δq): find that least premium in dollars',
  (p,x)=>qm(x,p.k),
  (p,x)=>KW_r31econ5(x,p.n,p.k));
/* turned-away: dollars lent to dollars expected back; up to 20% both kinds borrow, above 120 for each 100 only the risky do */
const RC_r31econ5=[['10%',Q(99,100),0],['20%',Q(27,25),0],['50%',Q(3,4),1]];
const RW_r31econ5=(x,c)=>c[2]?V_r31econ5(qm(x,c[1]),[[qm(x,Q(3,2)),'every borrower is taken to repay'],[qm(x,Q(27,20)),'the safe are counted though they stay away at this rate'],[qd(x,Q(2)),'the interest is left out']])
  :V_r31econ5(qm(x,c[1]),[[qm(x,qd(c[1],Q(9,10))),'every borrower is taken to repay'],[qm(x,qm(qd(c[1],Q(9,10)),Q(4,5))),'the risky are taken never to repay'],[qm(x,Q(9,10)),'the interest is left out']]);
T('31·econ5.repay','31·econ5','dollars','dollars','the turned-away technique',
  (q,c)=>{ if(qf(q.v)>50000) return null; const i=pk([0,1,2].filter(i=>OKS_r31econ5(qm(q.v,RC_r31econ5[i][1]))&&RW_r31econ5(q.v,RC_r31econ5[i]).length===3)); return i==null?null:{i}; },
  p=>'that is the money a lender spreads over borrowers at '+RC_r31econ5[p.i][0]+' a year; eight in ten applicants are safe, with ventures that return 120 for each 100 for sure, and two in ten are risky, returning 200 with chance ½ and nothing otherwise, and each repays only if the venture pays'+(RC_r31econ5[p.i][2]?'; at this rate the safe ones do not borrow, so every borrower is risky':'; at this rate both kinds borrow')+': find the money the lender expects back',
  (p,x)=>qm(x,RC_r31econ5[p.i][1]),
  (p,x)=>RW_r31econ5(x,RC_r31econ5[p.i]));
/* equal-margin: the dear repair's cost to the price that gives it the cheap repair's margin */
const MC_r31econ5=[[10,30],[20,50],[15,40],[10,25]];
T('31·econ5.margin','31·econ5','dollars','dollars','the equal-margin technique',
  q=>{ if(qf(q.v)>5000) return null; const c=pk(MC_r31econ5.filter(([a,b])=>OKS_r31econ5(qa(q.v,Q(b-a)))&&V_r31econ5(qa(q.v,Q(b-a)),[[qm(q.v,Q(b,a)),''],[qa(q.v,Q(b)),''],[q.v,'']]).length===3)); return c?{c:c[0],pr:c[1]}:null; },
  p=>'that is what the dear repair costs a shop that alone knows which repair a customer needs; the cheap repair costs '+p.c+' dollars and sells at '+p.pr+', and to leave the shop no gain in naming the wrong one the dear repair must carry the same margin over its cost: find its price in dollars',
  (p,x)=>qa(x,Q(p.pr-p.c)),
  (p,x)=>V_r31econ5(qa(x,Q(p.pr-p.c)),[[qm(x,Q(p.pr,p.c)),'the same markup ratio is used, not the same margin'],[qa(x,Q(p.pr)),'the cheap repair’s price is added, not its margin'],[x,'the dear repair is priced at its cost']]),{par:1});
//@src
S('31·econ5.s_effort','31·econ5','dollars','a month’s effort',()=>{ const n=pk([100,200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' puts a price on the effort of a month of careful warehouse work at '+AT()+': '+n+' dollars.'}; });
S('31·econ5.s_loan','31·econ5','dollars','money to lend',()=>{ const n=pk([1000,2000,2500,5000,10000]), w=pk(WHO); return {v:Q(n),story:w+' sets aside money to lend at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('31·econ5.s_repair','31·econ5','dollars','a dear repair’s cost',()=>{ const n=pk([40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' what a dear repair costs the shop in parts and time: '+n+' dollars.'}; });
