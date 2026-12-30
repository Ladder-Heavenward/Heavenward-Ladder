/* 30·bio2 Can Noise Help You Hear? (biology, rung 30). Techniques: helpful-noise, steadiness-weighting, watch-split, cell-curve.
   Numbers from the page: a hair cell's threshold of 4 units, a swing of +2 to −2, noise of two dice less 7 times a scale (crossings
   at the top 3, 10, 15, 15, 15 of 36 and at the bottom 0, 0, 6, 10, 15 for scales one half, one, two, three, six); sight's spread
   2°, hearing's 4°, weight σ_h²/(σ_s² + σ_h²) = 16/20, 1/σ² = 1/σ_s² + 1/σ_h²; caution c = k − d′/2; the area under a cell's
   trade-off curve is (pairs won + half the ties) over the pairs, ten showings each way giving a hundred pairs. Spreads in the ratio
   3 to 4 (so the blend's spread is exact) and the counts in the links are cases.
   No link: the best noise width σ² = 2θA/ln((θ + A)/(θ − A)) needs a log that is not exact; d′ = z(H) − z(F) needs bell points
   read from a table, not exact. */
//@nl
const W_r30bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const ok_r30bio2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* helpful-noise: two dice less 7, times the scale, added to the swing; count the 36 throws that reach the threshold of 4 */
const N_r30bio2=(lo)=>{ let n=0; for(let a=1;a<=6;a++) for(let b=1;b<=6;b++) if(lo(a+b-7)) n++; return n; };
nl('30·bio2.cross',{cite:'the helpful-noise technique',mk:()=>pick([{top:1,A:2},{top:0,A:-2}]),
  say:(p,x,nm)=>'a sense cell fires when its input reaches 4 units; a weak swing stands at '+(p.top?'+2, the top':'−2, the bottom')+' of its range, and noise of two dice less 7, times a scale of '+nm+', is added; give how many of the 36 throws of the dice make a crossing',
  f:(x,p)=>{ if(!(x.p>0)||x.q>2||x.p>24) return null; const s=x.p/x.q, n=N_r30bio2(d=>p.A+s*d>=4); return n>=1?Q(n):null; },
  w:(x,p)=>{ const s=x.p/x.q, n=N_r30bio2(d=>p.A+s*d>=4); return W_r30bio2(Q(n),[['the other end of the swing is scored',Q(N_r30bio2(d=>-p.A+s*d>=4))],['a throw that only reaches the threshold is not counted',Q(N_r30bio2(d=>p.A+s*d>4))],['the swing is left out, the noise alone scored',Q(N_r30bio2(d=>s*d>=4))],['the throws that miss are counted',Q(36-n)]]); },
  ln:(x,p,r)=>'a crossing needs '+(p.top?'2':'−2')+' + '+qs(x)+' × (dice − 7) ≥ 4: '+r+' of 36 throws'});
/* steadiness-weighting: sight's weight σ_h²/(σ_s² + σ_h²) */
nl('30·bio2.weight',{cite:'the steadiness-weighting technique',mk:()=>({s:pick([1,2,3])}),
  say:(p,x,nm)=>'sight places a fallen ball with spread width '+p.s+'° and hearing with a spread width of '+nm+' degrees, both centred on the truth; give the weight the best blend puts on sight',
  f:(x,p)=>{ if(!(x.p>0)) return null; const h2=qm(x,x), r=qd(h2,qa(h2,Q(p.s*p.s))); return ok_r30bio2(r)?r:null; },
  w:(x,p)=>{ const h2=qm(x,x); return W_r30bio2(qd(h2,qa(h2,Q(p.s*p.s))),[['the spreads are not squared',qd(x,qa(x,Q(p.s)))],['the weights are swapped, so sight gets hearing’s share',qd(Q(p.s*p.s),qa(h2,Q(p.s*p.s)))],['the two cues are blended half and half',Q(1,2)]]); },
  ln:(x,p,r)=>'w = σ_h²/(σ_s² + σ_h²) = '+qs(qm(x,x))+'/('+(p.s*p.s)+' + '+qs(qm(x,x))+') = '+r});
/* watch-split: caution, the line measured from halfway between the centres, c = k − d′/2 */
nl('30·bio2.caution',{cite:'the watch-split technique',mk:()=>({d:pick([1,2,3,Q(5,2)])}),
  say:(p,x,nm)=>'a watcher’s inner reading is a bell of width 1, centred at 0 for a plain step and at d′ = '+qs(Q(p.d))+' for a double; the watcher presses when the reading passes a line '+nm+' widths above 0; give the caution c',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(x,qm(Q(p.d),Q(1,2))); return r.p>0&&ok_r30bio2(r)?r:null; },
  w:(x,p)=>W_r30bio2(qsub(x,qm(Q(p.d),Q(1,2))),[['the line is measured from the double step’s centre',qsub(x,Q(p.d))],['the line is taken as the caution itself',x],['half of d′ is added, not taken away',qa(x,qm(Q(p.d),Q(1,2)))],['the line is measured from the double step’s centre the other way',qsub(Q(p.d),x)]]),
  ln:(x,p,r)=>'c = k − d′/2 = '+qs(x)+' − '+qs(qm(Q(p.d),Q(1,2)))+' = '+r});
/* cell-curve: area under the trade-off curve, in hundredths, from a hundred pairs: pairs won plus half the ties */
nl('30·bio2.area',{cite:'the cell-curve technique',mk:()=>({t:pick([2,4,6,8,10,12])}),
  say:(p,x,nm)=>'one cell is shown ten times each way, a hundred pairs of counts; in '+nm+' pairs the favoured count is the larger and '+p.t+' pairs tie; give the area under its trade-off curve, in hundredths',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n+p.t<=100?Q(2*n+p.t,2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30bio2(Q(2*n+p.t,2),[['the ties are left out',Q(n)],['each tie is counted whole',Q(n+p.t)],['the pairs the opposite count wins are given',Q(100-n-p.t)],['the ties are taken away',n>p.t?Q(n-p.t):null]]); },
  ln:(x,p,r)=>'area = (won + ½ ties)/100 = ('+qs(x)+' + '+(p.t/2)+') hundredths = '+r});
sd('30·bio2.counts','30·bio2','noise scales, spreads and pair counts',()=>pick([pick([Q(1,2),1,2,3,6]),pick([2,4,6,3]),pick([Q(3,2),2,3,Q(5,2)]),pick([50,60,70,75,82,90])]));
//@st
const RAW_r30bio2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=60000;
const V_r30bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!RAW_r30bio2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* steadiness-weighting: the blend's spread, 1/σ² = 1/σ_s² + 1/σ_h²; with spreads 3 to 4 it is 4/5 or 3/5 of sight's */
const BL_r30bio2=[{h:Q(4,3),k:Q(4,5),avg:Q(7,6),pyth:Q(5,3)},{h:Q(3,4),k:Q(3,5),avg:Q(7,8),pyth:Q(5,4)}];
const BW_r30bio2=(x,c)=>{ const r=qm(x,c.k); return [r,V_r30bio2(r,[[qm(x,qe(c.h,Q(4,3))?Q(1):c.h),'the steadier cue’s spread is kept, as if the other added nothing'],[qm(x,c.avg),'the two spreads are averaged, half and half'],[qm(x,c.pyth),'the spreads are added in square, as for a difference, not a blend'],[qm(x,qm(c.k,c.k)),'the blend’s spread squared is given, the root not taken']])]; };
T('30·bio2.blend','30·bio2','degrees of angle','degrees of angle','the steadiness-weighting technique',
  q=>{ const v=q.v.p/q.v.q; if(v<=0||v>30) return null; const c=pk(BL_r30bio2.filter(c=>{ const [r,w]=BW_r30bio2(q.v,c); return RAW_r30bio2(r)&&w.length===3; })); return c?{c}:null; },
  p=>'that is the spread width with which sight alone places where a ball lands, and hearing alone places it with '+qs(p.c.h)+' times that spread, both centred on the truth; the best blend weights each by one over its spread squared, and one over the blend’s spread squared is the sum of theirs: find the blend’s spread width in degrees',
  (p,x)=>BW_r30bio2(x,p.c)[0],
  (p,x)=>BW_r30bio2(x,p.c)[1]);
//@src
S('30·bio2.s_sight','30·bio2','degrees of angle','placing a thrown ball by sight',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' times many throws into long grass at '+AT()+': by sight alone the landing place is read with a spread width of '+n+' degrees.'}; });
