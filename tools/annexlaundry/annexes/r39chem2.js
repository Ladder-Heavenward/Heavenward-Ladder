/* 39·chem2 How Do You Measure What Is Inside a Thin Layer? (chemistry, rung 39). Techniques: four-needle, gap-line,
   capacitance-profile, next-door, bounce-depth, spot-net, fade-depth.
   Numbers from the page: pads 100 μm wide at gaps 10, 20, 40 μm read 14, 24, 44 Ω, slope 1 Ω a μm, sheet 100 Ω, contacts 2 Ω each;
   1/C² against the push is a line meeting the push axis at minus the barrier; e = 1.6 × 10⁻¹⁹ C, n_s = 5 × 10¹⁵ a square metre,
   R_s = 1000 Ω give μ = 1.25 m²/(V s); [S] = 2.5 keV a nm and a band 50 keV give 20 nm; helium on hydrogen hands over 16/25 head on,
   times cos² φ at an angle; a face rebuilt 7 bulk spacings across shows 6 extra spots between each old pair, spots at sin θ = kλ/a;
   fade length 3 nm, d = λ cos θ ln(I₀/I), cos 60° = 1/2. Other barriers, slopes, widths, factors and angles are cases, said as cases.
   Stations: gap-line (micrometres of gap to ohms), bounce-depth (kiloelectronvolts of band to nanometres of film, and the knocked-forward
   share, kiloelectronvolts to kiloelectronvolts), fade-depth (nanometres of fade length to nanometres of film). No new units.
   No link: the four-needle technique's factor π/ln 2 is not exact; the capacitance profile's count and depth need ε and q as
   decimals (its line through the barrier is linked as a number link). */
//@nl
const W_r39chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r39chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* gap-line: one reading R at gap L on the line of slope s gives the two contacts together, R − sL, so one contact is half that */
nl('39·chem2.contact',{cite:'the gap-line technique',mk:()=>pick([{s:Q(1),L:10},{s:Q(1),L:20},{s:Q(2),L:10},{s:Q(1,2),L:20},{s:Q(1,2),L:40},{s:Q(5),L:4}]),
  say:(p,x,nm)=>'pads of one width on a film read '+nm+' ohms across a gap of '+p.L+' μm, and the line of resistance against gap rises '+qs(p.s)+' '+(qe(p.s,Q(1))?'ohm':'ohms')+' a micrometre; give the resistance of one contact, in ohms',
  f:(x,p)=>{ const r=qsub(x,qm(p.s,Q(p.L))); return r.p>0?G_r39chem2(qd(r,Q(2))):null; },
  w:(x,p)=>{ const r=qsub(x,qm(p.s,Q(p.L))); return r.p>0?W_r39chem2(qd(r,Q(2)),[['the two contacts are not shared out, so both are given',r],['the film is left in, so the whole reading is halved',qd(x,Q(2))],['the film’s part is halved with the contacts',qsub(qd(x,Q(2)),qm(p.s,Q(p.L)))],['the slope is taken as a contact',p.s]]):[]; },
  ln:(x,p,r)=>'R_c = (R − slope · L) ÷ 2 = ('+qs(x)+' − '+qs(p.s)+' · '+p.L+') ÷ 2 = '+r});
/* gap-line: the slope times the pads' width is the film's sheet resistance */
nl('39·chem2.sheet',{cite:'the gap-line technique',mk:()=>({W:pick([50,100,200])}),
  say:(p,x,nm)=>'the line of resistance against gap, read between pads '+p.W+' μm wide, rises '+nm+' ohms a micrometre; give the film’s sheet resistance, in ohms a square',
  f:(x,p)=>x.p>0?G_r39chem2(qm(x,Q(p.W))):null,
  w:(x,p)=>W_r39chem2(qm(x,Q(p.W)),[['the slope is divided by the width',qd(x,Q(p.W))],['the slope itself is taken as the sheet resistance',x],['the slope is halved for the two contacts',qm(x,Q(p.W/2))]]),
  ln:(x,p,r)=>'R_s = slope × W = '+qs(x)+' × '+p.W+' = '+r});
/* capacitance-profile: 1/C² is in proportion to the barrier plus the backward push, so it grows by (V_bi + V)/V_bi */
nl('39·chem2.cv',{cite:'the capacitance-profile technique',mk:()=>({b:pick([Q(1),Q(1,2),Q(3,4),Q(2)])}),
  say:(p,x,nm)=>'a one-sided junction has a barrier of '+qs(p.b)+' volt'+(qe(p.b,Q(2))?'s':'')+' and is pushed backwards by '+nm+' volts; give how many times larger one over its capacitance squared is than with no push',
  f:(x,p)=>x.p>0?G_r39chem2(qd(qa(p.b,x),p.b)):null,
  w:(x,p)=>W_r39chem2(qd(qa(p.b,x),p.b),[['the barrier is left out of the top',qd(x,p.b)],['the capacitance squared is given, not one over it',qd(p.b,qa(p.b,x))],['the push is taken alone, as if the line ran through zero',qa(Q(1),x)],['the barrier is added after dividing',qa(qd(x,p.b),p.b)]]),
  ln:(x,p,r)=>'(V_bi + V) ÷ V_bi = ('+qs(p.b)+' + '+qs(x)+') ÷ '+qs(p.b)+' = '+r});
/* next-door: mobility μ = 1/(e n_s R_s), with e = 1.6 × 10⁻¹⁹ coulombs */
nl('39·chem2.mob',{cite:'the next-door technique',mk:()=>pick([{n:'5',K:1250},{n:'2.5',K:2500},{n:'10',K:625}]),
  say:(p,x,nm)=>'a sheet of carriers fallen next door holds '+p.n+' × 10¹⁵ of them a square metre, each of charge 1.6 × 10⁻¹⁹ coulombs, and four needles read its sheet resistance as '+nm+' ohms; give its mobility, in square metres a volt second',
  f:(x,p)=>x.p>0?G_r39chem2(qd(Q(p.K),x)):null,
  w:(x,p)=>x.p>0?W_r39chem2(qd(Q(p.K),x),[['the 1.6 of the charge is taken as 1',qd(Q(p.K*8,5),x)],['the power of ten of the count is taken one too small',qd(Q(p.K*10),x)],['the count is halved',qd(Q(p.K*2),x)],['the count is doubled',qd(Q(p.K,2),x)]]):[],
  ln:(x,p,r)=>'μ = 1 ÷ (e n_s R_s) = 1 ÷ (1.6 × 10⁻¹⁹ · '+p.n+' × 10¹⁵ · '+qs(x)+') = '+r});
/* spot-net: a face rebuilt with a repeat k bulk spacings across puts k − 1 new spots between each old pair */
nl('39·chem2.extra',{cite:'the spot-net technique',mk:()=>({}),
  say:(p,x,nm)=>'slow electrons bounce off a crystal face whose top atoms have rebuilt into a repeat '+nm+' bulk spacings across; give how many extra spots show between each pair of the bulk’s spots',
  f:x=>{ const k=wh(x); return k&&k>=2&&k<=12?Q(k-1):null; },
  w:x=>{ const k=wh(x); return k?W_r39chem2(Q(k-1),[['the repeat is taken as the spots between',k],['both old spots are taken off as well',k-2],['the spots are counted at the fractions and the old one added',k+1]]):[]; },
  ln:(x,p,r)=>'spots at '+qs(x)+'ths, less the old one: '+qs(x)+' − 1 = '+r});
/* spot-net: each repeat a puts spots at sin θ = kλ/a */
nl('39·chem2.sin',{cite:'the spot-net technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a crystal face repeats every '+nm+' wavelengths of the slow electrons sent at it; give the sine of the angle of its spot of order '+p.k,
  f:(x,p)=>x.p>0&&x.p>p.k*x.q?G_r39chem2(qd(Q(p.k),x)):null,
  w:(x,p)=>W_r39chem2(qd(Q(p.k),x),[['the repeat is divided by the order',qd(x,Q(p.k))],['the order is left out',qi(x)],['the order is multiplied by the repeat',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>'sin θ = kλ/a = '+p.k+' ÷ '+qs(x)+' = '+r});
sd('39·chem2.reads','39·chem2','readings off thin layers',()=>pick([pick([14,24,44,20,30,12]),pick([1,2,3,4,6]),pick([250,500,625,1000,1250]),pick([2,3,4,5,6,7,8,12])]));
//@st
const qsub_r39chem2=(a,b)=>qa(a,qn(b));
const OK_r39chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r39chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r39chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gap-line: micrometres of gap to the ohms read across it, R = 2R_c + (R_s/W) L */
T('39·chem2.gap','39·chem2','micrometres','ohms','the gap-line technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>400) return null; const c=pk([[100,Q(1),2],[50,Q(1,2),1],[200,Q(2),5],[100,Q(1),5],[50,Q(1,2),2]].filter(([s,k,c])=>OK_r39chem2(qa(Q(2*c),qm(k,q.v)))&&V_r39chem2(qa(Q(2*c),qm(k,q.v)),[[qa(Q(c),qm(k,q.v)),''],[qm(k,q.v),''],[qa(Q(2*c),qm(Q(s),q.v)),''],[qa(Q(c),qm(Q(s),q.v)),'']]).length===3)); return c?{s:c[0],k:c[1],c:c[2]}:null; },
  p=>'that is the gap between two pads 100 μm wide on a film of sheet resistance '+p.s+' ohms a square, each pad’s contact being '+p.c+' ohm'+(p.c===1?'':'s')+'; the reading holds both contacts and the film’s gap over width squares: find the resistance read across the gap, in ohms',
  (p,x)=>qa(Q(2*p.c),qm(p.k,x)),
  (p,x)=>V_r39chem2(qa(Q(2*p.c),qm(p.k,x)),[[qa(Q(p.c),qm(p.k,x)),'only one contact is counted'],[qm(p.k,x),'the contacts are left out'],[qa(Q(2*p.c),qm(Q(p.s),x)),'the gap is not divided by the pads’ width'],[qa(Q(p.c),qm(Q(p.s),x)),'one contact is counted and the width left out']]),{par:1});
/* bounce-depth: kiloelectronvolts of band width to the film's thickness in nanometres, t = ΔE/[S] */
T('39·chem2.band','39·chem2','kiloelectronvolts','nanometres','the bounce-depth technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>2000) return null; const S=pk([Q(5,2),Q(2),Q(4),Q(5),Q(3,2)].filter(S=>OK_r39chem2(qd(q.v,S))&&V_r39chem2(qd(q.v,S),[[qm(q.v,S),''],[qd(q.v,qm(S,Q(2))),''],[qd(q.v,Q(10)),''],[qm(qd(q.v,S),Q(2)),'']]).length===3)); return S?{S}:null; },
  p=>'that is the width of the band of energies of light cores bounced straight back by one element’s atoms in a film; the film’s stopping factor [S] = K S_in + S_out is '+qs(p.S)+' keV a nanometre: find the film’s thickness, in nanometres',
  (p,x)=>qd(x,p.S),
  (p,x)=>V_r39chem2(qd(x,p.S),[[qm(x,p.S),'the band width is multiplied by the stopping factor'],[qd(x,qm(p.S,Q(2))),'the factor is doubled for the way in and out, though [S] already holds both'],[qm(qd(x,p.S),Q(2)),'the thickness is doubled for the path in and out'],[qd(x,Q(10)),'a loss of 10 keV a nanometre is taken whatever the film']]));
/* bounce-depth: kiloelectronvolts of a helium core to the energy a light atom knocked forward at angle φ takes, 4mM/(m + M)² cos² φ */
T('39·chem2.recoil','39·chem2','kiloelectronvolts','kiloelectronvolts','the bounce-depth technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>20000) return null; const out=[]; for(const [a,M,s] of [['hydrogen',1,Q(16,25)],['deuterium',2,Q(8,9)]]) for(const [ph,c] of [[30,Q(3,4)],[45,Q(1,2)],[60,Q(1,4)]]){ const v=qm(q.v,qm(s,c)); if(OK_r39chem2(v)&&V_r39chem2(v,[[qm(q.v,s),''],[qm(q.v,qm(qsub_r39chem2(Q(1),s),c)),''],[qm(q.v,qm(s,qm(c,c))),''],[qm(q.v,qsub_r39chem2(Q(1),s)),'']]).length===3) out.push({a,M,s,ph,c}); } return out.length?pk(out):null; },
  p=>'that is the energy of a helium core, mass 4, sent at a film holding '+p.a+' atoms, mass '+p.M+'; one struck atom is knocked forward at '+p.ph+'° to the beam, cos² of '+p.ph+'° being '+qs(p.c)+', and with energy and momentum kept it takes the share 4mM/(m + M)² cos² φ of the energy: find the energy the knocked-forward atom carries, in kiloelectronvolts',
  (p,x)=>qm(x,qm(p.s,p.c)),
  (p,x)=>V_r39chem2(qm(x,qm(p.s,p.c)),[[qm(x,p.s),'the angle is left out, as if the atom were struck head on'],[qm(x,qm(qsub_r39chem2(Q(1),p.s),p.c)),'the share the core keeps is used, not the share the atom takes'],[qm(x,qm(p.s,qm(p.c,p.c))),'cos² is applied twice'],[qm(x,qsub_r39chem2(Q(1),p.s)),'the core’s kept share is used and the angle left out']]));
/* fade-depth: an electron's fade length to the film it crossed, d = λ cos θ ln(I₀/I), with I₀/I a whole power of e */
T('39·chem2.fade','39·chem2','nanometres','nanometres','the fade-depth technique',
  q=>{ if(!(q.v.p>0)||q.v.p/q.v.q>20) return null; const out=[]; for(const k of [1,2,3]) for(const [ph,c] of [[0,Q(1)],[60,Q(1,2)]]){ const v=qm(q.v,Q(k*c.p,c.q)); if(OK_r39chem2(v)&&V_r39chem2(v,[[qd(q.v,Q(k*c.p,c.q)),''],[qm(q.v,Q(k*c.q,c.p)),''],[qm(q.v,Q(c.p,c.q)),''],[qm(q.v,Q(k)),''],[qm(q.v,Q((k+1)*c.p,c.q)),'']]).length===3) out.push({k,ph,c}); } return out.length?pk(out):null; },
  p=>'that is the fade length of electrons knocked out of a buried layer, the distance over which their unchanged signal falls by a factor e; through a film on top the signal comes out at e⁻'+(p.k===1?'¹':p.k===2?'²':'³')+' of its bare strength, read by a detector '+(p.ph?'tilted 60° from straight out, cos 60° being 1/2':'straight out')+': find the film’s thickness, d = λ cos θ ln(I₀/I), in nanometres',
  (p,x)=>qm(x,Q(p.k*p.c.p,p.c.q)),
  (p,x)=>V_r39chem2(qm(x,Q(p.k*p.c.p,p.c.q)),[[qm(x,Q(p.k*p.c.q,p.c.p)),'the path is divided by the cosine, not multiplied'],[qd(x,Q(p.k*p.c.p,p.c.q)),'the fade length is divided by the log'],[qm(x,Q(p.c.p,p.c.q)),'the log of the drop is left out'],[qm(x,Q(p.k)),'the tilt is left out'],[qm(x,Q((p.k+1)*p.c.p,p.c.q)),'the log is taken one too large']]));
//@src
S('39·chem2.s_band','39·chem2','kiloelectronvolts','a band of bounced energies',()=>{ const n=pk([20,30,40,50,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' reads a record of helium cores bounced off a metal film at '+AT()+': the band from the film is '+n+' kiloelectronvolts wide.'}; });
S('39·chem2.s_gap','39·chem2','micrometres','a gap between test pads',()=>{ const n=pk([10,20,40,60,80]), w=pk(WHO); return {v:Q(n),story:w+' lays test pads on a doped layer at '+AT()+', with a gap of '+n+' micrometres between two of them.'}; });
