/* 21·marine3 Why Does a Ship Roll, Pitch and Heave? (boats and ships, rung 21). Techniques: rolling-period, roll-timing, meeting,
   bilge-keel, sloshing-tank, roll-fin, seakeeping, lashing. Numbers only from the page: T ≈ 0.8 B over the root of GM (spin reach about
   0.4 of the width B); five rolls in 105 s; GM goes as one over T²; deep-water waves run 1.56 m a second for each second of period,
   crests 1.56 T² apart (10 s: 156 m, 15.6 m a second); meeting period = crest gap over closing speed; keel 16 m from the rolling line
   moves at 16 times the turn rate; drag and fin lift go as speed squared; fins turn the ship by 2 × lift × arm; a wagon tips when the
   sideways push over the down one passes half its rail gauge over its height (1.44 m, 2 m: 0.36); chains carry mass times the excess.
   GMs are picked as squares (0.25, 1, 2.25, 4 m) so the root is exact; other widths, arms and pushes are made-up cases.
   No link: the sloshing-tank technique (a quarter-beat lag, a cos² that never changes sign) gives no amount to compute; the
   seakeeping technique's heave period carries 2π and a root; the bilge keel's top turn rate A·2π/T carries π. */
//@nl
const W3_r21marine3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21marine3=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* roll-timing: several full rolls timed together, the mean period is the total over the count */
nl('21·marine3.mean',{cite:'the roll-timing technique',mk:()=>({n:pick([4,5,6,8,10])}),
  say:(p,x,nm)=>'a ship’s '+p.n+' full rolls, each over and back, are timed together at '+nm+' seconds; give the mean rolling period in seconds',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(p.n)); return ok_r21marine3(r)&&r.p/r.q>=2?r:null; },
  w:(x,p)=>W3_r21marine3(qd(x,Q(p.n)),[['the total is multiplied by the count of rolls',qm(x,Q(p.n))],['a full roll is taken as one side to the other only, so each is counted twice',qd(x,Q(2*p.n))],['the rolls are counted as the gaps between them, one fewer',qd(x,Q(p.n-1))]]),
  ln:(x,p,r)=>'T = '+qs(x)+' ÷ '+p.n+' = '+r});
/* roll-timing: GM goes as one over the period squared, so stretching the period by k divides GM by k² */
nl('21·marine3.gmscale',{cite:'the roll-timing technique',mk:()=>pick([{k:Q(2),ks:'twice as long'},{k:Q(3,2),ks:'one and a half times as long'},{k:Q(1,2),ks:'half as long'},{k:Q(3),ks:'three times as long'}]),
  say:(p,x,nm)=>'a ship rolling with a certain period has a GM of '+nm+' m; loaded anew with the same factor and width, it rolls with a period '+p.ks+'; give its new GM in metres',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,qm(p.k,p.k)); return ok_r21marine3(r)?r:null; },
  w:(x,p)=>W3_r21marine3(qd(x,qm(p.k,p.k)),[['the period is not squared',qd(x,p.k)],['a longer period is taken to mean more GM',qm(x,qm(p.k,p.k))],['GM is taken to grow as the period',qm(x,p.k)]]),
  ln:(x,p,r)=>'GM goes as 1/T²: '+qs(x)+' ÷ ('+qs(p.k)+')² = '+r});
/* lashing: a load tips when the sideways push over the downward one passes half its base over the height of its weight */
nl('21·marine3.tip',{cite:'the lashing technique',mk:()=>({h:pick([2,3,4])}),
  say:(p,x,nm)=>'a load on a rolling deck stands on a base '+nm+' m wide, and its middle of weight is '+p.h+' m above the deck; give the share, sideways push over downward push, past which it tips over an edge of its base',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)||x.p/x.q>2*p.h) return null; const r=qd(x,Q(2*p.h)); return ok_r21marine3(r)?r:null; },
  w:(x,p)=>W3_r21marine3(qd(x,Q(2*p.h)),[['the whole base is used, not half of it',qd(x,Q(p.h))],['the height is set over half the base',qd(Q(2*p.h),x)],['half the base is taken as the share, the height left out',qd(x,Q(2))]]),
  ln:(x,p,r)=>'tips past (base ÷ 2) ÷ height = ('+qs(x)+' ÷ 2) ÷ '+p.h+' = '+r});
/* roll-fin: a fin's lift goes as the square of the water's speed past it */
nl('21·marine3.lift',{cite:'the roll-fin technique',mk:()=>pick([{k:Q(1,2),ks:'half as fast'},{k:Q(2),ks:'twice as fast'},{k:Q(1,3),ks:'a third as fast'},{k:Q(3,2),ks:'one and a half times as fast'}]),
  say:(p,x,nm)=>'a roll fin set at one angle lifts '+nm+' kilonewtons at sea speed; give its lift, in kilonewtons, when the ship goes '+p.ks,
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,qm(p.k,p.k)); return ok_r21marine3(r)?r:null; },
  w:(x,p)=>W3_r21marine3(qm(x,qm(p.k,p.k)),[['the lift is taken to go as the speed',qm(x,p.k)],['the square is turned over',qd(x,qm(p.k,p.k))],['the speed ratio is doubled, not squared',qm(x,qm(p.k,Q(2)))]]),
  ln:(x,p,r)=>'lift goes as v²: '+qs(x)+' × ('+qs(p.k)+')² = '+r});
sd('21·marine3.counts','21·marine3','timed rolls, GMs, base widths and lifts',()=>pick([pick([60,75,84,90,105,120]),pick([1,2,3,4,6]),pick([Q(3,2),Q(2),Q(3)])]));
//@st
const OK_r21marine3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21marine3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21marine3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21marine3=a=>a.p/a.q, S_r21marine3=(a,b)=>qa(a,qm(b,Q(-1))), qlt_r21marine3=(a,b)=>a.p*b.q<b.p*a.q;
/* rolling-period: a ship's width to its rolling period, T ≈ 0.8 B over the root of GM; GM picked as a square */
T('21·marine3.roll','21·marine3','metres','seconds','the rolling-period technique',
  q=>{ const c=pk([[Q(1,4),Q(1,2),'0.25'],[Q(1),Q(1),'1'],[Q(9,4),Q(3,2),'2.25'],[Q(4),Q(2),'4']].filter(([g,s])=>{ const v=qd(qm(q.v,Q(4,5)),s); return F_r21marine3(q.v)>=8&&F_r21marine3(q.v)<=60&&F_r21marine3(v)>=5&&F_r21marine3(v)<=60&&OK_r21marine3(v,'seconds'); })); return c?{g:c[0],s:c[1],gs:c[2]}:null; },
  p=>'that is the width of a ship whose GM is '+p.gs+' m; its spin reach about the rolling line, water carried round included, is about 0.4 of its width, so its rolling period is about 0.8 times its width over the square root of GM: find the rolling period in seconds',
  (p,x)=>qd(qm(x,Q(4,5)),p.s),
  (p,x)=>V_r21marine3(qd(qm(x,Q(4,5)),p.s),'seconds',[[qd(qm(x,Q(4,5)),p.g),'GM is used without its square root'],[qm(qm(x,Q(4,5)),p.s),'the root of GM is multiplied in, as if more GM rolled slower'],[qd(x,p.s),'the factor 0.8 is left out'],[qd(qm(x,Q(2,5)),p.s),'the spin reach’s 0.4 is used in place of the factor 0.8']]));
/* roll-timing: a timed rolling period to GM, the square of the factor times the width over the period */
T('21·marine3.gm','21·marine3','seconds','metres','the roll-timing technique',
  (q,c)=>{ const B=pk([20,25,30,35,40,45].filter(B=>{ const r=qd(Q(4*B,5),q.v), g=qm(r,r); return F_r21marine3(q.v)>=5&&F_r21marine3(q.v)<=40&&F_r21marine3(g)>=0.2&&F_r21marine3(g)<=6&&OK_r21marine3(g,'metres'); })); return B?{B}:null; },
  p=>'that is the mean rolling period timed at sea for a ship '+p.B+' m wide whose factor is 0.8; GM is the square of the factor times the width over the period: find GM in metres',
  (p,x)=>{ const r=qd(Q(4*p.B,5),x); return qm(r,r); },
  (p,x)=>{ const r=qd(Q(4*p.B,5),x), r2=qd(Q(p.B),x); return V_r21marine3(qm(r,r),'metres',[[r,'the ratio is not squared'],[qm(r2,r2),'the factor 0.8 is left out'],[qd(qm(Q(4*p.B,5),Q(4*p.B,5)),x),'only the top is squared, the period left as it is'],[qm(qi(r),qi(r)),'the ratio is turned over']]); });
/* meeting: a swell's period to the gap between its crests on deep water, 1.56 m for each second of period, times the period */
T('21·marine3.crest','21·marine3','seconds','metres','the meeting technique',
  (q,c)=>{ const v=qm(qm(q.v,q.v),Q(39,25)); return F_r21marine3(q.v)>=3&&F_r21marine3(q.v)<=25&&OK_r21marine3(v,'metres')?{}:null; },
  ()=>'that is the period of a swell on deep water, the time between crests passing a fixed buoy; such waves run about 1.56 m a second for each second of period, so the crests are that speed times the period apart: find the gap between crests in metres',
  (p,x)=>qm(qm(x,x),Q(39,25)),
  (p,x)=>V_r21marine3(qm(qm(x,x),Q(39,25)),'metres',[[qm(x,Q(39,25)),'the crests’ speed is given, not the gap'],[qm(x,Q(78,25)),'the period is doubled, not squared'],[qd(qm(x,x),Q(39,25)),'the period squared is divided by 1.56']]));
/* meeting: the speed at which ship and crests close to the meeting period, the crest gap over the closing speed */
T('21·marine3.meet','21·marine3','metres a second','seconds','the meeting technique',
  q=>{ const c=pk([[5,'7.8',Q(39,5),39],[10,'15.6',Q(78,5),156],[15,'23.4',Q(117,5),351]].filter(([t,cs,cv,L])=>{ const v=qd(Q(L),q.v); return qlt_r21marine3(q.v,cv)&&F_r21marine3(v)>=2&&F_r21marine3(v)<=60&&OK_r21marine3(v,'seconds'); })); return c?{t:c[0],cs:c[1],c:c[2],L:c[3]}:null; },
  p=>'that is the speed at which a ship running with a swell closes on its crests; the crests run '+p.cs+' m a second and are '+p.L+' m apart, and the meeting period is the gap over the closing speed: find the meeting period in seconds',
  (p,x)=>qd(Q(p.L),x),
  (p,x)=>V_r21marine3(qd(Q(p.L),x),'seconds',[[Q(p.t),'the period at a fixed buoy is used, as if the ship stood still'],[qd(Q(p.L),S_r21marine3(p.c,x)),'the gap is divided by the ship’s own speed'],[qd(Q(p.L),qa(p.c,S_r21marine3(p.c,x))),'the ship’s speed is added, as if heading into the swell']]));
/* meeting: a ship's speed to the speed at which it closes on the crests, added heading into them, taken off running with them */
T('21·marine3.close','21·marine3','metres a second','metres a second','the meeting technique',
  (q,c)=>{ const m=pk([[Q(39,5),'7.8','into'],[Q(39,5),'7.8','with'],[Q(78,5),'15.6','into'],[Q(78,5),'15.6','with'],[Q(117,5),'23.4','with'],[Q(117,5),'23.4','into'],[Q(156,5),'31.2','with'],[Q(156,5),'31.2','into']].filter(([cv,cs,h])=>{ const v=h==='into'?qa(cv,q.v):S_r21marine3(cv,q.v); return F_r21marine3(q.v)>=1/2&&F_r21marine3(q.v)<=30&&F_r21marine3(v)>=1&&OK_r21marine3(v,'metres a second'); })); return m?{c:m[0],cs:m[1],h:m[2]}:null; },
  p=>'that is the speed of a ship '+(p.h==='into'?'heading into':'running with')+' a swell whose crests run '+p.cs+' m a second; the meeting period is set by the speed at which crests and ship close: find that closing speed in metres a second',
  (p,x)=>p.h==='into'?qa(p.c,x):S_r21marine3(p.c,x),
  (p,x)=>{ const r=p.h==='into'?qa(p.c,x):S_r21marine3(p.c,x); return V_r21marine3(r,'metres a second',[[p.h==='into'?S_r21marine3(p.c,x):qa(p.c,x),p.h==='into'?'the ship’s speed is taken off, as if running with the swell':'the ship’s speed is added, as if heading into the swell'],[p.c,'the ship’s own speed is left out'],[x,'the ship’s speed is taken as the closing speed'],[qm(x,Q(2)),'the ship’s speed is counted twice']]); },{par:1});
/* bilge-keel: the roll's turn rate to the keel's speed through the water, its distance from the rolling line times the turn rate */
T('21·marine3.keel','21·marine3','radians a second','metres a second','the bilge-keel technique',
  q=>{ const r=pk([8,10,12,14,15,16,18,20].filter(r=>{ const v=qm(q.v,Q(r)); return F_r21marine3(q.v)<=2&&F_r21marine3(v)>=0.5&&F_r21marine3(v)<=30&&OK_r21marine3(v,'metres a second'); })); return r?{r}:null; },
  p=>'that is the turn rate of a rolling ship, and a bilge keel along the turn of its bilge sits '+p.r+' m from the rolling line; a point that far out moves at that distance times the turn rate: find the keel’s speed through the water in metres a second',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r21marine3(qm(x,Q(p.r)),'metres a second',[[qd(x,Q(p.r)),'the turn rate is divided by the distance'],[qm(x,Q(2*p.r)),'the distance across the ship from keel to keel is used'],[qm(x,Q(p.r*p.r)),'the distance is squared, as drag squares the speed']]));
/* bilge-keel: drag goes as the square of the roll's speed, so a roll k times as fast drags k² times as hard */
T('21·marine3.drag','21·marine3','newtons','newtons','the bilge-keel technique',
  (q,c)=>{ const k=pk([[Q(1,2),'half'],[Q(2),'twice'],[Q(3,2),'one and a half times'],[Q(3),'three times']].filter(([k])=>OK_r21marine3(qm(q.v,qm(k,k)),'newtons'))); return k?{k:k[0],ks:k[1]}:null; },
  p=>'that is the top drag on a ship’s bilge keels in one roll; drag grows as the square of the speed, and a roll of '+p.ks+' the size, at the same period, sweeps the keels '+p.ks+' as fast: find the new top drag in newtons',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r21marine3(qm(x,qm(p.k,p.k)),'newtons',[[qm(x,p.k),'the drag is taken to grow as the speed'],[qd(x,qm(p.k,p.k)),'the square is turned over'],[qm(x,qm(p.k,Q(2))),'the speed ratio is doubled, not squared']]));
/* roll-fin: one fin's lift to the turning effect of the pair, one up and one down: 2 × lift × arm */
T('21·marine3.fin','21·marine3','newtons','newton metres of turning push','the roll-fin technique',
  q=>{ const a=pk([5,6,8,10,12].filter(a=>{ const v=qm(q.v,Q(2*a)); return F_r21marine3(v)<=60000&&v.q<=12; })); return a?{a}:null; },
  p=>'that is the lift on each of a pair of roll fins, turned one up and one down, each '+p.a+' m from the rolling line; the pair turns the ship by the lift times twice its arm: find that turning effect in newton metres',
  (p,x)=>qm(x,Q(2*p.a)),
  (p,x)=>V_r21marine3(qm(x,Q(2*p.a)),'newton metres of turning push',[[qm(x,Q(p.a)),'only one fin is counted'],[qd(x,Q(p.a)),'the lift is divided by the arm'],[qm(x,Q(4*p.a)),'each fin is counted with twice the arm']]));
/* lashing: a load's mass to the pull its chains carry, the mass times the sideways push it cannot hold itself */
T('21·marine3.chain','21·marine3','tonnes','kilonewtons','the lashing technique',
  (q,c)=>{ const m=pk([[4,3],[5,4],[9,8],[9,7],[6,5]].filter(([s,t])=>{ const v=qm(q.v,Q(s-t)); return F_r21marine3(q.v)<=200&&OK_r21marine3(v,'kilonewtons'); })); return m?{s:m[0],t:m[1]}:null; },
  p=>'that is the mass of a load lashed on a rolling ferry; at the end of the worst roll it is pushed sideways with '+p.s+' newtons for each kilogram, of which its own base can hold back '+p.t+', and the chains must carry its mass times the rest: find that pull in kilonewtons',
  (p,x)=>qm(x,Q(p.s-p.t)),
  (p,x)=>V_r21marine3(qm(x,Q(p.s-p.t)),'kilonewtons',[[qm(x,Q(p.s)),'the base’s hold is left out'],[qm(x,Q(p.t)),'the base’s hold is taken as the pull'],[qm(x,Q(p.s+p.t)),'the base’s hold is added to the push']]));
//@src
S('21·marine3.s_width','21·marine3','metres','a ship’s width',()=>{ const n=pk([20,25,30,32,40,45]), w=pk(WHO); return {v:Q(n),story:w+' reads a ship’s width off its plans at '+AT()+': '+n+' m.'}; });
S('21·marine3.s_roll','21·marine3','seconds','a timed roll',()=>{ const n=pk([12,15,16,18,20,24]), w=pk(WHO); return {v:Q(n),story:w+' times a ship’s rolls in a calm sea at '+AT()+' and takes the mean: '+n+' seconds a full roll.'}; });
S('21·marine3.s_load','21·marine3','tonnes','a load to lash',()=>{ const n=pk([20,30,40,60,90]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded trailer before it is lashed on a ferry at '+AT()+': '+n+' tonnes.'}; });
S('21·marine3.s_swell','21·marine3','seconds','a swell’s period',()=>{ const n=pk([5,10,15,20]), w=pk(WHO); return {v:Q(n),story:w+' times the crests of a deep-water swell passing a fixed buoy at '+AT()+': one every '+n+' seconds.'}; });
