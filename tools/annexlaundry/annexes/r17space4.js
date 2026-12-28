/* 17·space4 How Do Ion Engines Push So Gently? (spacecraft, rung 17). Techniques: gridded ion, Hall, power-limited, exhaust-choice,
   sail, sail-steering. Numbers only from the page: u = √(2qV/m), so the exhaust speed goes as the root of the voltage; thrust is the
   mass flow times u (about 2 mg of xenon a second); thrust 2ηP/u (η about 0.62 for the ion engine, 0.55 for the Hall thruster);
   the arrays' power falls as one over the distance from the Sun squared; best exhaust √(2ηt/α), a quarter of the time giving half
   the speed; a perfect mirror is pushed 9.1 millionths of a newton a square metre at the Earth's distance, a real sail about nine
   tenths of that, about 8.2 millionths; turning effect = push × gap (0.01 m on the page). Powers, speeds, areas and gaps are cases.
   No link: the Hall technique adds nothing countable beyond the gridded engine's rule (its krypton and xenon speeds go as the root of
   a mass ratio, never exact). No new units. */
//@nl
const W3_r17space4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17space4=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* gridded ion: the exhaust speed goes as the root of the voltage, so k² times the voltage gives k times the speed */
NL_r17space4('17·space4.volts',{cite:'the gridded ion technique',mk:()=>pick([{k:Q(2),s:'4 times'},{k:Q(3),s:'9 times'},{k:Q(1,2),s:'a quarter of'}]),
  say:(p,x,nm)=>'an ion engine throws its ions at '+nm+' km/s; each ion leaves at √(2qV/m), and the grids are set to '+p.s+' the voltage: give the new exhaust speed in km/s',
  f:(x,p)=>qlt(x,Q(200))?qm(x,p.k):null,
  w:(x,p)=>W3_r17space4(qm(x,p.k),[['the speed is taken to grow as the voltage, not its root',qm(x,qm(p.k,p.k))],['the root is turned over, as if more voltage slowed the ions',qd(x,p.k)],['the voltage is taken to change the thrust only, not the speed',x],['the speed is taken to grow as the voltage squared',qm(x,qm(qm(p.k,p.k),qm(p.k,p.k)))]]),
  ln:(x,p,r)=>'u goes as √V: '+qs(x)+' × '+qs(p.k)+' = '+r});
/* gridded ion: thrust is the mass flow times the exhaust speed; milligrams a second times km/s are millinewtons */
NL_r17space4('17·space4.flow',{cite:'the gridded ion technique',mk:()=>({u:pick([20,25,30,40])}),
  say:(p,x,nm)=>'an ion engine throws '+nm+' mg of xenon a second at '+p.u+' km/s; force is momentum each second, so the thrust is the mass flow times the exhaust speed: give the thrust in millinewtons',
  f:(x,p)=>qlt(x,Q(30))?qm(x,Q(p.u)):null,
  w:(x,p)=>W3_r17space4(qm(x,Q(p.u)),[['a half is put in front, as for the jet’s energy',qm(x,Q(p.u,2))],['the speed is divided by the flow',qd(Q(p.u),x)],['the flow and speed are added',qa(x,Q(p.u))],['the speed is squared, as in the jet’s power',qm(x,Q(p.u*p.u,2))]]),
  ln:(x,p,r)=>qs(x)+' mg/s × '+p.u+' km/s = '+r+' mN'});
/* power-limited: the arrays give one over the distance squared as much */
NL_r17space4('17·space4.far',{cite:'the power-limited technique',mk:()=>({d:pick([2,3,4])}),
  say:(p,x,nm)=>'a probe’s solar arrays give '+nm+' kW at the Earth’s distance from the Sun; sunlight spreads over the skin of a ball, so at '+p.d+' times that distance they give one over the distance squared as much: give their power there, in kW',
  f:(x,p)=>qm(x,Q(1,p.d*p.d)),
  w:(x,p)=>W3_r17space4(qm(x,Q(1,p.d*p.d)),[['the power is taken to fall as the distance, not its square',qm(x,Q(1,p.d))],['the square is taken of the power’s share the wrong way, so it grows',qm(x,Q(p.d*p.d))],['the distance is doubled, not squared',qm(x,Q(1,2*p.d))],['the power is taken to stay as at home',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+'² = '+r});
/* exhaust-choice: the best exhaust goes as the root of the burn time */
NL_r17space4('17·space4.best',{cite:'the exhaust-choice technique',mk:()=>pick([{k:Q(4),s:'four times as long',r:Q(2)},{k:Q(1,4),s:'a quarter as long',r:Q(1,2)},{k:Q(9),s:'nine times as long',r:Q(3)}]),
  say:(p,x,nm)=>'the best exhaust for an electric craft’s burn is '+nm+' km/s, near √(2ηt/α); the same craft is planned for a burn '+p.s+', with the same power system: give the new best exhaust speed in km/s',
  f:(x,p)=>qlt(x,Q(200))?qm(x,p.r):null,
  w:(x,p)=>W3_r17space4(qm(x,p.r),[['the best speed is taken to grow as the burn time, not its root',qm(x,p.k)],['the root is turned over, as if a longer burn favoured a slower exhaust',qd(x,p.r)],['the burn time is taken not to matter',x],['the time is taken to go under the root on the bottom',qd(x,p.k)]]),
  ln:(x,p,r)=>'u* goes as √t: '+qs(x)+' × √'+qs(p.k)+' = '+r});
/* sail-steering: the turning effect is the push times the gap between the push and the centre of mass */
NL_r17space4('17·space4.turn',{cite:'the sail-steering technique',mk:()=>({d:pick([1,2,4,5,10])}),
  say:(p,x,nm)=>'the whole push of light on a sail is '+nm+' micronewtons, and a weight slid along a boom puts the centre of mass '+p.d+' cm beside the middle of the sail; the turning effect is the push times that gap: give it in micronewton metres',
  f:(x,p)=>qm(x,Q(p.d,100)),
  w:(x,p)=>W3_r17space4(qm(x,Q(p.d,100)),[['the centimetres are not turned into metres',qm(x,Q(p.d))],['the push is divided by the gap',qd(x,Q(p.d))],['a centimetre is taken as a tenth of a metre',qm(x,Q(p.d,10))],['the gap is counted on both sides of the middle',qm(x,Q(p.d,50))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.d+'/100 = '+r});
sd('17·space4.counts','17·space4','exhaust speeds, array powers and pushes',()=>pick([pick([20,21,26,30,31,40,50]),pick([2,3,4,5,8,16,36]),pick([100,200,250,300,400,500])]));
//@st
const B_r17space4=BigInt, PR_r17space4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17space4={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17space4=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17space4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17space4(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17space4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17space4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17space4(v.p)); const [lo,hi]=BS_r17space4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17space4(Math.round(v.p)), d=B_r17space4(v.q); if(k>=0) n*=B_r17space4(10)**B_r17space4(k); else d*=B_r17space4(10)**B_r17space4(-k); if(n%d!==B_r17space4(0)) continue; const t=n/d; if(t>=B_r17space4(10)&&t<B_r17space4(10000)) return true; } return false; };
const V_r17space4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17space4=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17space4(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17space4=(a,b)=>qa(a,qn(b));
/* power-limited: watts drawn to the thrust, 2ηP/u */
const F_r17space4_jet=(p,x)=>qd(qm(Q(2),qm(p.e,x)),Q(1000*p.u)),
  W_r17space4_jet=(p,x)=>V_r17space4(F_r17space4_jet(p,x),[[qd(qm(p.e,x),Q(1000*p.u)),'the 2 is forgotten, so only half the thrust is found'],[qd(qm(Q(2),x),Q(1000*p.u)),'the jet share is left out, as if every watt went into the jet'],[qd(qm(Q(2),qm(p.e,x)),Q(p.u)),'the exhaust speed is used in km/s, not m/s'],[qd(qm(p.e,x),Q(2000*p.u)),'the 2 is put below, as in the jet’s power, ½Fu']],'newtons');
T('17·space4.jet','17·space4','watts','newtons','the power-limited technique',
  (q,c)=>PK_r17space4([[Q(3,5),30],[Q(3,5),20],[Q(1,2),25],[Q(11,20),20],[Q(3,5),40],[Q(1,2),50]].map(([e,u])=>({e,u})),F_r17space4_jet,W_r17space4_jet,'newtons',q),
  p=>'that is the electric power an engine draws; its jet share is '+qs(p.e)+' and its exhaust leaves at '+p.u+' km/s, and the thrust is 2ηP/u: find the thrust in newtons',
  F_r17space4_jet,W_r17space4_jet);
/* power-limited: thrust at home to thrust at d times the Earth's distance, as one over d² */
const F_r17space4_far=(p,x)=>qd(x,Q(p.d*p.d)),
  W_r17space4_far=(p,x)=>V_r17space4(F_r17space4_far(p,x),[[qd(x,Q(p.d)),'the thrust is taken to fall as the distance, not its square'],[qm(x,Q(p.d*p.d)),'the thrust is taken to grow with the distance squared'],[qd(x,Q(2*p.d)),'the distance is doubled, not squared'],[x,'the thrust is taken to stay as at home']],'newtons');
T('17·space4.home','17·space4','newtons','newtons','the power-limited technique',
  (q,c)=>PK_r17space4([2,3,4].map(d=>({d})),F_r17space4_far,W_r17space4_far,'newtons',q),
  p=>'that is the thrust of a solar-powered electric engine at the Earth’s distance from the Sun; the arrays’ power, and the thrust with it, falls as one over the distance squared, and the craft is now '+p.d+' times as far: find its thrust there, in newtons',
  F_r17space4_far,W_r17space4_far);
/* sail: square metres of sail to its push facing the Sun, nine tenths of 9.1 millionths of a newton a square metre */
const F_r17space4_sail=(p,x)=>qm(x,Q(41,5000000)),
  W_r17space4_sail=(p,x)=>V_r17space4(F_r17space4_sail(p,x),[[qm(x,Q(91,10000000)),'the sail is taken to push like a perfect mirror'],[qm(x,Q(91,100000000)),'the tenth the film soaks up is used, not the nine tenths it keeps'],[qm(x,Q(41,500000)),'the millionths are read as hundred-thousandths'],[qm(x,Q(41,10000000)),'the push is halved, as if only the light arriving pushed']],'newtons');
T('17·space4.sail','17·space4','square metres','newtons','the sail technique',
  (q,c)=>PK_r17space4([{}],F_r17space4_sail,W_r17space4_sail,'newtons',q),
  ()=>'that is the area of a solar sail facing the Sun at the Earth’s distance; sunlight pushes a perfect mirror with 9.1 millionths of a newton on each square metre, and a real film gets about nine tenths of that, about 8.2 millionths: find the sail’s push in newtons',
  F_r17space4_sail,W_r17space4_sail);
//@src
S('17·space4.s_array','17·space4','watts','power for an electric engine',()=>{ const n=pk([1000,1500,2000,2500,3000,4000,5000]), w=pk(WHO); return {v:Q(n),story:w+' reads the power a probe’s arrays feed its electric engine at '+AT()+': '+n.toLocaleString('en-US')+' watts.'}; });
S('17·space4.s_sail','17·space4','square metres','a sail unrolled',()=>{ const n=pk([10,20,50,100,200,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' unrolls a test sail for a small satellite at '+AT()+': '+n.toLocaleString('en-US')+' square metres of film.'}; });
