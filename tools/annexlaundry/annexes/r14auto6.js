/* 14·auto6 How Is a Bicycle Frame Sized and Built? (road vehicles, rung 14). Techniques: fit, trail, triangle, chain-pull, tube-wall, derailleur.
   Numbers only from the page: stack 55.5 or 57.0 cm with spacers 3.5 or 2.0 cm, reach 38.0 or 38.8 cm with stems 9 or 8 cm; trail 57 mm at
   45 mm offset, about a millimetre less for each millimetre more offset; 800 N, balance point 40 cm ahead of the back axle and 100 cm up,
   wheelbase 100 cm, braking at half of g, fork crown 0.68 m up; 700 N on a 17 cm crank; wall areas 55, 60 and 90 mm²; rings 50 and 34,
   cogs 11 to 32, half a link a tooth, chain plus two links, rounded up to even. Other crank lengths, crown heights and ring radii are cases.
   No link: the chain-pull ring radius is teeth times link over 2π, never exact, so the ring's radius is dealt as a case; the tube-wall
   area is π times width times wall, so the page's areas are used as they stand. */
//@nl
const W_r14auto6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||q.q<1||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* trail: 57 mm at 45 mm offset, each extra millimetre of offset takes about a millimetre off */
nl('14·auto6.trail',{cite:'the trail technique',mk:()=>({}),
  say:(p,x,nm)=>'on a frame whose head tube leans at 73 degrees, with a wheel 34 cm in radius, a fork of 45 mm offset gives 57 mm of trail, and each extra millimetre of offset takes about a millimetre off it; give the trail, in mm, with a fork of '+nm+' mm offset',
  f:x=>{ const n=wh(x); return n!==null&&n>=30&&n<=70?Q(102-n):null; },
  w:x=>{ const n=wh(x); return W_r14auto6(Q(102-n),[['more offset is taken to give more trail',n+12],['the offset is taken to leave the trail as it was',57],['the offset is added to the trail',57+n],['the offset is read as the trail',n]]); },
  ln:(x,p,r)=>'57 − ('+qs(x)+' − 45) = '+r});
/* derailleur: capacity is the difference of the rings plus the difference of the cogs */
nl('14·auto6.cage',{cite:'the derailleur technique',mk:()=>pick([{a:11,b:32},{a:11,b:28},{a:12,b:25},{a:11,b:34},{a:11,b:30}]),
  say:(p,x,nm)=>'a bicycle has chainrings of '+nm+' and 34 teeth and cogs from '+p.a+' to '+p.b+'; give the teeth of difference the rear derailleur’s cage must take up',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=36&&n<=80?Q(n-34+p.b-p.a):null; },
  w:(x,p)=>{ const n=wh(x), r=n-34+p.b-p.a; return W_r14auto6(Q(r),[['only the rings are counted',n-34],['only the cogs are counted',p.b-p.a],['half a link a tooth is applied, halving the teeth',(r%2===0)?r/2:null],['the big ring and big cog are added, not their differences',n+p.b]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 34) + ('+p.b+' − '+p.a+') = '+r});
/* derailleur: the chain is sized on the largest pair: span links + (ring + cog) ÷ 2 + 2, rounded up to an even count */
nl('14·auto6.chain',{cite:'the derailleur technique',mk:()=>pick([{R:50,C:32},{R:50,C:28},{R:52,C:36},{R:46,C:28},{R:48,C:32}]),
  say:(p,x,nm)=>'spanning the chain stay twice takes '+nm+' links of chain, and the largest pair is a '+p.R+' ring with a '+p.C+' cog; a chain wraps about half a link for each tooth, gets two links to spare, and must be an even count: give the links it needs',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<40||n>90) return null; const t=n+(p.R+p.C)/2+2; return Q(Math.ceil(t/2)*2); },
  w:(x,p)=>{ const n=wh(x), t=n+(p.R+p.C)/2+2, r=Math.ceil(t/2)*2; return W_r14auto6(Q(r),[['the two spare links are left off',Math.ceil((t-2)/2)*2],['the chain is sized on the small ring and the small cog',Math.ceil((n+22.5+2)/2)*2],['the teeth are counted as whole links, not half',Math.ceil((n+p.R+p.C+2)/2)*2],['the count is rounded down to even',Math.floor(t/2)*2]]); },
  ln:(x,p,r)=>qs(x)+' + ('+p.R+' + '+p.C+') ÷ 2 + 2 = '+(wh(x)+(p.R+p.C)/2+2)+', up to an even count: '+r});
sd('14·auto6.counts','14·auto6','offsets in mm, ring teeth and chain links',()=>pick([38,40,42,44,45,46,48,50,52,53,55,60,64,65]));
//@st
SING['newton metres of bending']='newton metre of bending';
const DC_r14auto6=v=>String(+(v.p/v.q).toFixed(4));
const SI_r14auto6=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<(lo==null?-9:lo)||E>(hi==null?9:hi)) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r14auto6=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r14auto6(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r14auto6=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r14auto6(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fit: a frame's stack (or reach) to the bars' height (or distance ahead), plus the spacers (or the stem) */
T('14·auto6.fit','14·auto6','centimetres','centimetres','the fit technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<25||qf(q.v)>80) return null; const cs=(qf(q.v)>=45?[{k:'stack',s:Q(7,2)},{k:'stack',s:Q(2)},{k:'stack',s:Q(3)}]:[{k:'reach',s:Q(9)},{k:'reach',s:Q(8)},{k:'reach',s:Q(10)}]).filter(p=>OK_r14auto6(qa(q.v,p.s))); return cs.length?pk(cs):null; },
  p=>p.k==='stack'?'that is a road frame’s stack, the height of the top of its head tube above the crank axle; the bars sit on '+DC_r14auto6(p.s)+' cm of spacers above it: find the bars’ height above the crank axle in centimetres'
    :'that is a road frame’s reach, how far the top of its head tube lies ahead of the crank axle; a level stem '+DC_r14auto6(p.s)+' cm long carries the bars on: find how far ahead of the crank axle the bars sit, in centimetres',
  (p,x)=>qa(x,p.s),
  (p,x)=>V_r14auto6(qa(x,p.s),[[qa(x,qm(p.s,Q(-1))),(p.k==='stack'?'the spacers are':'the stem is')+' taken off instead of added'],[qa(x,qm(p.s,Q(2))),(p.k==='stack'?'the spacers are':'the stem is')+' counted twice'],[qm(x,Q(2)),'the frame’s '+p.k+' is doubled, as if measured to both ends of the head tube'],[p.s,'only the '+(p.k==='stack'?'spacers are':'stem is')+' counted, as if the frame’s '+p.k+' were a tube length that does not matter']]),{par:1});
/* triangle: the weight of rider and bicycle to the front tyre's load braking at half of g: W(a + h/2)/L */
T('14·auto6.brake','14·auto6','newtons','newtons','the triangle technique',
  (q,c)=>{ if(qf(q.v)<300||qf(q.v)>3000) return null; const cs=[[40,100],[40,90],[45,100],[35,110],[50,100],[40,110]].map(([a,h])=>({a,h})).filter(p=>{ const r=qm(q.v,Q(2*p.a+p.h,200)); return OK_r14auto6(r,[0,-6])&&V_r14auto6(r,[[qm(q.v,Q(p.a,100)),''],[qm(q.v,Q(p.h,200)),''],[qm(q.v,Q(200-2*p.a+p.h,200)),'']],[0,-6]).length>=2; }); return cs.length?pk(cs):null; },
  p=>'that is the weight of a rider and bicycle whose balance point is '+p.a+' cm ahead of the back axle and '+p.h+' cm above the road, the axles 100 cm apart; braking hard on the front brake at half of g moves the weight times a half times the height over the wheelbase onto the front: find the front tyre’s load in newtons',
  (p,x)=>qm(x,Q(2*p.a+p.h,200)),
  (p,x)=>V_r14auto6(qm(x,Q(2*p.a+p.h,200)),[[qm(x,Q(p.a,100)),'only the standing share is found, the braking left out'],[qm(x,Q(p.h,200)),'only the load moved forward is counted'],[qm(x,Q(200-2*p.a+p.h,200)),'the ratio is not reversed: the back axle’s distance is used for the front share'],[qm(x,Q(p.a+p.h,100)),'the half of g is left out']],[0,-6]));
/* triangle: the braking push along the road to the bending about the fork's crown, push times the crown's height */
T('14·auto6.crown','14·auto6','newtons','newton metres of bending','the triangle technique',
  (q,c)=>{ if(qf(q.v)<100||qf(q.v)>3000) return null; const h=pk([Q(17,25),Q(3,5),Q(13,20),Q(7,10)].filter(h=>OK_r14auto6(qm(q.v,h))&&qf(q.v)<=2000&&V_r14auto6(qm(q.v,h),[[qd(q.v,h),''],[qm(q.v,qm(h,Q(2))),''],[q.v,'']]).length>=2)); return h?{h}:null; },
  p=>'that is the push of the road back on a front tyre in hard braking, acting along the road '+DC_r14auto6(p.h)+' m below the fork’s crown; it bends the fork backwards about the crown by the push times that height: find the bending in newton metres',
  (p,x)=>qm(x,p.h),
  (p,x)=>V_r14auto6(qm(x,p.h),[[qd(x,p.h),'the push is divided by the height instead of multiplied'],[qm(x,qm(p.h,Q(2))),'both fork blades are counted as bent by the whole push'],[x,'the height is left out, the push taken as the bending'],[qm(x,qm(p.h,Q(100))),"the height is left in centimetres"]]));
/* chain-pull: the pedal force to the pedal's turning effect, force times crank length */
T('14·auto6.pedal','14·auto6','newtons','newton metres of turning push','the chain-pull technique',
  (q,c)=>{ const l=pk([Q(17,100),Q(33,200),Q(7,40),Q(69,400)].filter(l=>qf(q.v)>=100&&qf(q.v)<=3000&&OK_r14auto6(qm(q.v,l))&&V_r14auto6(qm(q.v,l),[[qm(q.v,qm(l,Q(2))),''],[qm(q.v,qm(l,Q(100))),''],[qd(q.v,l),'']]).length>=2)); return l?{l}:null; },
  p=>'that is a rider’s push on a pedal at the front of its circle, on a crank '+DC_r14auto6(qm(p.l,Q(100)))+' cm long; the pedal’s turning effect is the push times the crank’s length: find it in newton metres',
  (p,x)=>qm(x,p.l),
  (p,x)=>V_r14auto6(qm(x,p.l),[[qm(x,qm(p.l,Q(2))),'both cranks are counted, though only one pedal is pushed'],[qm(x,qm(p.l,Q(100))),'the crank is left in centimetres'],[qd(x,p.l),'the push is divided by the crank instead of multiplied'],[qm(x,qd(p.l,Q(2))),'the crank is halved, as if the push acted at its middle']]));
/* chain-pull: the turning effect on the chainring to the chain's pull, over the ring's radius (the radius dealt as a case) */
T('14·auto6.pull','14·auto6','newton metres of turning push','newtons','the chain-pull technique',
  (q,c)=>{ if(qf(q.v)<5||qf(q.v)>1000) return null; const r=pk([Q(2,25),Q(1,10),Q(1,8),Q(3,40),Q(7,100)].filter(r=>OK_r14auto6(qd(q.v,r),[0,-6])&&V_r14auto6(qd(q.v,r),[[qm(q.v,r),''],[qd(q.v,qm(r,Q(2))),''],[qd(q.v,qm(r,Q(1000))),'']],[0,-6]).length>=2)); return r?{r}:null; },
  p=>'that is the turning effect a pedal puts on a crank and the chainring it turns with; the chain leaves the ring '+qs(qm(p.r,Q(1000)))+' mm from its middle, its radius, and the chain’s pull times that radius matches the turning effect: find the chain’s pull in newtons',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14auto6(qd(x,p.r),[[qm(x,p.r),'the turning effect is multiplied by the radius instead of divided'],[qd(x,qm(p.r,Q(2))),'the ring’s width across is used for its radius'],[qd(x,qm(p.r,Q(1000))),'the radius is left in millimetres'],[qd(x,Q(17,100)),'the crank’s 17 cm is used where the ring’s radius belongs']],[0,-6]));
/* tube-wall: a push or pull along a tube to the load on each square millimetre of its wall (the page's wall areas) */
T('14·auto6.wall','14·auto6','newtons','megapascals','the tube-wall technique',
  (q,c)=>{ if(qf(q.v)<50||qf(q.v)>10000) return null; const A=pk([55,60,90].filter(A=>OK_r14auto6(qd(q.v,Q(A)),[6,-3,9])&&V_r14auto6(qd(q.v,Q(A)),[[qm(q.v,Q(A)),''],[qd(q.v,Q(2*A)),''],[qd(q.v,Q(A,100)),'']],[6,-3,9]).length>=2)); return A?{A}:null; },
  p=>'that is the push along a frame tube whose wall, unrolled, has an area of '+p.A+' square millimetres; a newton on each square millimetre is a megapascal: find the load on each square millimetre in megapascals',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r14auto6(qd(x,Q(p.A)),[[qm(x,Q(p.A)),'the push is multiplied by the area instead of divided'],[qd(x,Q(2*p.A)),'the push is shared as if two walls carried it'],[qd(x,Q(p.A,100)),'the area is taken in square centimetres'],[qd(x,Q(2*p.A,3)),'the end wall is taken for the thinner middle']],[6,-3,9]));
//@src
S('14·auto6.s_stack','14·auto6','centimetres','a frame’s stack from a maker’s table',()=>{ const n=pk([53,54,55,56,57,58,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a maker’s table at '+AT()+': a road frame’s stack, the height of the top of its head tube above the crank axle, is '+n+' cm.'}; });
S('14·auto6.s_rider','14·auto6','newtons','a rider and bicycle',()=>{ const n=pk([600,700,750,800,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a rider with a road bicycle at '+AT()+': '+n+' newtons together.'}; });
S('14·auto6.s_pedal','14·auto6','newtons','a push on a pedal',()=>{ const n=pk([400,500,600,700,800]), w=pk(WHO); return {v:Q(n),story:w+' climbs out of the saddle at '+AT()+', standing with '+n+' newtons on one pedal.'}; });
