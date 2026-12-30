/* 30·econ6 Is One Gamble Better Than Another? (economics, rung 30). Techniques: never-higher, piled-area, bet-reading,
   shared-part, level-by-level, calibration, weight-share, budget, shock-and-ratio.
   Numbers only from the page: a coin toss for 1 or 5 hundred against a sure 3, piled area 1 at 3; refusing lose 10 or win 11 at
   every wealth caps any gain at 21 × 11 = 231 slopes; weights 3, 2, 1 for soup, salad and pie; a fund of 60 in shares and 40 in
   bonds under shocks of shares −30%, bonds +5% and shares −10%, bonds −8%; returns −10, 0, 10, 20 per cent with chances
   0.2, 0.3, 0.3, 0.2, Ω(0) = 3.5 and Ω(5) = 1.
   No link: never-higher and level-by-level compare whole curves and set weights; bet-reading and shared-part read choices, not
   amounts; the budget technique needs bell values the page gives only at fixed points. */
//@nl
const W_r30econ6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* piled-area: a coin toss for m − d or m + d against a sure m; the toss's piled area at m is d/2 */
nl('30·econ6.pile',{cite:'the piled-area technique',mk:()=>({}),
  say:(p,x,nm)=>'a coin toss pays a sure sum less '+nm+' or the same sum plus '+nm+', each with chance one half; give the piled area of the toss, the area under its running chance curve, from its lowest payoff up to the sure sum',
  f:x=>qpos(x)?qm(x,Q(1,2)):null,
  w:x=>W_r30econ6(qm(x,Q(1,2)),[['the curve is taken as 1 all the way, not one half',x],['the area is run on to the top payoff and then halved again',qm(x,Q(1,4))],['the sure sum’s area, 0, is given',null],['the area is taken up to the top payoff',qm(x,Q(2))]]),
  ln:(x,p,r)=>'½ × '+qs(x)+' = '+r});
/* calibration: refusing lose L or win L + 1 at every wealth caps any gain at (2L + 1)(L + 1) slopes, a ratio sum */
nl('30·econ6.cap',{cite:'the calibration technique',mk:()=>({}),
  say:(p,x,nm)=>'a chooser with one rising, bending-down worth of wealth turns down a coin toss that loses '+nm+' or wins one more than that, at every wealth, so the slope of worth falls by that ratio over every stretch the two sums span; give the most any gain can be worth, in slopes at the present wealth',
  f:x=>{ const L=wh(x); return L&&L>=2&&L<=20?Q((2*L+1)*(L+1)):null; },
  w:x=>{ const L=wh(x); return W_r30econ6(Q((2*L+1)*(L+1)),[['only the first stretch is counted',2*L+1],['the ratio sum is taken as one over the ratio, not one over one less the ratio',(2*L+1)*(L+1)/L],['the ratio sum is cut at L terms',null],['the stretch is taken as the win alone',(L+1)*(L+1)]]); },
  ln:(x,p,r)=>{ const L=wh(x); return (2*L+1)+' × (1 + '+L+'/'+(L+1)+' + …) = '+(2*L+1)+' × '+(L+1)+' = '+r; }});
/* weight-share: an option of weight w among others of total t is chosen with chance w/(w + t) */
nl('30·econ6.share',{cite:'the weight-share technique',mk:()=>({t:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a chooser picks each option with chance its weight over the sum of the weights on offer; one option has weight '+nm+' and the others on offer weigh '+p.t+' together: give the chance it is picked',
  f:(x,p)=>{ const w=wh(x); return w&&w>0&&w+p.t<=12?Q(w,w+p.t):null; },
  w:(x,p)=>{ const w=wh(x); return W_r30econ6(Q(w,w+p.t),[['the weight is set over the others alone',Q(w,p.t)],['the others’ chance is given',Q(p.t,w+p.t)],['every option is taken as equally likely',Q(1,2)]]); },
  ln:(x,p,r)=>qs(x)+'/('+qs(x)+' + '+p.t+') = '+r});
/* shock-and-ratio: returns −10, 0, 10, 20 per cent with chances 0.2, 0.3, 0.3, 0.2; Ω(r) = E(X − r)⁺ / E(r − X)⁺ */
nl('30·econ6.omega',{cite:'the shock-and-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a fund’s yearly return is −10, 0, 10 or 20 per cent with chances 0.2, 0.3, 0.3 and 0.2; take a threshold of '+nm+' per cent and give the averaged gains above it over the averaged shortfalls below it',
  f:x=>{ const r=wh(x); if(!r||r<=0||r%5||r>15) return null; const X=[[-10,2],[0,3],[10,3],[20,2]]; let g=0,s=0; X.forEach(([v,c])=>{ g+=c*Math.max(v-r,0); s+=c*Math.max(r-v,0); }); return Q(g,s); },
  w:x=>{ const r=wh(x), X=[[-10,2],[0,3],[10,3],[20,2]]; let g=0,s=0; X.forEach(([v,c])=>{ g+=c*Math.max(v-r,0); s+=c*Math.max(r-v,0); }); return W_r30econ6(Q(g,s),[['the ratio is turned over',Q(s,g)],['the averaged gains alone are given',Q(g,10)],['the gains less the shortfalls are given, the average less the threshold',r<5?Q(5-r):null],['the threshold is taken as 0',Q(7,2)]]); },
  ln:(x,p,r)=>{ const t=wh(x), X=[[-10,2],[0,3],[10,3],[20,2]]; let g=0,s=0; X.forEach(([v,c])=>{ g+=c*Math.max(v-t,0); s+=c*Math.max(t-v,0); }); return 'E(X − '+t+')⁺ = '+qs(Q(g,10))+', E('+t+' − X)⁺ = '+qs(Q(s,10))+': '+qs(Q(g,10))+' ÷ '+qs(Q(s,10))+' = '+r; }});
sd('30·econ6.counts','30·econ6','spreads, weights, losses and thresholds',()=>pick([pick([1,2,3,4,6]),pick([2,3,4,5,10,11,20]),pick([5,10,15])]));
//@st
const ok_r30econ6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r30econ6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r30econ6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shock-and-ratio: a fund's worth to its worth under a stated shock, revalued holding by holding */
T('30·econ6.shock','30·econ6','dollars','dollars','the shock-and-ratio technique',
  q=>{ const c=pk([[3,5,-30,5],[3,5,-10,-8],[1,2,-30,5],[1,2,-10,-8],[4,5,-30,5],[4,5,-10,-8]].filter(([a,b,s,t])=>{ const r=qm(q.v,qa(qm(Q(a,b),Q(100+s,100)),qm(Q(b-a,b),Q(100+t,100)))); return ok_r30econ6(r)&&nice(r)&&qf(q.v)<=99999; })); return c?{a:c[0],b:c[1],s:c[2],t:c[3]}:null; },
  p=>'that is the worth of a fund held '+qs(Q(p.a,p.b))+' in shares and the rest in bonds; a stated shock moves shares '+(p.s<0?'−'+(-p.s):'+'+p.s)+'% and bonds '+(p.t<0?'−'+(-p.t):'+'+p.t)+'%, with no chance attached: revalue each holding and find the fund’s worth after the shock in dollars',
  (p,x)=>qm(x,qa(qm(Q(p.a,p.b),Q(100+p.s,100)),qm(Q(p.b-p.a,p.b),Q(100+p.t,100)))),
  (p,x)=>{ const r=qm(x,qa(qm(Q(p.a,p.b),Q(100+p.s,100)),qm(Q(p.b-p.a,p.b),Q(100+p.t,100)))); return V_r30econ6(r,[[qm(x,Q(100+p.s,100)),'the share shock is applied to the whole fund'],[qm(x,Q(100+p.s+p.t,100)),'the two moves are added and applied to the whole fund'],[qa(x,qm(r,Q(-1))),'the loss is given, not the worth'],[qm(x,qm(Q(p.a,p.b),Q(100+p.s,100))),'the bonds are left out']]); });
//@src
S('30·econ6.s_fund','30·econ6','dollars','a small fund to test',()=>{ const n=pk([10000,20000,40000,50000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' is asked to test a small fund at '+AT()+': it is worth '+n.toLocaleString('en-US')+' dollars today.'}; });
