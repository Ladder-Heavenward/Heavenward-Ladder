/* 23·econ2 How Much Does a Bond’s Price Move When Rates Move? (economics, rung 23). Techniques: length, bend, matching, nudging,
   date-stretch, share-length, spare-cash, owners’-stretch, length-gap. Numbers only from the page: the stretch D/(1 + y) and the move
   −stretch × Δy + ½ K Δy²; Jean’s bond, stretch 7.72 and bend 75; two bonds at five and fifteen years matching a promise at ten; the
   stretch (P₋ − P₊)/(2Ph) with h a hundredth of a point; date stretches adding to the whole (6.14 + 1.58); a share’s stretch 1/(r − g);
   spare cash, quick assets less all owed, screened at two thirds; the owners’ stretch, held over the owners’ part (100/8 = 12.5); the
   length gap D_A − (L/A)D_L. Holdings, stretches, rates and owed shares are made-up cases, in dollars where money is meant.
   No link: the length as a weighted mean date needs every payment brought to today at a rate, (1.05)^t, not exact. */
//@nl
const W_r23econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* matching: two bonds paying all at the end, at five and fifteen years, matched in length to a promise at T years */
nl('23·econ2.match',{cite:'the matching technique',mk:()=>({}),
  say:(p,x,nm)=>'a fund must pay a promise in '+nm+' years and holds two bonds that pay all at the end, in five and in fifteen years; give the share of its money in the five-year bond so that the mean date matches the promise',
  f:x=>{ const n=wh(x); return n&&n>5&&n<15?Q(15-n,10):null; },
  w:x=>W_r23econ2(Q(15-x.p,10),[['the shares are swapped',Q(x.p-5,10)],['half in each is taken whatever the date',Q(1,2)],['the date is shared over the longer bond alone',Q(x.p,15)]]),
  ln:(x,p,r)=>'5s + 15(1 − s) = '+qs(x)+', s = (15 − '+qs(x)+')/10 = '+r});
/* nudging: the stretch from two nudged prices, (P₋ − P₊)/(2Ph), h a hundredth of a point */
nl('23·econ2.nudge',{cite:'the nudging technique',mk:()=>({P:pick([25,100,200])}),
  say:(p,x,nm)=>'a bond priced at '+p.P+' is repriced with its rate nudged down and up by a hundredth of a point each way, and the lower-rate price is '+nm+' above the higher-rate price; give its stretch, the gap over twice the price times the nudge',
  f:(x,p)=>qpos(x)&&x.q<=4?qd(x,Q(p.P*2,100)):null,
  w:(x,p)=>W_r23econ2(qd(x,Q(p.P*2,100)),[['the 2 is left out, as if one nudge spanned the gap',qd(x,Q(p.P,100))],['the price is left out',qd(x,Q(2,100))],['the gap is halved and given as it is, the hundredth value',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ (2 × '+p.P+' × 0.01) = '+r});
/* date-stretch: the date stretches add to the whole; the rest after one date */
nl('23·econ2.dates',{cite:'the date-stretch technique',mk:()=>({k:pick([Q(3),Q(4),Q(5),Q(6),Q(3,2),Q(5,2)])}),
  say:(p,x,nm)=>'a holding of bonds has a whole stretch of '+nm+'; nudging the rate for the last date alone gives a date stretch of '+qs(p.k)+'; give the date stretch of all the other dates together',
  f:(x,p)=>qpos(x)&&qlt(p.k,x)?qsub(x,p.k):null,
  w:(x,p)=>W_r23econ2(qsub(x,p.k),[['the date stretches are taken to multiply',qd(x,p.k)],['the last date is added again',qa(x,p.k)],['the last date’s stretch is taken as the whole',p.k]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.k)+' = '+r});
/* share-length: a share's stretch is one over r − g */
nl('23·econ2.share',{cite:'the share-length technique',mk:()=>({}),
  say:(p,x,nm)=>'a share pays a sum that grows forever at g a year, priced at a wanted return r that is '+nm+' percentage points above g; give its stretch with respect to the wanted return, in years',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q(100,n):null; },
  w:x=>W_r23econ2(Q(100,x.p),[['the gap is used without turning per cent into a share',Q(1,x.p)],['the gap itself is given',x],['the gap is taken as a share of 10, not of 100',Q(10,x.p)]]),
  ln:(x,p,r)=>'1/(r − g) = 1/('+qs(x)+'/100) = 100/'+qs(x)+' = '+r});
/* spare-cash: a share's price that passes the screen, two thirds of spare cash a share */
nl('23·econ2.screen',{cite:'the spare-cash technique',mk:()=>({}),
  say:(p,x,nm)=>'a firm’s spare cash comes to '+nm+' a share; give the highest price a share can have and still pass the usual screen, two thirds of that',
  f:x=>qpos(x)&&x.q<=4?qm(x,Q(2,3)):null,
  w:x=>W_r23econ2(qm(x,Q(2,3)),[['the spare cash itself is taken as the screen',x],['the two thirds is put the wrong way up',qm(x,Q(3,2))],['one third is taken, the margin itself',qm(x,Q(1,3))]]),
  ln:(x,p,r)=>qs(x)+' × 2/3 = '+r});
/* owners'-stretch: a loss on what a bank holds, times its owners' stretch, is the share of their part lost */
nl('23·econ2.owners',{cite:'the owners’-stretch technique',mk:()=>({l:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a bank holds '+nm+' times its owners’ part, and what it holds loses '+p.l+' per cent; give the per cent of the owners’ part lost',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100,p.l))?qm(x,Q(p.l)):null,
  w:(x,p)=>W_r23econ2(qm(x,Q(p.l)),[['the loss is taken to fall on the owners only in its own size',Q(p.l)],['the loss is divided by the stretch',qd(Q(p.l),x)],['the loss that ends the owners is given instead',qd(Q(100),x)]]),
  ln:(x,p,r)=>qs(x)+' × '+p.l+'% = '+r+'%'});
/* length-gap: the length held less the length owed scaled by owed over held */
nl('23·econ2.gap',{cite:'the length-gap technique',mk:()=>pick([{s:Q(9,10),d:1},{s:Q(9,10),d:2},{s:Q(4,5),d:1},{s:Q(3,4),d:2},{s:Q(11,12),d:1}]),
  say:(p,x,nm)=>'a bank’s loans have a length of '+nm+' years; it owes '+qs(p.s)+' of what it holds, to savers whose deposits have a length of '+p.d+(p.d===1?' year':' years')+'; give its length gap in years',
  f:(x,p)=>{ const r=qsub(x,qm(p.s,Q(p.d))); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W_r23econ2(qsub(x,qm(p.s,Q(p.d))),[['the deposits’ length is not scaled by owed over held',qsub(x,Q(p.d))],['the lengths are added',qa(x,qm(p.s,Q(p.d)))],['owed over held is taken off the loans’ length',qsub(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.s)+' × '+p.d+' = '+r});
sd('23·econ2.counts','23·econ2','lengths, gaps and stretches',()=>pick([pick([5,6,7,8,9,10,12,14]),pick([2,4,5,10,25]),pick([Q(25,2),10,12,20,Q(15,2)])]));
//@st
const SI_r23econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r23econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23econ2(v);
const V_r23econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r23econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r23econ2=(a,b)=>qa(a,qn(b));
/* length: a holding's worth to the dollars lost for a rise of Δy, stretch times Δy times the worth */
T('23·econ2.move','23·econ2','dollars','dollars','the length technique',
  q=>{ const c=pk([[4,1],[5,1],[6,1],[8,1],[10,1],[5,2],[4,2]].filter(([S,d])=>OK_r23econ2(qm(q.v,Q(S*d,100))))); return c?{S:c[0],d:c[1]}:null; },
  p=>'that is what a holding of bonds is worth today, and its stretch, its length over one plus the rate, is '+p.S+'; rates rise by '+p.d+(p.d===1?' point':' points')+', and the share of worth lost is about the stretch times the rise: find the dollars lost',
  (p,x)=>qm(x,Q(p.S*p.d,100)),
  (p,x)=>V_r23econ2(qm(x,Q(p.S*p.d,100)),[[qm(x,Q(p.S*p.d,10)),'a point is taken as a tenth'],[qm(x,Q(p.d,100)),'the stretch is left out'],[qm(x,Q(p.S,100*p.d)),'the stretch is divided by the rise']]));
/* bend: the dollars lost with the bend's half Δy² put back, stretch 8 and bend 80 */
T('23·econ2.bend','23·econ2','dollars','dollars','the bend technique',
  (q,c)=>{ const k=pk([[8,80,1],[8,80,2],[10,100,1],[6,50,2]].filter(([S,K,d])=>OK_r23econ2(qm(q.v,Q(2*S*d*100-K*d*d,20000))))); return k?{S:k[0],K:k[1],d:k[2]}:null; },
  p=>'that is what a bond of fixed payments is worth today, with a stretch of '+p.S+' and a bend of '+p.K+'; rates rise by '+p.d+(p.d===1?' point':' points')+', and the share lost is about the stretch times the rise less half the bend times the rise squared: find the dollars lost',
  (p,x)=>qm(x,Q(2*p.S*p.d*100-p.K*p.d*p.d,20000)),
  (p,x)=>V_r23econ2(qm(x,Q(2*p.S*p.d*100-p.K*p.d*p.d,20000)),[[qm(x,Q(p.S*p.d,100)),'the bend is left out'],[qm(x,Q(2*p.S*p.d*100+p.K*p.d*p.d,20000)),'the bend is added to the loss, as if it bent downward'],[qm(x,Q(p.S*p.d*100-p.K*p.d*p.d,10000)),'the half on the bend’s term is forgotten']]));
/* spare-cash: quick assets less everything owed */
T('23·econ2.spare','23·econ2','dollars','dollars','the spare-cash technique',
  q=>{ const o=pk([0.25,0.4,0.5,0.6,0.75].filter(f=>OK_r23econ2(qm(q.v,Q(Math.round((1-f)*20),20))))); return o?{f:Q(Math.round(o*20),20)}:null; },
  p=>'that is what a firm holds that turns into cash within a year, cash, money owed by customers and stock; it owes '+qs(qm(p.f,Q(100)))+' per cent of that in all, short and long, and buildings and machines count as nothing: find its spare cash in dollars',
  (p,x)=>qm(x,SB_r23econ2(Q(1),p.f)),
  (p,x)=>V_r23econ2(qm(x,SB_r23econ2(Q(1),p.f)),[[qm(x,p.f),'what it owes is given instead'],[x,'what it owes is left out'],[qm(x,qa(Q(1),p.f)),'what it owes is added']]));
//@src
S('23·econ2.s_bond','23·econ2','dollars','a holding of bonds',()=>{ const n=pk([1000,2000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+' looks up what a holding of bonds is worth today at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
S('23·econ2.s_quick','23·econ2','dollars','a small firm’s quick assets',()=>{ const n=pk([400,800,1000,2000,4000,8000]), w=pk(WHO); return {v:Q(n),story:w+' adds up a small firm’s cash, money owed by customers and stock at '+AT()+': '+n.toLocaleString('en-US')+' dollars.'}; });
