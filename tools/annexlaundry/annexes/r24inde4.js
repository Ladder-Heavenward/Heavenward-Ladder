/* 24·inde4 How Are Solids Pulled Out of a Liquid, or Heavy From Light? (industrial engineering, rung 24). Techniques: falling-grain,
   jig, spinning-bowl, scale-up, decanter, filter. Numbers only from the page: start pick-up g(1 − 1000/ρ); steady speed grows as the
   width squared (fine grains); coal 1.3 and shale 2.5 times water, so shale falls 2.6 (13/5) times as far early in a pulse; Q = v_g Σ,
   Σ about 2,500 square metres, settling about a micrometre a second; cake rate = speed gap × pitch × solids area (5 turns a minute,
   0.1 m, 0.01 square metres); filter ½V² + V_e V = K t from the start. Grain sizes, other pitches and areas, cloth shares and
   constants are made-up cases said in the sentence.
   No link: the spinning-bowl time is a log of a radius ratio over a rate with ω² = 314², never exact; the scale-up station covers
   its use (flow from the still-tank area). */
//@nl
const P_r24inde4=v=>{ const s=qs(v); return /[\/−-]/.test(s)?'('+s+')':s; };
const W_r24inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* falling-grain: at the start only heft less lift counts, so the pick-up is g times one less 1 over the density ratio */
nl('24·inde4.pickup',{cite:'the falling-grain technique',mk:()=>({}),
  say:(p,x,nm)=>'a grain '+nm+' times as dense as water is let go from rest in water; at the start, before any drag, its pick-up is g times one less the water’s density over its own: give that pick-up as a share of g',
  f:x=>x&&x.p>x.q&&x.p<=200?qa(Q(1),qn(qi(x))):null,
  w:x=>W_r24inde4(qa(Q(1),qn(qi(x))),[['the lift is taken as the pick-up',qi(x)],['the density gap is taken in waters, not as a share of the grain’s density',qa(x,Q(-1))],['the lift is forgotten, so the grain picks up at g',Q(1)]]),
  ln:(x,p,r)=>'a₀ ÷ g = 1 − 1/'+P_r24inde4(x)+' = '+r});
/* falling-grain: a fine grain's steady speed grows as its width squared, same mineral */
nl('24·inde4.settle',{cite:'the falling-grain technique',mk:()=>({k:pick([Q(2),Q(3),Q(1,2)])}),
  say:(p,x,nm)=>'a fine grain settles in still water at a steady speed of '+nm+' millimetres a second, drag growing in step with the speed; a grain of the same mineral '+(qe(p.k,Q(1,2))?'half as wide':qs(p.k)+' times as wide')+', still that fine, settles at a steady speed that grows with the width squared: give its steady speed in millimetres a second',
  f:(x,p)=>x&&x.p>0&&x.p<=300?qm(x,qm(p.k,p.k)):null,
  w:(x,p)=>W_r24inde4(qm(x,qm(p.k,p.k)),[['the steady speed is taken to grow with the width',qm(x,p.k)],['the width is cubed, as for the weight alone',qm(x,qm(p.k,qm(p.k,p.k)))],['the wider grain is taken to settle slower',qd(x,qm(p.k,p.k))],['the start, which depends on density alone, is read as the steady speed',x]]),
  ln:(x,p,r)=>P_r24inde4(x)+' × '+P_r24inde4(p.k)+'² = '+r});
sd('24·inde4.dens','24·inde4','densities as times water’s and settling speeds in mm a second',()=>pick([Q(2),Q(5,2),Q(3),Q(4),Q(5),Q(6),Q(15,2),Q(13,10),Q(3,2),Q(11,5),Q(89,10)]));
//@st
const SI_r24inde4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24inde4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24inde4(v);
const V_r24inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24inde4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* jig: early in a cut-short fall the distance goes as the start pick-up; shale 3/5 of g against coal 3/13, so 13/5 times as far */
T('24·inde4.jig','24·inde4','millimetres','millimetres','the jig technique',
  (q,c)=>{ const v=qm(q.v,Q(13,5)); return qf(q.v)>=1&&qf(q.v)<=300&&OK_r24inde4(v)?{}:null; },
  ()=>'that is how far a coal lump, 1.3 times as dense as water, falls early in one pulse of a jig, before drag counts; a shale lump, 2.5 times as dense, picks up at g times one less 1 over 2.5 where the coal picks up at g times one less 1 over 1.3, and early in a fall the distance goes in step with the pick-up, whatever the size: find how far the shale lump falls in the same time, in millimetres',
  (p,x)=>qm(x,Q(13,5)),
  (p,x)=>V_r24inde4(qm(x,Q(13,5)),[[qm(x,Q(25,13)),'the densities are compared, not the pick-ups'],[qm(x,Q(5,13)),'the ratio of pick-ups is turned over'],[qm(x,Q(5)),'the density gaps over water are compared, as for the steady speed of equal grains'],[x,'the lumps are taken to fall alike, as if size and weight cancelled']]));
/* scale-up: a spinning separator's still-tank area to the largest flow that still catches grains settling v_g under gravity */
T('24·inde4.sigma','24·inde4','square metres','litres a second','the scale-up technique',
  q=>{ const g=pk([1,2,4].filter(g=>qf(q.v)>=50&&qf(q.v)<=60000&&OK_r24inde4(qm(q.v,Q(g,1000))))); return g?{g}:null; },
  p=>'that is the still-tank area of a spinning separator, ω² times its liquid volume over g times the log of its radii; the grains to be caught settle '+p.g+' micrometre'+(p.g===1?'':'s')+' a second under gravity, and the largest flow that still catches them is that speed times the area: find the flow in litres a second, a litre being a thousandth of a cubic metre',
  (p,x)=>qm(x,Q(p.g,1000)),
  (p,x)=>V_r24inde4(qm(x,Q(p.g,1000)),[[qm(x,Q(p.g)),'the micrometres are taken as millimetres'],[qm(x,Q(p.g,1000000)),'the cubic metres a second are written as litres'],[qm(x,Q(p.g*36,10)),'the flow is worked out for an hour, not a second'],[qd(x,Q(p.g*1000)),'the area is divided by the speed']]));
/* decanter: the scroll's speed gap to the cake rate, gap × pitch × solids area */
T('24·inde4.cake','24·inde4','turns a minute','litres a minute','the decanter technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>30) return null; const c=pk([[10,100],[10,200],[15,100],[20,100],[20,200]].filter(([a,b])=>OK_r24inde4(qm(q.v,Q(a*b,1000))))); return c?{pc:c[0],ar:c[1],k:Q(c[0]*c[1],1000)}:null; },
  p=>'that is how many turns a minute the scroll of a decanter runs behind its bowl; each turn against the bowl moves the cake one pitch of '+p.pc+' cm, and the solids fill '+p.ar+' square centimetres of the channel, so the cake rate is the gap in speed times the pitch times the solids’ area: find it in litres a minute, a litre being a thousandth of a cubic metre',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r24inde4(qm(x,p.k),[[qm(x,qm(p.k,Q(60))),'the turns a minute are taken as turns a second'],[qm(x,qm(p.k,Q(10))),'the centimetres of pitch are made metres by dividing by 10, not 100'],[p.k,'the gap in speed is left out, one pitch a minute taken']]));
/* filter: filtrate passed from the start at fixed pressure to the time, ½V² + V_e V = K t */
T('24·inde4.press','24·inde4','cubic metres','minutes','the filter technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>12) return null; const V=q.v; const o=pk([[Q(1,5),Q(1,20)],[Q(1,2),Q(1,20)],[Q(1),Q(1,10)],[Q(1,5),Q(1,10)],[Q(1,2),Q(1,5)]].filter(([e,K])=>OK_r24inde4(qd(qa(qd(qm(V,V),Q(2)),qm(e,V)),K)))); return o?{e:o[0],K:o[1]}:null; },
  p=>'that is the filtrate a press passes from the start at fixed pressure; its cloth counts as a cake laid by '+qs(p.e)+' cubic metre'+(qe(p.e,Q(1))?'':'s')+' of filtrate, and the rate is '+qs(p.K)+' over the filtrate passed plus the cloth’s share, in cubic metres a minute, so separating the variables gives half the volume squared plus the cloth’s share times the volume equal to '+qs(p.K)+' times the time: find the time in minutes',
  (p,x)=>qd(qa(qd(qm(x,x),Q(2)),qm(p.e,x)),p.K),
  (p,x)=>{ const r=qd(qa(qd(qm(x,x),Q(2)),qm(p.e,x)),p.K); return V_r24inde4(r,[[qd(qa(qm(x,x),qm(p.e,x)),p.K),'the half from the area is left off'],[qd(qd(qm(x,x),Q(2)),p.K),'the cloth is taken to hold nothing back'],[qd(qm(x,p.e),p.K),'the rate is taken as fixed at its first value, the constant over the cloth’s share'],[qd(qm(x,qa(x,p.e)),p.K),'the rate is taken as fixed at its last value']]); });
//@src
S('24·inde4.s_press','24·inde4','cubic metres','a press run',()=>{ const n=pk([1,2,3,4,5,6]), w=pk(WHO); return {v:Q(n),story:w+' runs a filter press at fixed pressure at '+AT()+' and wants '+n+' cubic metre'+(n===1?'':'s')+' of filtrate.'}; });
S('24·inde4.s_sigma','24·inde4','square metres','a decanter’s still-tank area',()=>{ const n=pk([500,1000,1500,2000,2500,5000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a decanter’s sheet at '+AT()+' that it does the work of a still tank with a floor of '+n.toLocaleString('en-US')+' square metres.'}; });
S('24·inde4.s_gap','24·inde4','turns a minute','a scroll’s speed gap',()=>{ const n=pk([2,3,4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' sets the gearbox of a decanter at '+AT()+' so its scroll runs '+n+' turns a minute behind the bowl.'}; });
