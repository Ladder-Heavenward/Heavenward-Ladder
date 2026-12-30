/* 32·chem3 How Do You Read a Crystal From Its X-ray Pattern? (chemistry, rung 32). Techniques: zone, turning-crystal, twin-strip,
   clay, whole-trace, spiral, edge-ripple, lean-map.
   Numbers from the page: along [u, v, w] the turning of the plane (h, k, l) changes by hu + kv + lw whole turns; sin ν_l = lλ/c, so the
   rows' sines go as l; a cylinder of film of radius 28.65 mm, 1 mm of film 2° of arc; I₁(x) = I(x) − ½I₁(x − δ); a peak's height a
   scale times |F|² times the number of planes alike, and each count weighed by 1/y in the misfit; P/h units a turn (34 over 3.4 = 10);
   a peak of the transformed ripple sits short of the true distance by the bounce's turn, about 0.3 to 0.5 Å, and its height goes with
   the count of neighbours, fixed on a standard of twelve; cos χ between plane directions by the dot product, (1,1,1) to (0,0,1) 1/√3.
   Other indices, counts, heights and spacings are cases, said as cases.
   Stations: the turning-crystal technique's 2° of arc for each millimetre of film (millimetres to degrees of angle), and the
   edge-ripple technique's correction of a peak by the bounce, ångströms to ångströms.
   No link: the clay technique names a clay from a table of spacings, a judgement, and its angles need arcsines that are not exact;
   the edge-ripple wave number 0.5123√(E − E₀) and the ripple spacing π/R are not rational; the lean map's tan(χ/2) is exact only
   at the rim and the middle; the fade e^(−B sin²θ/λ²) is not rational. */
//@nl
const W_r32chem3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32chem3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* zone: along the lattice direction [u, v, w] the turning of the plane (h, k, l) changes by hu + kv + lw whole turns */
nl('32·chem3.zone',{cite:'the zone technique',mk:()=>pick([{k:1,l:0,u:1,v:1,w:1},{k:0,l:1,u:2,v:1,w:1},{k:1,l:1,u:1,v:2,w:1},{k:2,l:0,u:1,v:1,w:3},{k:1,l:2,u:3,v:1,w:2},{k:0,l:0,u:2,v:3,w:1}]),
  say:(p,x,nm)=>'in a crystal the planes ('+nm+', '+p.k+', '+p.l+') are crossed along the lattice direction ['+p.u+', '+p.v+', '+p.w+']; give how many whole turns the planes’ turning changes by along one step of that direction',
  f:(x,p)=>{ const h=wh(x); return h&&h>=1&&h<=60?Q(h*p.u+p.k*p.v+p.l*p.w):null; },
  w:(x,p)=>{ const h=wh(x); return h?W_r32chem3(Q(h*p.u+p.k*p.v+p.l*p.w),[['the six indices are added, not multiplied in pairs',h+p.k+p.l+p.u+p.v+p.w],['only the first entries are multiplied',h*p.u],['the middle pair is multiplied crosswise, h by v and k by u',h*p.v+p.k*p.u+p.l*p.w],['the plane’s indices are added and the direction left out',h+p.k+p.l]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.u+' + '+p.k+' · '+p.v+' + '+p.l+' · '+p.w+' = '+r});
/* turning-crystal: sin ν_l = lλ/c, so row l's sine is l times row 1's */
nl('32·chem3.row',{cite:'the turning-crystal technique',mk:()=>({l:pick([2,3,4])}),
  say:(p,x,nm)=>'a crystal turned about its edge c on a cylinder of film shows its first layer line at a height angle ν with sin ν = '+nm+'; give sin ν for layer line '+p.l+', from sin ν = lλ/c',
  f:(x,p)=>x.p>0&&x.p*p.l<=x.q?G_r32chem3(qm(x,Q(p.l))):null,
  w:(x,p)=>W_r32chem3(qm(x,Q(p.l)),[['the row number is squared',qm(x,Q(p.l*p.l))],['the sine is divided by the row number',qd(x,Q(p.l))],['the rows are taken one sine apart, adding the row number less one',qa(x,Q(p.l-1))]]),
  ln:(x,p,r)=>'sin ν_'+p.l+' = '+p.l+' · '+qs(x)+' = '+r});
/* twin-strip: the single trace from the low-angle side up, I₁(x) = I(x) − r I₁(x − δ) */
nl('32·chem3.strip',{cite:'the twin-strip technique',mk:()=>({a:pick([2,4,6,8,10,12,20]),r:pick([Q(1,2),Q(1,2),Q(1,3),Q(1,4)])}),
  say:(p,x,nm)=>'a powder trace made with two wavelengths, the weaker '+qs(p.r)+' as strong, reads '+nm+' counts at one step, and the single trace already stripped one shift lower is '+p.a+'; give the single trace at this step',
  f:(x,p)=>{ const v=qsub(x,qm(p.r,Q(p.a))); return x.p>0&&v.p>0?G_r32chem3(v):null; },
  w:(x,p)=>W_r32chem3(qsub(x,qm(p.r,Q(p.a))),[['the weaker twin is taken as strong as the first',qsub(x,Q(p.a))],['the twin is added back instead of stripped',qa(x,qm(p.r,Q(p.a)))],['the share is taken of this step’s own reading',qsub(x,qm(p.r,x))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.r)+' · '+p.a+' = '+r});
/* whole-trace: a peak as tall as a scale times |F|² times the number of planes alike */
nl('32·chem3.height',{cite:'the whole-trace technique',mk:()=>({m:pick([2,3,4,6,8,12,24])}),
  say:(p,x,nm)=>'in a model of a powder trace one set of planes has amount |F| = '+nm+' and '+p.m+' planes alike, with the scale 1; give the height of its peak',
  f:(x,p)=>x.p>0?G_r32chem3(qm(qm(x,x),Q(p.m))):null,
  w:(x,p)=>W_r32chem3(qm(qm(x,x),Q(p.m)),[['the amount is not squared',qm(x,Q(p.m))],['the planes alike are left out',qm(x,x)],['the count of planes is squared too',qm(qm(x,x),Q(p.m*p.m))]]),
  ln:(x,p,r)=>qs(x)+'² · '+p.m+' = '+r});
/* whole-trace: each count's misfit weighed by 1/y, w(y − y_calc)² */
nl('32·chem3.misfit',{cite:'the whole-trace technique',mk:()=>({c:pick([2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a powder trace counts '+nm+' at one angle where the model draws '+p.c+'; each count’s spread is its size, so it is weighed by 1 over the count: give its share of the misfit, w(y − y_calc)²',
  f:(x,p)=>{ const d=qsub(x,Q(p.c)); return x.p>0&&d.p!==0?G_r32chem3(qd(qm(d,d),x)):null; },
  w:(x,p)=>{ const d=qsub(x,Q(p.c)); return W_r32chem3(qd(qm(d,d),x),[['the weight is left out',qm(d,d)],['the gap is not squared',d.p>0?qd(d,x):qd(qn(d),x)],['the weight is taken from the model’s count',qd(qm(d,d),Q(p.c))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.c+')² ÷ '+qs(x)+' = '+r});
/* spiral: units stacked every h along a repeat of P make P/h units a turn */
nl('32·chem3.units',{cite:'the spiral technique',mk:()=>({h:pick([Q(17,5),Q(2),Q(3),Q(3,2),Q(5)])}),
  say:(p,x,nm)=>'a fibre’s pattern has rows spaced one over '+nm+' Å, the spiral’s repeat, and a strong spot on the axis at one over '+qs(p.h)+' Å, the rise from one unit to the next; give how many units make a turn',
  f:(x,p)=>{ const v=qd(x,p.h); return x.p>0&&v.q===1&&v.p>=2?G_r32chem3(v):null; },
  w:(x,p)=>W_r32chem3(qd(x,p.h),[['the repeat is multiplied by the rise',qm(x,p.h)],['the rise is divided by the repeat',qd(p.h,x)],['the two strands are taken to share the units of a turn',qd(x,qm(p.h,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.h)+' = '+r});
/* edge-ripple: a shell's peak height goes with its count of neighbours, fixed on a standard of twelve */
nl('32·chem3.count',{cite:'the edge-ripple technique',mk:()=>({a:pick([6,12,24,4,8,3])}),
  say:(p,x,nm)=>'a standard with twelve nearest neighbours gives a peak of height '+p.a+' in the transformed ripple, and an unknown run the same way gives a peak of height '+nm+' for the same kind of neighbour, at the same shake; give its count of neighbours',
  f:(x,p)=>x.p>0?G_r32chem3(qd(qm(x,Q(12)),Q(p.a))):null,
  w:(x,p)=>W_r32chem3(qd(qm(x,Q(12)),Q(p.a)),[['the heights are divided the wrong way round',qd(qm(Q(p.a),Q(12)),x)],['the standard’s count is left out',qd(x,Q(p.a))],['the height is read as the count',x]]),
  ln:(x,p,r)=>'12 × '+qs(x)+' ÷ '+p.a+' = '+r});
/* lean-map: in a cubic crystal cos²χ between the direction of (h, k, l) and (0, 0, 1) is l²/(h² + k² + l²) */
nl('32·chem3.lean',{cite:'the lean-map technique',mk:()=>pick([{h:1,k:1},{h:1,k:0},{h:2,k:1},{h:1,k:2},{h:2,k:2},{h:0,k:1}]),
  say:(p,x,nm)=>'a cubic sheet has a cube face in its plane, and a lean map counts the planes ('+p.h+', '+p.k+', '+nm+'); give cos²χ for their tilt χ from the sheet’s upright, (0, 0, 1)',
  f:(x,p)=>{ const l=wh(x); return l&&l>=1&&l<=12?G_r32chem3(Q(l*l,p.h*p.h+p.k*p.k+l*l)):null; },
  w:(x,p)=>{ const l=wh(x), s=p.h*p.h+p.k*p.k+l*l; return l?W_r32chem3(Q(l*l,s),[['the dot product is not squared',Q(l,s)],['the lengths are taken as sums of indices',Q(l,p.h+p.k+l)],['the plane’s own index is left out of its length',p.h*p.h+p.k*p.k?Q(l*l,p.h*p.h+p.k*p.k):null],['the tilt’s sine is given, not its cosine',Q(s-l*l,s)]]):[]; },
  ln:(x,p,r)=>qs(x)+'²/('+p.h+'² + '+p.k+'² + '+qs(x)+'²) = '+r});
sd('32·chem3.vals','32·chem3','indices, counts and heights',()=>pick([pick([1,2,3,4]),pick([10,12,16,20,25,30]),pick([Q(1,4),Q(1,5),Q(1,3),Q(1,6),Q(1,8)]),pick([34,17,6,9,15])]));
//@st
const ok_r32chem3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const EQ_r32chem3=(a,b)=>a.p*b.q===b.p*a.q;
const V_r32chem3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r32chem3(v)||!nice(v)||EQ_r32chem3(v,r)||o.some(z=>EQ_r32chem3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* turning-crystal: millimetres of arc along a film of radius 28.65 mm to degrees round the cylinder, 2° a millimetre */
const WA_r32chem3=(p,x)=>V_r32chem3(qm(x,Q(2)),[[x,'one millimetre is taken as one degree'],[qd(x,Q(2)),'the millimetres are halved, not doubled'],[qm(x,Q(4)),'the arc is doubled twice, as if the angle were the one between the beams'],[qa(x,Q(2)),'the 2 is added, not multiplied']]);
T('32·chem3.arc','32·chem3','millimetres','degrees of angle','the turning-crystal technique',
  q=>{ const r=qm(q.v,Q(2)); return qf(q.v)>=1&&qf(q.v)<=85&&nice(r)&&ok_r32chem3(r)&&WA_r32chem3({},q.v).length===3?{}:null; },
  ()=>'that is an arc along a cylinder of film of radius 28.65 mm round a turning crystal, a radius chosen so that each millimetre of film is 2° of arc: find the angle round the cylinder in degrees',
  (p,x)=>qm(x,Q(2)),WA_r32chem3);
/* edge-ripple: a peak of the transformed ripple sits short of the neighbour distance by the bounce's turn, fixed on a standard */
const WS_r32chem3=(p,x)=>V_r32chem3(qa(x,p.d),[[x,'the peak is read straight as the distance'],[qm(x,Q(1,2)),'the peak is halved, as if it stood at the round trip 2R'],[qa(x,qm(p.d,Q(2))),'the shift is added twice, once for each way of the round trip'],[qm(x,Q(2)),'the peak is doubled, as if it stood at half the distance']]);
T('32·chem3.shift','32·chem3','ångströms','ångströms','the edge-ripple technique',
  (q,c)=>{ const d=pk([Q(3,10),Q(2,5),Q(1,2)].filter(d=>{ const r=qa(q.v,d); return qf(q.v)>=1&&qf(q.v)<=5&&nice(r)&&ok_r32chem3(r)&&WS_r32chem3({d},q.v).length===3; })); return d?{d}:null; },
  p=>'that is where a peak stands in the transformed ripple above an absorption edge; a standard run the same way shows such peaks sitting '+qs(p.d)+' Å short of the true distance, by the turn the bounce adds: find the neighbour distance in ångströms',
  (p,x)=>qa(x,p.d),WS_r32chem3,{par:1});
//@src
S('32·chem3.s_film','32·chem3','millimetres','a spot on a film',()=>{ const n=pk([5,10,15,20,25,30,40,45]), w=pk(WHO); return {v:Q(n),story:w+' measures a spot on a cylinder of film from a turning crystal at '+AT()+': it lies '+n+' mm round from the start of its row.'}; });
S('32·chem3.s_peak','32·chem3','ångströms','a peak in a transformed ripple',()=>{ const n=pk([[Q(11,5),'2.2'],[Q(2),'2.0'],[Q(21,10),'2.1'],[Q(12,5),'2.4'],[Q(8,5),'1.6']]), w=pk(WHO); return {v:n[0],story:w+' transforms the ripple above the edge of a metal foil at '+AT()+' and reads its first peak at '+n[1]+' ångströms.'}; });
