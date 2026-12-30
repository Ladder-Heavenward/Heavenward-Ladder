/* 28·stat How Can a Few Runs Test Many Knobs? (statistics, rung 28). Techniques: sign-table, half-bell, tie, uphill-run, bowl-fit,
   mesh, nudging, reading-placement, balanced-halves.
   Numbers from the page: 2ᵏ runs, 2ᵏ − 1 effects, each effect a signed sum over 2ᵏ⁻¹ (over 4 for three knobs); a half table of 2ᵏ⁻¹
   runs; slopes half the effects (b₁ = 3, b₂ = 1.5); coded ±1 as ±20 °C and ±10 minutes, so a 20 °C step goes with 5 minutes; half-bell
   shares (i − ½)/m; spread over n cycles σ/√n, an effect clear of twice its spread after n > 4(σ/e)², 0.4% against 0.2% giving 16;
   S = 70 for six even readings on 0 to 10 and 150 for half at each end. Other codings, slopes, ranges and counts are cases.
   No link: the bowl's flat point needs two slope equations solved together; the mesh is drawn, not counted; the balanced-halves spread
   ends in a square root (√93.75). */
//@nl
const W_r28stat=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sign-table and tie: every combination of k two-level knobs is 2ᵏ runs; a half table is 2ᵏ⁻¹ */
nl('28·stat.runs',{cite:'the sign-table technique',mk:()=>({h:pick([0,1])}),
  say:(p,x,nm)=>p.h?'a two-level table for '+nm+' knobs is cut to the half chosen by one product of signs set to +; give how many runs the half needs':'every knob of '+nm+' is set low or high in every combination; give how many runs the full sign table needs',
  f:(x,p)=>{ const k=wh(x); return k&&k>=2&&k<=9?Q(Math.pow(2,k-p.h)):null; },
  w:(x,p)=>{ const k=wh(x), r=Math.pow(2,k-p.h); return W_r28stat(Q(r),[['the levels are added, not multiplied, so 2k is used',Q(2*k)],['k is squared, not 2 taken to the power k',Q(k*k)],[p.h?'the full table is given':'the effects, one fewer than the runs, are counted',Q(p.h?2*r:r-1)],['the power is one too high',Q(2*r)]]); },
  ln:(x,p,r)=>(p.h?'half of 2^'+qs(x)+' = 2^('+qs(x)+' − 1) = ':'2^'+qs(x)+' = ')+r});
/* sign-table: an effect is the signed sum of the results over 2ᵏ⁻¹ */
nl('28·stat.effect',{cite:'the sign-table technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'in a full two-level table of '+p.k+' knobs, the results added with a knob’s high-run signs and taken with its low-run signs come to '+nm+'; give that knob’s effect, the mean of the high runs less the mean of the low',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qd(x,Q(Math.pow(2,p.k-1))); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=Math.pow(2,p.k-1); return W_r28stat(qd(x,Q(n)),[['the sum is divided by every run, not half of them',qd(x,Q(2*n))],['the signed sum is taken as the effect',x],['the sum is halved, as a slope would be, and not divided by the runs',qd(x,Q(2))],['the sum is divided by one run too many',qd(x,Q(n+1))]]); },
  ln:(x,p,r)=>'effect = signed sum ÷ 2^'+(p.k-1)+' = '+qs(x)+' ÷ '+Math.pow(2,p.k-1)+' = '+r});
/* uphill-run: a sheet's slope in coded units is half the knob's effect */
nl('28·stat.slope',{cite:'the uphill-run technique',mk:()=>({}),
  say:(p,x,nm)=>'a knob coded −1 and +1 has effect '+nm+' on a two-level square; give the slope of the fitted flat sheet along that knob, in coded units',
  f:x=>{ if(!(x.p>0)) return null; const r=qd(x,Q(2)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r28stat(qd(x,Q(2)),[['the effect is taken as the slope, though −1 to +1 is two coded units',x],['the effect is doubled',qm(x,Q(2))],['the effect is quartered, as a signed sum over 4 would be',qd(x,Q(4))]]),
  ln:(x,p,r)=>'slope = effect ÷ 2 = '+qs(x)+' ÷ 2 = '+r});
/* half-bell: the i-th smallest of m effect sizes stands against the half-bell value with (i − ½)/m below it */
nl('28·stat.bell',{cite:'the half-bell technique',mk:()=>({m:pick([4,5,6])}),
  say:(p,x,nm)=>'the sizes of '+p.m+' effects from a single run of a two-level table are sorted, and one stands at place '+nm+' counting up from the smallest as place 1; give the share of the half-bell that lies below its plotting value',
  f:(x,p)=>{ const i=wh(x); return i&&i>=1&&i<=p.m?Q(2*i-1,2*p.m):null; },
  w:(x,p)=>{ const i=wh(x); return W_r28stat(Q(2*i-1,2*p.m),[['the half is not taken off the place, so i/m',Q(i,p.m)],['the place is counted from 0',Q(i-1,p.m)],['one is added to the count of effects, i/(m + 1)',Q(i,p.m+1)]]); },
  ln:(x,p,r)=>'(i − ½)/m = ('+qs(x)+' − ½)/'+p.m+' = '+r});
/* nudging: an effect clears twice its spread σ/√n once n is past 4(σ/e)² */
nl('28·stat.cycles',{cite:'the nudging technique',mk:()=>({}),
  say:(p,x,nm)=>'one cycle of a nudged square reads an effect with a spread of '+nm+' times the effect’s true size; averaged over n cycles the spread falls as one over √n: give the number of cycles past which the effect stands clear of twice its spread',
  f:x=>{ if(!(x.p>0)) return null; const r=qm(Q(4),qm(x,x)); return r.q<=12&&r.p<=999&&r.p>=1?r:null; },
  w:x=>W_r28stat(qm(Q(4),qm(x,x)),[['the ratio is not squared',qm(Q(2),x)],['the twice is left out',qm(x,x)],['the twice is not squared with the rest',qm(Q(2),qm(x,x))]]),
  ln:(x,p,r)=>'2σ/√n < e ⇔ n > 4(σ/e)² = 4 · '+qs(x)+'² = '+r});
/* reading-placement: n readings, half at each end of a range L, give S = n(L/2)² */
nl('28·stat.ends',{cite:'the reading-placement technique',mk:()=>({L:pick([2,4,6,10])}),
  say:(p,x,nm)=>'to pin a fitted line’s slope, '+nm+' readings are placed half at each end of a range 0 to '+p.L+'; give S, the sum of the squared gaps of the readings from their mean',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n%2===0&&n*p.L*p.L/4<=999?Q(n*p.L*p.L/4):null; },
  w:(x,p)=>{ const n=wh(x); return W_r28stat(Q(n*p.L*p.L/4),[['the gaps are not squared',Q(n*p.L/2)],['the gap is taken from one end, the whole range, not from the mean',Q(n*p.L*p.L)],['the squared gap is counted once, not for every reading',Q(p.L*p.L/4)]]); },
  ln:(x,p,r)=>'S = n(L/2)² = '+qs(x)+' · '+(p.L/2)+'² = '+r});
sd('28·stat.knobs','28·stat','knobs, signed sums and spread ratios',()=>pick([pick([2,3,4,5,6]),pick([4,6,8,12,16]),pick([Q(1,2),Q(1),Q(2),Q(3,2),Q(5,2),3])]));
//@st
const F_r28stat=v=>v.p/v.q;
const SI_r28stat=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r28stat(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r28stat=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r28stat(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* uphill-run: a step in heat, in coded units, goes with b₂/b₁ coded units of time */
const WU_r28stat=(x,c)=>{ const [c1,c2,b1,b2]=c, r=qm(qm(x,Q(c2,c1)),qd(b2,b1)); return V_r28stat(r,[[qm(x,qd(b2,b1)),'the uphill vector is used in raw units, not coded ones'],[qm(x,Q(c2,c1)),'the slopes are left out, as if the knobs mattered alike'],[qm(qm(x,Q(c2,c1)),qd(b1,b2)),'the slopes are used the wrong way up'],[qm(qm(x,Q(c1,c2)),qd(b2,b1)),'the codings are used the wrong way up']]); };
T('28·stat.step','28·stat','degrees','minutes','the uphill-run technique',
  q=>{ const v=F_r28stat(q.v); if(v<=0||v>200) return null; const c=pk([[20,10,Q(3),Q(3,2)],[20,10,Q(2),Q(1)],[10,5,Q(1),Q(1)],[25,10,Q(2),Q(1)],[20,10,Q(4),Q(3)],[10,10,Q(3),Q(1)]].filter(c=>SI_r28stat(qm(qm(q.v,Q(c[1],c[0])),qd(c[3],c[2])))&&WU_r28stat(q.v,c).length===3)); return c?{c1:c[0],c2:c[1],b1:c[2],b2:c[3]}:null; },
  p=>'that is a step in kiln heat along the uphill line of a fitted sheet whose slopes are '+qs(p.b1)+' along heat and '+qs(p.b2)+' along time, in coded units where ±1 means ±'+p.c1+' degrees and ±'+p.c2+' minutes: find the step in firing time that goes with it, in minutes',
  (p,x)=>qm(qm(x,Q(p.c2,p.c1)),qd(p.b2,p.b1)),
  (p,x)=>WU_r28stat(x,[p.c1,p.c2,p.b1,p.b2]));
//@src
S('28·stat.s_kiln','28·stat','degrees','a step up a kiln’s heat',()=>{ const n=pk([10,20,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' plans the next firing of tiles at '+AT()+': the kiln’s heat goes up '+n+' degrees.'}; });
