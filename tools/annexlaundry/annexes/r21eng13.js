/* 21·eng13 How Does a Structure Fold Flat and Open True? (engineering, rung 21). Techniques: wing, knee, open-true, zigzag.
   Numbers only from the page: a wing of length a turned up by θ reaches a cos θ across and rises a sin θ (2 m middle, 3 m wings);
   an arm of two halves a reaches 2a sin(knee ÷ 2) (two 4 m halves); a tie between points p from the hinge stops the opening where
   sin(φ ÷ 2) = t ÷ 2p (2 m); n panels of width w at angle φ span n w sin(φ ÷ 2) (six 1 m panels). The page's angles (60°, 45°,
   120°) give roots, so the cases here are made-up angles from a 3-4-5 triangle (sine 3/5, cosine 4/5, or the other way round).
   All techniques linked, as stations in metres. */
//@st
const OK_r21eng13=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng13=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng13(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const A_r21eng13=[{s:Q(3,5),c:Q(4,5)},{s:Q(4,5),c:Q(3,5)}];
const SC_r21eng13=p=>'sine '+qs(p.s)+' and cosine '+qs(p.c)+', as in a 3-4-5 triangle';
/* wing: a wing of length a turned up by θ keeps a cos θ across */
T('21·eng13.wing','21·eng13','metres','metres','the wing technique',
  q=>{ const C=pk(A_r21eng13.filter(a=>qf(q.v)<=50&&OK_r21eng13(qm(q.v,a.c)))); return C?{s:C.s,c:C.c}:null; },
  p=>'that is the length of a wing hinged along one edge to a fixed middle part, turned up from flat by an angle of '+SC_r21eng13(p)+'; it reaches across by the side next to the turn: find how far it reaches across, in metres',
  (p,x)=>qm(x,p.c),
  (p,x)=>V_r21eng13(qm(x,p.c),[[qm(x,p.s),'the sine is used: that is the rise, not the reach across'],[x,'the wing is taken to keep its whole reach as it turns'],[qd(qm(x,qa(Q(1),qn(p.c))),Q(1)),'the width given up is found, not the width kept'],[qd(x,p.c),'the length is divided by the cosine']]));
/* knee: an arm of two halves of length a reaches 2a sin(knee ÷ 2) */
T('21·eng13.knee','21·eng13','metres','metres','the knee technique',
  q=>{ const C=pk(A_r21eng13.filter(a=>qf(q.v)<=40&&OK_r21eng13(qm(q.v,qm(Q(2),a.s))))); return C?{s:C.s,c:C.c}:null; },
  p=>'that is the length of each half of an arm hinged at its knee, bent until half the knee angle has '+SC_r21eng13(p)+'; the line from the hinge to the middle of the join cuts the triangle in two: find the reach between the arm’s two ends, in metres',
  (p,x)=>qm(x,qm(Q(2),p.s)),
  (p,x)=>V_r21eng13(qm(x,qm(Q(2),p.s)),[[qm(x,qm(Q(4),qm(p.s,p.c))),'the sine of the whole knee angle is taken, not of half of it'],[qm(x,p.s),'only one half’s share is counted, not twice it'],[qm(x,qm(Q(2),p.c)),'the cosine of half the angle is used'],[qm(x,Q(2)),'the arm is taken as straight']]));
/* open-true: a tie between points p from the hinge on each part stops the opening where t = 2p sin(φ ÷ 2) */
T('21·eng13.tie','21·eng13','metres','metres','the open-true technique',
  q=>{ const C=pk(A_r21eng13.filter(a=>qf(q.v)<=30&&OK_r21eng13(qm(q.v,qm(Q(2),a.s))))); return C?{s:C.s,c:C.c}:null; },
  p=>'that is how far from the hinge a steel tie is fastened on each of two hinged slabs, and the slabs must stop opening where half the opening angle has '+SC_r21eng13(p)+'; half the tie is that distance times the sine of half the opening: find the length to cut the tie, in metres',
  (p,x)=>qm(x,qm(Q(2),p.s)),
  (p,x)=>V_r21eng13(qm(x,qm(Q(2),p.s)),[[qm(x,p.s),'half the tie is given as the whole tie'],[qm(x,qm(Q(4),qm(p.s,p.c))),'the sine of the whole opening is taken'],[qm(x,qm(Q(2),p.c)),'the cosine of half the opening is used'],[qd(x,qm(Q(2),p.s)),'the distance is divided by the sine instead of multiplied']]));
/* zigzag: a row of n panels of width w, each pair at φ, spans n w sin(φ ÷ 2) */
T('21·eng13.zig','21·eng13','metres','metres','the zigzag technique',
  q=>{ const C=pk([4,5,6,8,10].flatMap(n=>A_r21eng13.map(a=>({n,s:a.s,c:a.c}))).filter(a=>qf(q.v)<=10&&OK_r21eng13(qm(q.v,qm(Q(a.n),a.s))))); return C?{n:C.n,s:C.s,c:C.c}:null; },
  p=>'that is the width of each of '+p.n+' equal panels hinged edge to edge like a folding screen, opened so that half the angle between neighbours has '+SC_r21eng13(p)+'; each panel spans its width times that sine: find the span of the whole row, in metres',
  (p,x)=>qm(x,qm(Q(p.n),p.s)),
  (p,x)=>V_r21eng13(qm(x,qm(Q(p.n),p.s)),[[qm(x,Q(p.n)),'the row is taken as opened flat'],[qm(x,p.s),'one panel’s span is given for the whole row'],[qm(x,qm(Q(p.n),p.c)),'the cosine of half the angle is used'],[qm(x,qm(Q(2*p.n),qm(p.s,p.c))),'the sine of the whole angle between neighbours is taken']]));
//@src
S('21·eng13.s_wing','21·eng13','metres','a folding wing on a farm tool',()=>{ const n=pk([2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' measures one folding wing of a wide harrow at '+AT()+': it is '+n+' metres long.'}; });
S('21·eng13.s_panel','21·eng13','metres','a panel of a folding screen',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' sets up a folding screen of equal hinged panels at '+AT()+': each panel is '+n+' metre'+(n===1?'':'s')+' wide.'}; });
