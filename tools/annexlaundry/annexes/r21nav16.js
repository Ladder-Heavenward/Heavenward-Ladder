/* 21·nav16 Why Does a Compass Not Point North? (navigation, rung 21). Techniques: variation-reading, update, dip-circle, turning-error,
   crossed-coil. Numbers only from the page: 0.4 of the way from the 3° W line to the 4° W line reads 3°24′ W; Var 3°25′ W 2015 (7′ E)
   is 2°08′ W in 2026, east counting plus and west minus; tan I = down part ÷ level part; readings with the magnetism one way and
   reversed are I + ε and I − ε, their mean I; tan e = tan I × sin bank; nose coil reads the level part times cos ψ. Variations, yearly
   changes, banks and headings are cases where the trig is exact (30°, 60° and 3-4-5 triangles).
   No link: the update's sideways miss 60 sin 1.28° and the turning error at the page's 66° and 15° are never exact; the crossed-coil
   two-part arctangent gives an angle only at 45° steps. */
//@nl
const W3_r21nav16=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* variation-reading: in proportion between two lines of equal variation, in minutes of arc west */
nl('21·nav16.between',{cite:'the variation-reading technique',mk:()=>({a:pick([2,3,4,5,7])}),
  say:(p,x,nm)=>'a boat lies between the '+p.a+'° W and '+(p.a+1)+'° W lines of equal variation on a chart, the share '+nm+' of the way across from the '+p.a+'° W line, measured square to the lines; give the variation there in minutes of arc west',
  f:(x,p)=>x&&x.p>0&&x.q>=1&&x.p<x.q?qa(Q(60*p.a),qm(x,Q(60))):null,
  w:(x,p)=>W3_r21nav16(qa(Q(60*p.a),qm(x,Q(60))),[['the nearer line’s value is taken',Q(60*p.a)],['the share is measured from the wrong line',qa(Q(60*(p.a+1)),qn(qm(x,Q(60))))],['the share is read as minutes, not as a share of a degree',qa(Q(60*p.a),x)]]),
  ln:(x,p,r)=>p.a+'° + '+qs(x)+' × 60′ = '+(60*p.a)+'′ + '+qs(qm(x,Q(60)))+'′ = '+r});
/* update: the variation now is the printed variation plus the yearly change times the years, east plus and west minus */
nl('21·nav16.update',{cite:'the update technique',mk:()=>pick([{V:205,r:7,vs:'3°25′'},{V:180,r:6,vs:'3°00′'},{V:150,r:8,vs:'2°30′'},{V:240,r:10,vs:'4°00′'},{V:95,r:5,vs:'1°35′'}]),
  say:(p,x,nm)=>'a chart’s compass rose prints a variation of '+p.vs+' W, moving '+p.r+'′ toward east each year, and was printed '+nm+' years ago; give the variation now in minutes of arc west',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&p.r*n<p.V?Q(p.V-p.r*n):null; },
  w:(x,p)=>W3_r21nav16(Q(p.V-p.r*x.p),[['the east change is added to the west variation as more west',p.V+p.r*x.p],['the printed variation is taken as today’s',p.V],['the change alone is given',p.r*x.p]]),
  ln:(x,p,r)=>p.V+'′ W − '+qs(x)+' × '+p.r+'′ = '+r});
/* dip-circle: the down part is the level part times the tangent of the dip */
nl('21·nav16.down',{cite:'the dip-circle technique',mk:()=>({t:pick([Q(2),Q(3,2),Q(4,3),Q(3),Q(3,4)])}),
  say:(p,x,nm)=>'the earth’s field has a level part of '+nm+' microtesla at a place where the tangent of the dip is '+qs(p.t)+'; give the down part in microtesla',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.t):null,
  w:(x,p)=>W3_r21nav16(qm(x,p.t),[['the level part is divided by the tangent',qd(x,p.t)],['the down part is taken equal to the level part',x],['the tangent is squared',qm(x,qm(p.t,p.t))]]),
  ln:(x,p,r)=>'down = level × tan I = '+qs(x)+' × '+qs(p.t)+' = '+r});
/* turning-error: tan e = tan I × sin bank */
nl('21·nav16.swing',{cite:'the turning-error technique',mk:()=>pick([{s:Q(1,2),b:'30°'},{s:Q(1,4),b:'an angle whose sine is 1/4'},{s:Q(1,5),b:'an angle whose sine is 1/5'},{s:Q(3,5),b:'an angle whose sine is 3/5'}]),
  say:(p,x,nm)=>'an aircraft heading north, where the tangent of the dip is '+nm+', rolls into a turn banked at '+p.b+'; give the tangent of the false swing of its compass card',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.s):null,
  w:(x,p)=>W3_r21nav16(qm(x,p.s),[['the bank is left out',x],['the tangent is divided by the sine',qd(x,p.s)],['the dip is left out',p.s]]),
  ln:(x,p,r)=>'tan e = tan I × sin bank = '+qs(x)+' × '+qs(p.s)+' = '+r});
/* crossed-coil: the nose coil reads the level part times cos ψ */
nl('21·nav16.coil',{cite:'the crossed-coil technique',mk:()=>pick([{c:Q(1,2),s:null,h:'060°'},{c:Q(1,2),s:null,h:'300°'},{c:Q(4,5),s:Q(3,5),h:'a heading in the first quarter whose cosine is 4/5'},{c:Q(3,5),s:Q(4,5),h:'a heading in the first quarter whose cosine is 3/5'}]),
  say:(p,x,nm)=>'a drone’s level field part is '+nm+' microtesla and it heads '+p.h+' from magnetic north; give the reading of its level coil along the nose, in microtesla',
  f:(x,p)=>x&&x.p>0&&x.q>=1?qm(x,p.c):null,
  w:(x,p)=>W3_r21nav16(qm(x,p.c),[['the whole level part is taken',x],[p.s?qm(x,p.s):null,'the sine is used, as for the wing coil'],['the level part is divided by the cosine',qd(x,p.c)]]),
  ln:(x,p,r)=>'nose = level × cos ψ = '+qs(x)+' × '+qs(p.c)+' = '+r});
sd('21·nav16.counts','21·nav16','shares, years, field parts and tangents',()=>pick([pick([Q(2,5),Q(1,2),Q(3,4),Q(1,4)]),pick([5,8,10,11]),pick([10,15,20,30]),pick([2,Q(9,4),3])]));
//@st
const OK_r21nav16=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav16=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav16(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav16=a=>a.p/a.q, D_r21nav16=(a,b)=>qa(a,qn(b));
/* dip-circle: degrees read with the magnetism one way to degrees of dip, the mean with the reversed reading */
T('21·nav16.dip','21·nav16','degrees of angle','degrees of angle','the dip-circle technique',
  (q,c)=>{ const a=F_r21nav16(q.v); if(a<10||a>89) return null; const e=pk([Q(1,2),Q(1),Q(3,2),Q(2),Q(3)].filter(e=>OK_r21nav16(D_r21nav16(q.v,e),'degrees of angle'))); return e?{e}:null; },
  p=>'that is the dip read on a dip needle with its magnetism one way; with its magnetism reversed it reads '+qs(qm(p.e,Q(2)))+'° less, its off-axle weight now tipping it the other way, and the mean of the two cancels the error: find the dip in degrees',
  (p,x)=>D_r21nav16(x,p.e),
  (p,x)=>V_r21nav16(D_r21nav16(x,p.e),'degrees of angle',[[x,'one reading is trusted'],[D_r21nav16(x,qm(p.e,Q(2))),'the reversed reading is taken'],[qa(x,p.e),'the error is added, not taken off']]),{par:1});
//@src
S('21·nav16.s_dip','21·nav16','degrees of angle','a dip needle’s reading',()=>{ const n=pk([60,62,64,66,68,70]), w=pk(WHO); return {v:Q(n),story:w+' reads a dip needle set in the field’s upright plane at '+AT()+': '+n+' degrees below the level.'}; });
