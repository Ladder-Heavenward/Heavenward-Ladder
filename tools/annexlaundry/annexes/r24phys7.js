/* 24·phys7 How Does a Hot Gas of Charges Shield Itself? (physics, rung 24). Techniques: ringing, hiding, wire-and-cup, edge, leak,
   break-even, bottle-limit.
   Numbers from the page: f_p ≈ 8.98√n hertz, about 9 MHz for 10¹² electrons a cubic metre; λ² = ε₀kT/(ne²), about 23 micrometres;
   a tenfold rise over 4.6 V with ln 10 ≈ 2.3 gives kT_e ≈ 2.0 eV; atoms enter the edge at least at √(kT_e/m), argon at 2 eV 2.2 km/s;
   collisions leak as 1/B², the measured rate kT/(16eB) as 1/B, holding time a²/D; nTτ ≥ about 3 × 10²¹ keV s a cubic metre;
   q = rB_t/(RB_p), 0.5 × 2/(1.5 × 0.2). Other fields, radii and warmths are made-up cases.
   No link: the density limit I/(πa²) carries π; the edge's wall voltage ½ ln(m_i/(2πm_e)) is a log that is not exact. */
//@nl
const W_r24phys7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r24phys7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* leak: the measured wander constant kT/(16eB), kT/e in volts */
nl('24·phys7.bohm',{cite:'the leak technique',mk:()=>({B:pick([1,2,5])}),
  say:(p,x,nm)=>'a plasma at a warmth of '+nm+' electronvolts sits in a magnet’s field of '+p.B+' tesla and leaks across it at the measured rate kT/(16eB); give its wander constant in square metres a second',
  f:(x,p)=>x.p>0&&x.p<=200*x.q?G_r24phys7(qd(x,Q(16*p.B))):null,
  w:(x,p)=>W_r24phys7(qd(x,Q(16*p.B)),[['the 16 is left out',qd(x,Q(p.B))],['the field is squared, as for leaking by collisions',qd(x,Q(16*p.B*p.B))],['the field is multiplied, not divided',qd(qm(x,Q(p.B)),Q(16))],['the 16 is taken as 4',qd(x,Q(4*p.B))]]),
  ln:(x,p,r)=>'D = kT/(16eB) = '+qs(x)+'/(16 × '+p.B+') = '+r});
/* break-even: the least holding time, 3 × 10²¹ over density times warmth */
nl('24·phys7.break',{cite:'the break-even technique',mk:()=>({T:pick([10,15,20,30])}),
  say:(p,x,nm)=>'a plasma of the two heavy hydrogens at '+p.T+' keV holds '+nm+' × 10²⁰ particles a cubic metre; density times warmth times holding time must reach about 3 × 10²¹ keV s a cubic metre: give the least holding time in seconds',
  f:(x,p)=>x.p>0?G_r24phys7(qd(Q(30),qm(x,Q(p.T)))):null,
  w:(x,p)=>W_r24phys7(qd(Q(30),qm(x,Q(p.T))),[['the product is put the wrong way up',qd(qm(x,Q(p.T)),Q(30))],['the 10²⁰ is matched against 10²¹ as one power',qd(Q(3),qm(x,Q(p.T)))],['the warmth is left out',qd(Q(30),x)]]),
  ln:(x,p,r)=>'τ = 30/(n × T) = 30/('+qs(x)+' × '+p.T+') = '+r});
/* bottle-limit: the winding ratio at a radius, q = rB_t/(RB_p) */
nl('24·phys7.wind',{cite:'the bottle-limit technique',mk:()=>pick([{R:'1.5',Rp:3,Rq:2,Bt:2,Bp:'0.2',Bpp:1,Bpq:5},{R:'3',Rp:3,Rq:1,Bt:5,Bp:'0.5',Bpp:1,Bpq:2},{R:'2',Rp:2,Rq:1,Bt:4,Bp:'0.5',Bpp:1,Bpq:2},{R:'6',Rp:6,Rq:1,Bt:5,Bp:'1',Bpp:1,Bpq:1},{R:'4',Rp:4,Rq:1,Bt:6,Bp:'0.5',Bpp:1,Bpq:2}]),
  say:(p,x,nm)=>'a ring-shaped magnet bottle is '+p.R+' m from its axis to the middle of its plasma, with a long-way field of '+p.Bt+' tesla and, at '+nm+' m out from the middle, a short-way field of '+p.Bp+' tesla; give its winding ratio there, q = rB_t/(RB_p)',
  f:(x,p)=>x.p>0&&x.p<=3*x.q?G_r24phys7(qd(qm(x,Q(p.Bt)),qm(Q(p.Rp,p.Rq),Q(p.Bpp,p.Bpq)))):null,
  w:(x,p)=>{ const r=qd(qm(x,Q(p.Bt)),qm(Q(p.Rp,p.Rq),Q(p.Bpp,p.Bpq))); return W_r24phys7(r,[['the ratio is put the wrong way up',qd(Q(1),r)],['the big radius is left out',qd(qm(x,Q(p.Bt)),Q(p.Bpp,p.Bpq))],['the small radius is left out',qd(Q(p.Bt),qm(Q(p.Rp,p.Rq),Q(p.Bpp,p.Bpq)))],['the fields are put the wrong way up',qd(qm(x,Q(p.Bpp,p.Bpq)),qm(Q(p.Rp,p.Rq),Q(p.Bt)))]]); },
  ln:(x,p,r)=>'q = '+qs(x)+' × '+p.Bt+'/('+p.R+' × '+p.Bp+') = '+r});
/* wire-and-cup: a tenfold rise over V volts gives kT_e = V/ln 10, ln 10 ≈ 2.3 */
nl('24·phys7.probe',{cite:'the wire-and-cup technique',mk:()=>({}),
  say:(p,x,nm)=>'the electron current to a small wire in a plasma, the atoms’ current taken off, rises tenfold over '+nm+' volts below the plasma’s voltage; with ln 10 about 2.3, give the electrons’ warmth in electronvolts, the volts for a tenfold rise over ln 10',
  f:x=>x.p>0?G_r24phys7(qm(x,Q(10,23))):null,
  w:x=>W_r24phys7(qm(x,Q(10,23)),[['the volts for a tenfold rise are taken as the warmth',x],['the volts are multiplied by ln 10',qm(x,Q(23,10))],['the volts are divided by ten, not by its log',qm(x,Q(1,10))]]),
  ln:(x,p,r)=>'kT_e = '+qs(x)+' ÷ 2.3 = '+r});
sd('24·phys7.figures','24·phys7','warmths, densities and radii',()=>pick([pick([Q(1,2),1,2,4,10,20]),pick([Q(23,10),Q(23,5),Q(69,10),Q(46,5)]),pick([Q(1,2),1,2,3])]));
//@st
const SI_r24phys7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24phys7=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24phys7(v);
const V_r24phys7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24phys7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r24phys7=v=>v.p/v.q;
/* a root scaling shared by ringing, hiding and edge: right factor k, slips k², 1/k, 1/k² */
const WQ_r24phys7=(x,k,why)=>V_r24phys7(qm(x,k),[[qm(x,qm(k,k)),why[0]],[qd(x,k),why[1]],[qd(x,qm(k,k)),why[2]]]);
const PK_r24phys7=(q,cs,why)=>pk(cs.filter(c=>OK_r24phys7(qm(q.v,c[1]))&&WQ_r24phys7(q.v,c[1],why).length===3));
/* ringing: ω_p goes as the root of the electrons a cubic metre */
const RC_r24phys7=[['four times as many',Q(2)],['nine times as many',Q(3)],['a quarter as many',Q(1,2)],['sixteen times as many',Q(4)]];
const RW_r24phys7=['the frequency is taken to go as the number of electrons','the frequency is turned the wrong way','the number is turned the wrong way and the root forgotten'];
T('24·phys7.ring','24·phys7','hertz','hertz','the ringing technique',
  q=>{ const c=PK_r24phys7(q,RC_r24phys7,RW_r24phys7); return c?{w:c[0],k:c[1]}:null; },
  p=>'that is the ringing frequency of a layer of free electrons high in the air, ω_p² = ne²/(ε₀m); a layer with '+p.w+' electrons in each cubic metre rings at the root of that times the frequency: find its ringing frequency in hertz',
  (p,x)=>qm(x,p.k),
  (p,x)=>WQ_r24phys7(x,p.k,RW_r24phys7));
/* hiding: λ goes as √(T/n) */
const HC_r24phys7=[['four times as warm',Q(2)],['nine times as warm',Q(3)],['four times as dense',Q(1,2)],['nine times as dense',Q(1,3)],['a quarter as dense',Q(2)]];
const HW_r24phys7=['the root is forgotten','warmth and density are swapped in the rule','swapped, and the root forgotten'];
T('24·phys7.hide','24·phys7','micrometres','micrometres','the hiding technique',
  q=>{ const c=PK_r24phys7(q,HC_r24phys7,HW_r24phys7); return c?{w:c[0],k:c[1]}:null; },
  p=>'that is the hiding length of a plasma, λ² = ε₀kT/(ne²); for a plasma '+p.w+', all else the same, find the hiding length in micrometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>WQ_r24phys7(x,p.k,HW_r24phys7));
/* edge: the least entry speed √(kT_e/m) */
const EC_r24phys7=[['electrons four times as warm',Q(2)],['electrons nine times as warm',Q(3)],['electrons a quarter as warm',Q(1,2)],['atoms four times as heavy',Q(1,2)],['atoms a quarter as heavy',Q(2)]];
const EW_r24phys7=['the root is forgotten','the speed is turned the wrong way','turned the wrong way, and the root forgotten'];
T('24·phys7.edge','24·phys7','metres a second','metres a second','the edge technique',
  q=>{ const c=PK_r24phys7(q,EC_r24phys7,EW_r24phys7); return c?{w:c[0],k:c[1]}:null; },
  p=>'that is the least speed at which charged atoms must enter the edge layer where a plasma meets a wall, √(kT_e/m); with '+p.w+', find that least speed in metres a second',
  (p,x)=>qm(x,p.k),
  (p,x)=>WQ_r24phys7(x,p.k,EW_r24phys7));
/* leak: holding time a²/D, D as 1/B² by collisions or 1/B at the measured rate */
const LC_r24phys7=[['the field doubled, the plasma leaking by collisions, D falling as 1/B²',4,[[2,'the measured rate’s 1/B is used'],[16,'the field’s square is squared again'],[Q(1,4),'a stronger field is taken to leak faster']]],
  ['the field doubled, the plasma leaking at the measured rate kT/(16eB)',2,[[4,'the collisions’ 1/B² is used'],[Q(1,2),'a stronger field is taken to leak faster'],[8,'the field is cubed']]],
  ['the bottle’s radius doubled, the field the same',4,[[2,'the time is taken to go as the radius'],[8,'the time is taken to go as the volume a length holds, the radius cubed'],[Q(1,4),'a wider bottle is taken to leak faster']]],
  ['the field tripled, the plasma leaking by collisions',9,[[3,'the measured rate’s 1/B is used'],[27,'the field is cubed'],[Q(1,9),'a stronger field is taken to leak faster']]],
  ['the field tripled, the plasma leaking at the measured rate',3,[[9,'the collisions’ 1/B² is used'],[Q(1,3),'a stronger field is taken to leak faster'],[27,'the field is cubed']]]];
const LW_r24phys7=(x,i)=>{ const c=LC_r24phys7[i]; return V_r24phys7(qm(x,Q(c[1])),c[2].map(([k,why])=>[qm(x,typeof k==='number'?Q(k):k),why])); };
T('24·phys7.leak','24·phys7','seconds','seconds','the leak technique',
  q=>{ if(F_r24phys7(q.v)>100) return null; const i=pk([0,1,2,3,4].filter(i=>OK_r24phys7(qm(q.v,Q(LC_r24phys7[i][1])))&&LW_r24phys7(q.v,i).length===3)); return i===undefined||i===null?null:{i}; },
  p=>'that is how long a magnet bottle holds its plasma, the time a²/D for a charge to wander out across a radius a; with '+LC_r24phys7[p.i][0]+', find how long it holds the plasma, in seconds',
  (p,x)=>qm(x,Q(LC_r24phys7[p.i][1])),
  (p,x)=>LW_r24phys7(x,p.i));
//@src
S('24·phys7.s_hide','24·phys7','micrometres','a plasma’s hiding length',()=>{ const n=pk([10,20,23,30,50]), w=pk(WHO); return {v:Q(n),story:w+' works out the hiding length of a glowing tube’s plasma at '+AT()+': '+n+' micrometres.'}; });
S('24·phys7.s_hold','24·phys7','seconds','a magnet bottle',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+' times how long a small magnet bottle holds its plasma at '+AT()+': '+n+' second'+(n===1?'':'s')+'.'}; });
