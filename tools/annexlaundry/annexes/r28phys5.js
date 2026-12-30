/* 28·phys5 How Do Coils Measure and Shape a Field? (physics, rung 28). Techniques: piece-by-piece, coil-compass, flat-field,
   turning-row, self-cancelling, hum-cancelling, gap, one-winding, clip-on, power-balance.
   Numbers from the page: one winding 230 V to 115 V, 5 A and 10 A, shared part 10 − 5 = 5 A, share transformed 1 − 1/a (a = 230/207
   gives a tenth); a 12 V winding in the line turns 230 V into 242 V; hum 20 mV a coil, 5% unequal leaves 1 mV; iron path 0.2 m at
   μᵣ about 2000 counts as 0.1 mm of air against a 1 mm gap, so the gap keeps 1/11 of the inductance and lets about 11 times the current
   through before the iron fills; swing squares stand as the total fields; outer coils 49 turns for every 64 of the middle one;
   the balance's dΦ/dz = U/v = 0.8 V over 2 mm/s = 400 newtons an amp. Turn counts, coil ratios and currents other than these are cases.
   No link: piece-by-piece and the coil field μ₀NI/(2R) carry π and roots; the compass angle needs tan 57.5°; the turning row's
   e^(−2πy/λ) carries π; the self-cancelling leftover is only "about a fiftieth"; the iron-free coil's voltage carries 2π × 50. */
//@nl
const W_r28phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r28phys5=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* one-winding: the share of the power the winding handles, 1 − 1/a */
nl('28·phys5.share',{cite:'the one-winding technique',mk:()=>({}),
  say:(p,x,nm)=>'a one-winding transformer is tapped so its high and low voltages stand in the ratio '+nm+'; give the share of the power its winding handles, the rest passing straight along the wire',
  f:x=>x.p>x.q&&x.q<=12?G_r28phys5(Q(x.p-x.q,x.p)):null,
  w:x=>W_r28phys5(Q(x.p-x.q,x.p),[['the share passing straight through, 1/a, is given instead',Q(x.q,x.p)],['the winding is taken to handle all the power, as two windings do',Q(1)],['the ratio less one is taken as the share',Q(x.p-x.q,x.q)]]),
  ln:(x,p,r)=>'share = 1 − 1/a = 1 − 1/'+qs(x)+' = '+r});
/* coil-compass: swing squares stand as the total fields, so a coil adding (k² − 1) times the earth's field speeds the swings k times */
nl('28·phys5.swing',{cite:'the coil-compass technique',mk:()=>{ const k=pick([Q(2),Q(3),Q(3,2),Q(5,4),Q(4,3)]); return {k,e:qa(qm(k,k),Q(-1))}; },
  say:(p,x,nm)=>'a compass needle makes '+nm+' swings a minute in the earth’s level field alone; a coil set along that field adds '+qs(p.e)+' times the earth’s field, and the squares of the swing rates stand as the total fields; give the swings a minute with the coil on',
  f:(x,p)=>x.p>0?G_r28phys5(qm(x,p.k)):null,
  w:(x,p)=>W_r28phys5(qm(x,p.k),[['the swing rates, not their squares, are taken to stand as the fields',qm(x,qm(p.k,p.k))],['the coil’s field alone is used, not the total',qm(x,p.e)],['the coil is taken to slow the needle',qd(x,p.k)]]),
  ln:(x,p,r)=>'f₂ = f₁ √((B_h + B_c)/B_h) = '+qs(x)+' · √'+qs(qm(p.k,p.k))+' = '+r});
/* flat-field: the outer coils of three take 49 turns for every 64 of the middle one */
nl('28·phys5.outer',{cite:'the flat-field technique',mk:()=>({}),
  say:(p,x,nm)=>'three coils are set to cancel the field’s z² and z⁴ terms, the middle one wound with '+nm+' turns; the outer coils take 49 turns for every 64 of the middle one: give the turns on each outer coil',
  f:x=>{ const n=wh(x); return n&&n>0&&n%64===0?Q(n*49/64):null; },
  w:x=>{ const n=wh(x); return W_r28phys5(Q(n*49/64),[['the outer coils are wound like the middle one, as in a pair a radius apart',Q(n)],['the square root of the share, 7/8, is used, as if it were a ratio of radii',Q(n*7/8)],['the difference, 15 for every 64, is given',Q(n*15/64)]]); },
  ln:(x,p,r)=>'outer turns = '+qs(x)+' · 49/64 = '+r});
/* gap: the share of the no-gap inductance kept when a gap is cut, the iron's path counting as e mm of air */
nl('28·phys5.gap',{cite:'the gap technique',mk:()=>({g:pick([Q(1),Q(2),Q(1,2)])}),
  say:(p,x,nm)=>'an iron loop’s path counts, through its 1/μᵣ, as '+nm+' mm of air, and a gap of '+qs(p.g)+' mm is cut in it; inductance goes as one over the total hindrance: give the share of the no-gap inductance the coil keeps',
  f:(x,p)=>x.p>0?G_r28phys5(qd(x,qa(x,p.g))):null,
  w:(x,p)=>W_r28phys5(qd(x,qa(x,p.g)),[['the gap’s share of the hindrance is given',qd(p.g,qa(x,p.g))],['the iron is compared with the gap alone, not the total',qd(x,p.g)],['the share is turned upside down',qd(qa(x,p.g),x)]]),
  ln:(x,p,r)=>'L_gap/L = e/(e + g) = '+qs(x)+'/('+qs(x)+' + '+qs(p.g)+') = '+r});
sd('28·phys5.ratios','28·phys5','voltage ratios, swing rates, turns and air lengths',()=>pick([pick([Q(2),Q(3,2),Q(4,3),Q(5,4),Q(10,9),Q(6,5)]),pick([6,8,10,12,20]),pick([64,128,192,256,320,640]),pick([Q(1,10),Q(1,5),Q(1,2),Q(1)])]));
//@st
const F_r28phys5=v=>v.p/v.q;
const SI_r28phys5=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r28phys5(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r28phys5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r28phys5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['newtons an amp']='newton an amp';
/* one-winding: the load's current to the current in the shared lower part, x(1 − 1/a) */
const WT_r28phys5=(x,a)=>V_r28phys5(qm(x,qa(Q(1),qn(qi(a)))),[[x,'the lower part is taken to carry the whole load current, as a separate winding would'],[qd(x,a),'the supply’s current is given'],[qm(x,qa(Q(1),qi(a))),'the two currents are added, not taken one from the other'],[qm(x,a),'the ratio is used the wrong way up']]);
T('28·phys5.tap','28·phys5','amps','amps','the one-winding technique',
  q=>{ const v=F_r28phys5(q.v); if(v<=0||v>500) return null; const a=pk([Q(2),Q(3,2),Q(4,3),Q(5,4),Q(10,9)].filter(a=>SI_r28phys5(qm(q.v,qa(Q(1),qn(qi(a)))))&&WT_r28phys5(q.v,a).length===3)); return a?{a}:null; },
  p=>'that is the current a load draws from the low tap of a one-winding transformer whose high and low voltages stand in the ratio '+qs(p.a)+'; the supply carries that current over '+qs(p.a)+', and the shared lower part carries the difference of the two: find the current in the shared part, in amps',
  (p,x)=>qm(x,qa(Q(1),qn(qi(p.a)))),
  (p,x)=>WT_r28phys5(x,p.a));
/* one-winding: a small winding of v volts in the line adds its volts to the supply */
T('28·phys5.boost','28·phys5','volts','volts','the one-winding technique',
  (q,c)=>{ const v=F_r28phys5(q.v); if(v<20||v>1000) return null; const s=pk([6,12,24].filter(s=>4*s<=v&&SI_r28phys5(qa(q.v,Q(s)))&&SI_r28phys5(qa(q.v,Q(-s)))&&SI_r28phys5(qa(q.v,Q(2*s))))); return s?{s}:null; },
  p=>'that is a supply voltage, and the '+p.s+' V winding of a small transformer is wired into the line so as to add its volts: find the voltage the load gets',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r28phys5(qa(x,Q(p.s)),[[qa(x,Q(-p.s)),'the winding is taken to take its volts away'],[qa(x,Q(2*p.s)),'the small winding’s volts are counted twice'],[qm(x,Q(p.s)),'the volts are multiplied, as if the small winding set a ratio']]),{par:1});
/* clip-on: an iron ring round one bar is a transformer of one turn to N */
const WC_r28phys5=(x,N)=>V_r28phys5(qd(x,Q(N)),[[qm(x,Q(N)),'the turns are taken to multiply the current'],[x,'the ring is taken to pass the bar’s current unchanged'],[qd(x,Q(N*N)),'the turns are squared, as for inductance'],[qd(x,Q(N+1)),'the bar’s one turn is added to the winding’s']]);
T('28·phys5.ct','28·phys5','amps','amps','the clip-on technique',
  q=>{ const v=F_r28phys5(q.v); if(v<1||v>50000) return null; const N=pk([10,20,50,100,200,500,1000].filter(N=>SI_r28phys5(qd(q.v,Q(N)))&&WC_r28phys5(q.v,N).length===3)); return N?{N}:null; },
  p=>'that is a changing current in a busbar, read by an iron ring closed round it and wound with '+p.N+' turns; the bar is one turn, so the two currents stand as 1 to '+p.N+': find the current in the winding, in amps',
  (p,x)=>qd(x,Q(p.N)),
  (p,x)=>WC_r28phys5(x,p.N));
/* hum-cancelling: two coils k% unequal leave k% of one coil's hum */
const WH_r28phys5=(x,k)=>V_r28phys5(qm(x,Q(k,100)),[[qm(x,Q(2)),'the hum is taken to add, as the note does'],[x,'the second coil is taken to cancel nothing'],[qm(x,Q(100-k,100)),'the share kept is taken as the share cancelled']]);
T('28·phys5.hum','28·phys5','millivolts','millivolts','the hum-cancelling technique',
  q=>{ const v=F_r28phys5(q.v); if(v<=0||v>1000) return null; const k=pk([2,4,5,10].filter(k=>SI_r28phys5(qm(q.v,Q(k,100)))&&WH_r28phys5(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the hum a stray field makes in one coil of a pickup, and a second coil wound the other way, on a magnet turned over, is joined to it; the coils are '+p.k+'% unequal: find the hum left, in millivolts',
  (p,x)=>qm(x,Q(p.k,100)),
  (p,x)=>WH_r28phys5(x,p.k));
/* gap: an iron path of l mm at μᵣ counts as l/μᵣ mm of air */
const WI_r28phys5=(x,m)=>V_r28phys5(qd(x,Q(m)),[[qm(x,Q(m)),'the path is multiplied by μᵣ, as if iron hindered more than air'],[x,'the iron is counted as air'],[qd(x,Q(m/10)),'a nought of μᵣ is dropped'],[qd(x,Q(2*m)),'the path is halved, as if only one side of the loop counted']]);
T('28·phys5.iron','28·phys5','millimetres','millimetres','the gap technique',
  (q,c)=>{ const v=F_r28phys5(q.v); if(v<10||v>20000) return null; const m=pk([500,1000,2000,4000,5000].filter(m=>SI_r28phys5(qd(q.v,Q(m)))&&WI_r28phys5(q.v,m).length===3)); return m?{m}:null; },
  p=>'that is the length of the path round an iron loop whose iron needs only 1/'+p.m+' of the circulation air needs for the same field (μᵣ = '+p.m.toLocaleString('en-US')+'): find the length of air that would hinder the flux as much, in millimetres',
  (p,x)=>qd(x,Q(p.m)),
  (p,x)=>WI_r28phys5(x,p.m));
/* gap: the current before the iron fills goes as the total hindrance, so a gap raises it by (e + g)/e */
const WF_r28phys5=(x,e,g)=>V_r28phys5(qm(x,qd(qa(e,g),e)),[[x,'the gap is taken to change nothing'],[qm(x,qd(g,e)),'the gap’s hindrance is used alone, not the total'],[qd(x,qd(qa(e,g),e)),'the gap is taken to lower the current, as it lowers the inductance']]);
T('28·phys5.fill','28·phys5','amps','amps','the gap technique',
  q=>{ const v=F_r28phys5(q.v); if(v<=0||v>100) return null; const c=pk([[Q(1,10),Q(1)],[Q(1,5),Q(1)],[Q(1,2),Q(1)],[Q(1,4),Q(1,2)],[Q(1,10),Q(1,2)]].filter(([e,g])=>SI_r28phys5(qm(q.v,qd(qa(e,g),e)))&&WF_r28phys5(q.v,e,g).length===3)); return c?{e:c[0],g:c[1]}:null; },
  p=>'that is the most current a coil on a closed iron loop carries before the iron fills; the iron’s path counts as '+qs(p.e)+' mm of air, and a gap of '+qs(p.g)+' mm is then cut; the current that fills the iron goes as the total hindrance: find the most current with the gap, in amps',
  (p,x)=>qm(x,qd(qa(p.e,p.g),p.e)),
  (p,x)=>WF_r28phys5(x,p.e,p.g));
/* power-balance: a coil's volts at speed v give dΦ/dz = U/v, its push per amp */
const WK_r28phys5=(x,v)=>V_r28phys5(qd(qm(x,Q(1000)),Q(v)),[[qd(x,Q(v)),'the speed is left in millimetres a second'],[qm(x,Q(v)),'the volts are multiplied by the speed'],[qd(qm(x,Q(1000)),Q(2*v)),'the power UI = Fv is halved, as if for a mean']]);
T('28·phys5.kib','28·phys5','volts','newtons an amp','the power-balance technique',
  q=>{ const u=F_r28phys5(q.v); if(u<=0||u>20) return null; const v=pk([1,2,4,5].filter(v=>SI_r28phys5(qd(qm(q.v,Q(1000)),Q(v)))&&WK_r28phys5(q.v,v).length===3)); return v?{v}:null; },
  p=>'that is the voltage a balance’s coil makes moved up through its magnet at '+p.v+' millimetres a second; the same number dΦ/dz is its voltage per metre a second and its push per amp: find its push per amp, in newtons an amp',
  (p,x)=>qd(qm(x,Q(1000)),Q(p.v)),
  (p,x)=>WK_r28phys5(x,p.v));
/* power-balance: push per amp times the current is the push that holds the mass */
const WW_r28phys5=(x,i)=>V_r28phys5(qm(x,Q(i,1000)),[[qm(x,Q(i)),'the milliamps are not turned into amps'],[qd(x,Q(i,1000)),'the push per amp is divided by the current'],[qm(x,Q(i,100)),'a milliamp is taken as a hundredth of an amp']]);
T('28·phys5.weigh','28·phys5','newtons an amp','newtons','the power-balance technique',
  q=>{ const v=F_r28phys5(q.v); if(v<=0||v>10000) return null; const i=pk([10,20,25,50].filter(i=>SI_r28phys5(qm(q.v,Q(i,1000)))&&WW_r28phys5(q.v,i).length===3)); return i?{i}:null; },
  p=>'that is a balance coil’s push per amp, dΦ/dz, and in the weighing run a current of '+p.i+' milliamps flows through it: find the push that holds the mass, in newtons',
  (p,x)=>qm(x,Q(p.i,1000)),
  (p,x)=>WW_r28phys5(x,p.i));
//@src
S('28·phys5.s_tool','28·phys5','amps','a tool on a tapped winding',()=>{ const n=pk([4,5,8,10,12,16]), w=pk(WHO); return {v:Q(n),story:w+' runs a workshop tool from a tapped winding at '+AT()+': the tool draws '+n+' amps.'}; });
S('28·phys5.s_coil','28·phys5','volts','a balance coil on the move',()=>{ const c=pk([[Q(4,5),'0.8'],[Q(2,5),'0.4'],[Q(6,5),'1.2'],[Q(1),'1'],[Q(2),'2']]), w=pk(WHO); return {v:c[0],story:w+' moves the coil of a weighing balance through its magnet at '+AT()+' and reads '+c[1]+' volts across it.'}; });
