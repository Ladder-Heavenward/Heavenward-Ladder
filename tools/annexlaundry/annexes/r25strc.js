/* 25·strc Why Do Stone Arches Stand? (structural, rung 25). Techniques: steady-across, hanging-chain, upside-down, even-deck,
   arch-shape, side-thrust, middle-third, safe.
   Already live: 25·strc.deck (even-deck), 25·strc.rise and 25·strc.span (side-thrust), 25·strc.aup (steady-across up part), the
   source 25·strc.arch and the Read Graph chaincurve. This file adds the rest.
   Numbers only from the page: y = c cosh(x/c), so a chain whose ends sit at x = ±c ln 2 has cosh = (2 + 1/2)/2 = 5/4 and
   sinh = 3/4 there, and at ±c ln 3 cosh 5/3 and sinh 4/3 (exact logs); the pull along the chain is H(1 + iy′), of size H cosh;
   the middle third |e| ≤ d/6 and the face squeeze (N/d)(1 ± 6e/d); a stretched arch's squeeze grows as the stretch c.
   Spans, pulls, joint depths, offsets and stretches are made-up cases.
   No link: the upside-down technique and the safe technique (three hinges stand, four fold) say whether an arch stands, not how much. */
//@st
const SI_r25strc=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r25strc=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25strc(v);
const V_r25strc=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r25strc(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const qsub_r25strc=(a,b)=>qa(a,qn(b));
const CH_r25strc=[{k:2,ch:Q(5,4),sh:Q(3,4)},{k:3,ch:Q(5,3),sh:Q(4,3)}];
/* hanging-chain: c, the lowest pull over the weight a metre, to the sag of a chain whose ends sit at x = ±c ln k */
T('25·strc.sag','25·strc','metres','metres','the hanging-chain technique',
  q=>{ const o=pk(CH_r25strc.filter(o=>qf(q.v)<=5000&&OK_r25strc(qm(q.v,qsub_r25strc(o.ch,Q(1)))))); return o?o:null; },
  p=>'that is c, a hanging chain’s lowest pull over its weight a metre, so the chain is y = c cosh(x/c); its ends sit at x = ±c ln '+p.k+', where cosh = ('+p.k+' + 1/'+p.k+')/2 = '+qs(p.ch)+', and the sag is c(cosh − 1): find the sag in metres',
  (p,x)=>qm(x,qsub_r25strc(p.ch,Q(1))),
  (p,x)=>V_r25strc(qm(x,qsub_r25strc(p.ch,Q(1))),[[qm(x,p.ch),'the height above the line y = 0 is taken as the sag'],[qm(x,p.sh),'sinh is used, the slope at the end, not cosh − 1'],[qm(x,Q(p.k-1)),'e^(x/c) is used in place of cosh']]));
/* steady-across: the across pull H to the pull at an end, H(1 + iy′) of size H cosh */
T('25·strc.end','25·strc','kilonewtons','kilonewtons','the steady-across technique',
  q=>{ const o=pk(CH_r25strc.filter(o=>OK_r25strc(qm(q.v,o.ch)))); return o?o:null; },
  p=>'that is the across part of the pull in a hanging chain, the same all along; at its ends, at x = ±c ln '+p.k+', the slope is sinh = '+qs(p.sh)+' and the pull, across part plus up part, has size the across part times cosh = '+qs(p.ch)+': find the pull at an end in kilonewtons',
  (p,x)=>qm(x,p.ch),
  (p,x)=>V_r25strc(qm(x,p.ch),[[x,'the pull is taken to be the same all along the chain'],[qm(x,p.sh),'the up part alone is given'],[qm(x,qa(Q(1),p.sh)),'the across and up parts are added as plain numbers'],[qm(x,qsub_r25strc(p.ch,Q(1))),'cosh − 1 is used, as for the sag']]));
/* middle-third: a joint's depth to the furthest the push line may cross from its middle, d/6 */
T('25·strc.third','25·strc','centimetres','centimetres','the middle-third technique',
  q=>qf(q.v)<=600&&OK_r25strc(qd(q.v,Q(6)))?{}:null,
  ()=>'that is the depth of a joint between two blocks of an arch; the joint stays squeezed across its whole face while the push line crosses within d/6 of its middle, inside the middle third: find that furthest offset in centimetres',
  (p,x)=>qd(x,Q(6)),
  (p,x)=>V_r25strc(qd(x,Q(6)),[[qd(x,Q(3)),'the middle third’s whole width is taken as the offset'],[qd(x,Q(2)),'the push line is allowed out to the face'],[qd(x,Q(12)),'the third is halved twice']]));
/* middle-third: the push through a joint, per metre of arch width, to the squeeze at the harder-pressed face, (N/d)(1 + 6e/d) */
T('25·strc.face','25·strc','kilonewtons','kilopascals','the middle-third technique',
  q=>{ const o=pk([[Q(1,2),Q(1,24)],[Q(1,2),Q(1,12)],[Q(1),Q(1,12)],[Q(1),Q(1,6)],[Q(3,4),Q(1,16)],[Q(3,4),Q(1,8)]].filter(([d,e])=>OK_r25strc(qm(qd(q.v,d),qa(Q(1),qd(qm(Q(6),e),d)))))); return o?{d:o[0],e:o[1]}:null; },
  p=>'that is the push through a joint of an arch for each metre of its width; the joint is '+qs(p.d)+' m deep and the push line crosses it '+qs(p.e)+' m from its middle, and the squeeze at the faces is (N/d)(1 ± 6e/d): find the squeeze at the harder-pressed face in kilopascals',
  (p,x)=>qm(qd(x,p.d),qa(Q(1),qd(qm(Q(6),p.e),p.d))),
  (p,x)=>V_r25strc(qm(qd(x,p.d),qa(Q(1),qd(qm(Q(6),p.e),p.d))),[[qd(x,p.d),'the squeeze is spread evenly, the offset left out'],[qm(qd(x,p.d),qsub_r25strc(Q(1),qd(qm(Q(6),p.e),p.d))),'the lighter-pressed face is given'],[qm(x,qa(Q(1),qd(qm(Q(6),p.e),p.d))),'the push is not divided by the depth']]));
/* arch-shape: the squeeze in a model arch to the squeeze in one c times as large, c times */
T('25·strc.scale','25·strc','kilopascals','kilopascals','the arch-shape technique',
  q=>{ const c=pk([2,3,4,5,10,20].filter(c=>OK_r25strc(qm(q.v,Q(c))))); return c?{c}:null; },
  p=>'that is the greatest squeeze in the stone of a model arch; an arch of the same stone and shape '+p.c+' times as large weighs '+p.c+'³ times as much on faces '+p.c+'² times as large, so the squeeze grows as the size: find the greatest squeeze in the large arch, in kilopascals',
  (p,x)=>qm(x,Q(p.c)),
  (p,x)=>V_r25strc(qm(x,Q(p.c)),[[qm(x,Q(p.c*p.c*p.c)),'the weight’s growth is taken for the squeeze'],[qm(x,Q(p.c*p.c)),'the face’s growth is taken for the squeeze'],[x,'the shape is taken to set the squeeze, whatever the size']]));
//@src
S('25·strc.s_line','25·strc','metres','a power line between towers',()=>{ const n=pk([200,400,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' checks a power line strung between towers at '+AT()+': its lowest pull over its weight a metre, c, is '+n+' metres.'}; });
S('25·strc.s_joint','25·strc','centimetres','a joint in an old arch',()=>{ const n=pk([30,36,42,48,60,72,90]), w=pk(WHO); return {v:Q(n),story:w+' measures a joint between two blocks of an old stone arch at '+AT()+': it is '+n+' centimetres deep.'}; });
