/* 17·space8 How Did the Shuttle Take the Heat? (spacecraft, rung 17). Techniques: tile, hot-face, carbon-edge, zoning, gap.
   Numbers only from the page: tile foam 144 kg a cubic metre against 2200 for solid silica glass, so the glass is 2200 over the foam's density times as dense; a layer leaks its conductivity times
   the drop over its thickness, 0.06 W a metre a degree for hot tile; the soak time grows as the thickness squared; a skin's glow limit
   is εσT⁴, so k times the top temperature sheds k⁴ times the heat; aluminium grows 23 millionths of its length a degree (silica glass
   0.55), tiles about 15 cm square. Densities, drops, thicknesses, times and lengths are cases.
   No link: the carbon-edge technique (its 659 against 266 kW a square metre comes from fourth powers of 1923 and 1533 K, never in
   whole ratios; the zoning link carries the rule). The settling face temperature needs a fourth root, never exact. No new units. */
//@nl
const W3_r17space8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17space8=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* tile: solid silica glass is 2200 kg a cubic metre, so a foam of x is 2200/x times lighter than solid glass */
NL_r17space8('17·space8.solid',{cite:'the tile technique',mk:()=>({}),
  say:(p,x,nm)=>'a grade of silica foam weighs '+nm+' kg a cubic metre, and solid silica glass 2200; most of the foam is space: give how many times as dense the solid glass is',
  f:x=>qlt(Q(9),x)&&qlt(x,Q(1100))?qd(Q(2200),x):null,
  w:x=>W3_r17space8(qd(Q(2200),x),[['water’s 1000 is used for the glass',qd(Q(1000),x)],['the space is counted over the solid, not the whole over the solid',qsub(qd(Q(2200),x),Q(1))],['the solid share is given as a percent',qd(x,Q(22))],['the division is turned over',qd(x,Q(2200))]]),
  ln:(x,p,r)=>'2200 ÷ '+qs(x)+' = '+r});
/* zoning: a skin whose top temperature is k times as high, in kelvin, can glow away k⁴ times the heat */
NL_r17space8('17·space8.zone',{cite:'the zoning technique',mk:()=>pick([{k:Q(2),s:'twice'},{k:Q(3),s:'three times'},{k:Q(1,2),s:'half'}]),
  say:(p,x,nm)=>'a skin can glow away at most '+nm+' kW a square metre at its top temperature, εσT⁴; another skin of the same glow share has a top temperature '+p.s+' as high, in kelvin: give the most it can glow away, in kW a square metre',
  f:(x,p)=>qm(x,qm(qm(p.k,p.k),qm(p.k,p.k))),
  w:(x,p)=>W3_r17space8(qm(x,qm(qm(p.k,p.k),qm(p.k,p.k))),[['the glow is taken to grow as the temperature',qm(x,p.k)],['the glow is taken to grow as the temperature squared',qm(x,qm(p.k,p.k))],['the glow is taken to grow as the temperature cubed',qm(x,qm(p.k,qm(p.k,p.k)))],['the fourth power is turned over',qd(x,qm(qm(p.k,p.k),qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+'⁴ = '+r});
sd('17·space8.counts','17·space8','foam densities and glow limits',()=>pick([pick([20,22,40,50,55,100,110,200,220,275,440,550]),pick([2,4,8,16,33,40,50])]));
//@st
const B_r17space8=BigInt, PR_r17space8=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17space8={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17space8=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17space8=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17space8(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17space8){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17space8[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17space8(v.p)); const [lo,hi]=BS_r17space8[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17space8(Math.round(v.p)), d=B_r17space8(v.q); if(k>=0) n*=B_r17space8(10)**B_r17space8(k); else d*=B_r17space8(10)**B_r17space8(-k); if(n%d!==B_r17space8(0)) continue; const t=n/d; if(t>=B_r17space8(10)&&t<B_r17space8(10000)) return true; } return false; };
const V_r17space8=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space8(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17space8=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17space8(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17space8=(a,b)=>qa(a,qn(b));
/* hot-face: a temperature drop across a tile to the heat that leaks through it, kΔT/L */
const F_r17space8_leak=(p,x)=>qd(qm(x,Q(6,100)),p.L),
  W_r17space8_leak=(p,x)=>V_r17space8(F_r17space8_leak(p,x),[[qm(qm(x,Q(6,100)),p.L),'the thickness is multiplied, not divided'],[qd(qm(x,Q(6,100)),qm(p.L,Q(100))),'the thickness is left in centimetres'],[qd(x,p.L),'the conductivity is left out'],[qd(qm(x,Q(6,100)),qm(p.L,qm(p.L,Q(1)))),'the thickness is squared, as in the soak time']],'watts a square metre');
T('17·space8.leak','17·space8','degrees','watts a square metre','the hot-face technique',
  (q,c)=>qf(q.v)<=2000?PK_r17space8([[Q(1,20),'5'],[Q(1,25),'4'],[Q(3,50),'6'],[Q(3,100),'3'],[Q(1,40),'2.5']].map(([L,s])=>({L,s})),F_r17space8_leak,W_r17space8_leak,'watts a square metre',q):null,
  p=>'that is the temperature drop across a silica tile '+p.s+' cm thick, from its glowing face to its cool bottom; hot tile conducts 0.06 W a metre for each degree, and a layer passes its conductivity times the drop over its thickness: find the heat that leaks through once it settles, in watts a square metre',
  F_r17space8_leak,W_r17space8_leak);
/* hot-face: a tile k times as thick takes k² times as long to soak through */
const F_r17space8_soak=(p,x)=>qm(x,qm(p.k,p.k)),
  W_r17space8_soak=(p,x)=>V_r17space8(F_r17space8_soak(p,x),[[qm(x,p.k),'the soak time is taken to grow as the thickness'],[qm(x,qm(p.k,qm(p.k,p.k))),'the thickness is cubed'],[qd(x,qm(p.k,p.k)),'a thicker tile is taken to soak through faster'],[qm(x,qm(Q(2),p.k)),'the thickness is doubled, not squared']],'minutes');
T('17·space8.soak','17·space8','minutes','minutes','the hot-face technique',
  (q,c)=>qf(q.v)<=1000?PK_r17space8([[Q(2),'twice'],[Q(3),'three times'],[Q(1,2),'half'],[Q(3,2),'one and a half times']].map(([k,s])=>({k,s})),F_r17space8_soak,W_r17space8_soak,'minutes',q):null,
  p=>'that is the time warmth takes to soak through a tile of light foam, L²ρc/k; a tile of the same foam '+p.s+' as thick is fitted: find its soak time in minutes',
  F_r17space8_soak,W_r17space8_soak);
/* tile: millilitres of tile foam to grams, 144 kg a cubic metre */
const F_r17space8_mass=(p,x)=>qm(x,Q(18,125)),
  W_r17space8_mass=(p,x)=>V_r17space8(F_r17space8_mass(p,x),[[qm(x,Q(11,5)),'solid silica glass’s 2.2 grams a millilitre is used'],[qm(x,Q(144)),'144 grams a millilitre is used'],[qd(x,Q(18,125)),'the volume is divided by the density'],[qm(x,Q(18,1250)),'the density is taken ten times too small']],'grams');
T('17·space8.mass','17·space8','millilitres','grams','the tile technique',
  (q,c)=>PK_r17space8([{}],F_r17space8_mass,W_r17space8_mass,'grams',q),
  ()=>'that is the volume of a tile of silica foam whose density is 144 kg a cubic metre, which is 0.144 grams a millilitre: find its mass in grams',
  F_r17space8_mass,W_r17space8_mass);
/* gap: a warming in degrees to the growth of aluminium under a tile, 23 millionths of its length a degree */
const F_r17space8_gap=(p,x)=>qm(x,Q(23*p.L,1000000)),
  W_r17space8_gap=(p,x)=>V_r17space8(F_r17space8_gap(p,x),[[qm(x,Q(11*p.L,20000000)),'silica glass’s 0.55 millionths is used for the aluminium'],[qm(x,Q(23*p.L,100000000)),'the length is left in centimetres'],[qm(x,Q(23*p.L,100000)),'the millionths are read as hundred-thousandths'],[qm(x,Q(23*p.L,2000000)),'the growth is shared between the two sides of the tile']],'millimetres');
T('17·space8.gap','17·space8','degrees','millimetres','the gap technique',
  (q,c)=>qf(q.v)<=500?PK_r17space8([[150,'15'],[200,'20'],[100,'10']].map(([L,s])=>({L,s})),F_r17space8_gap,W_r17space8_gap,'millimetres',q):null,
  p=>'that is how many degrees the aluminium under a tile warms; aluminium grows 23 millionths of its length for each degree, and the tile above it is '+p.s+' cm across: find how much the aluminium under it grows, in millimetres',
  F_r17space8_gap,W_r17space8_gap);
//@src
S('17·space8.s_drop','17·space8','degrees','a tile on a test rig',()=>{ const n=pk([600,900,1000,1200,1250]), w=pk(WHO); return {v:Q(n),story:w+' heats the face of a tile on a test rig at '+AT()+', holding its bottom cool: the drop across it is '+n.toLocaleString('en-US')+' degrees.'}; });
S('17·space8.s_tile','17·space8','millilitres','a spare tile',()=>{ const n=pk([250,500,750,1000,1125,1250]), w=pk(WHO); return {v:Q(n),story:w+' measures a spare tile at '+AT()+': it fills '+n.toLocaleString('en-US')+' millilitres.'}; });
