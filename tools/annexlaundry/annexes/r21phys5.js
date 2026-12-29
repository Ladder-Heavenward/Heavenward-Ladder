/* 21·phys5 How Do You Read a Vanished Glacier? (physics, rung 21). Techniques: stake, bands, trim-line, sense-of-flow, line-average,
   ice-edge, valley-shape. Numbers only from the page: water depth = depth × density ÷ 1000 (snow 380 and 400, old snow about 500,
   ice 900 kg a cubic metre); band balance times band area, the sum over the glacier's area for the average; trim line 1450 m over a
   floor at 1020 m; pull along the bed ρgH sin α with ice 900 kg a cubic metre and g = 9.8; bearings doubled, wrapped past 360°;
   about 0.6 of a long-held glacier's area above its old balance line; a side y = a x^b, twice as far out rising 2^b times as high.
   The slopes with sines 1/50, 1/40, 1/25 and 7/200 and the other floors are made-up cases.
   No link: the sense-of-flow technique reads which end of a mark faces the ice, not an amount; the line-average's sums of cosines
   and sines of doubled bearings are not exact, so only the doubling is linked. */
//@nl
const W3_r21phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21phys5=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* bands: the whole glacier's water in km² × m of water over its area gives the average balance */
nl('21·phys5.avg',{cite:'the bands technique',mk:()=>({A:pick([4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a glacier’s bands, each balance times its area, add to a gain of '+nm+' square kilometres times metres of water over its whole area of '+p.A+' square kilometres; give its average balance in metres of water',
  f:(x,p)=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qd(x,Q(p.A)); return ok_r21phys5(r)?r:null; },
  w:(x,p)=>W3_r21phys5(qd(x,Q(p.A)),[['the water is multiplied by the area, not divided',qm(x,Q(p.A))],['the area is set over the water',qd(Q(p.A),x)],['the band count is used for the area, as if the bands were averaged unweighted',qd(x,Q(6))]]),
  ln:(x,p,r)=>'average balance = '+qs(x)+' ÷ '+p.A+' = '+r});
/* trim-line: the line's height less the floor's is the least thickness of the old ice */
nl('21·phys5.thick',{cite:'the trim-line technique',mk:()=>({F:pick([120,150,200,250,300,400])}),
  say:(p,x,nm)=>'a trim line runs along both walls of an empty valley '+nm+' m above the valley’s mouth, and the rock floor shows '+p.F+' m above the mouth; give the least thickness of the old ice, in metres',
  f:(x,p)=>{ const h=wh(x); return h&&h>p.F&&h-p.F<=999?Q(h-p.F):null; },
  w:(x,p)=>{ const h=wh(x); return W3_r21phys5(Q(h-p.F),[['the trim line’s height is taken as the thickness',h],['the floor is taken as the thickness',p.F],['the thickness is halved, one wall each',(h-p.F)/2]]); },
  ln:(x,p,r)=>'least thickness = '+qs(x)+' − '+p.F+' = '+r});
/* line-average: a scratch has bearings θ and θ + 180; doubling makes them one, wrapped past 360 */
nl('21·phys5.double',{cite:'the line-average technique',mk:()=>({}),
  say:(p,x,nm)=>'a scratch with no arrowhead lies at bearing '+nm+'°; before averaging it with others, double its bearing, wrapping round past 360°, and give the doubled bearing in degrees',
  f:x=>{ const b=wh(x); return b&&b>0&&b<360&&b!==180?Q((2*b)%360):null; },
  w:x=>{ const b=wh(x); return W3_r21phys5(Q((2*b)%360),[['the 360° is not taken off',2*b],['the bearing is turned round by 180° instead of doubled',(b+180)%360],['the bearing is halved instead of doubled',b%2===0?b/2:null],['the bearing is left as it is',b]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+'° = '+(2*wh(x))+'°'+(2*wh(x)>=360?', less 360° = ':' = ')+r});
/* ice-edge: about 3/5 of a long-held glacier's area lies above its old balance line */
nl('21·phys5.share',{cite:'the ice-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'an old glacier rebuilt from its end ridge and trim lines covers '+nm+' square kilometres, and it held its ridge a long time, so about 0.6 of its area lies above its old balance line; give that area in square kilometres',
  f:x=>{ if(!(x.p>0)||!(x.q>=1)) return null; const r=qm(x,Q(3,5)); return ok_r21phys5(r)?r:null; },
  w:x=>W3_r21phys5(qm(x,Q(3,5)),[['the share below the line, 0.4, is used',qm(x,Q(2,5))],['0.6 is read as one sixth',qd(x,Q(6))],['a little over half, 0.5, is used, as for a living glacier near balance',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'0.6 × '+qs(x)+' = '+r});
/* valley-shape: k times as far out the side rises k^b times as high, so b = log of the height ratio over log k */
nl('21·phys5.power',{cite:'the valley-shape technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'across a valley, '+p.k+' times as far out from the middle of the floor the side rises '+nm+' times as high; fitting height = a × distance^b through the logs, give b',
  f:(x,p)=>{ const h=wh(x); if(!(h>=2)) return null; for(let b=1;b<=4;b++){ if(Math.pow(p.k,b)===h) return Q(b); } if(p.k===4){ for(let b=1;b<=7;b+=2){ if(Math.pow(2,b)===h) return Q(b,2); } } return null; },
  w:(x,p)=>{ const h=wh(x); let r=null; for(let b=1;b<=4;b++) if(Math.pow(p.k,b)===h) r=Q(b); if(!r&&p.k===4) for(let b=1;b<=7;b+=2) if(Math.pow(2,b)===h) r=Q(b,2); return W3_r21phys5(r,[['the height ratio is divided by the distance ratio, with no logs',Q(h,p.k)],['the height ratio itself is taken as b',h],['the logs are set the wrong way up',r?qd(Q(1),r):null]]); },
  ln:(x,p,r)=>'b = ln '+qs(x)+' ÷ ln '+p.k+' = '+r});
sd('21·phys5.counts','21·phys5','glacier readings: areas, heights, bearings and ratios',()=>pick([pick([2,4,8,9,16,27,32]),pick([10,15,20,25,30]),pick([450,500,560,600,640,700,800]),pick([10,25,190,200,15,100,250,300])]));
//@st
const OK_r21phys5=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21phys5=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21phys5(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21phys5=a=>a.p/a.q;
/* stake: a depth of snow, old snow or ice to metres of water, depth × density ÷ 1000; the stuff rides as q.sub */
T('21·phys5.water','21·phys5','metres','metres of water','the stake technique',
  (q,c)=>{ const L=[['snow',380],['snow',400],['old snow',500],['ice',900]], m=pk(L.filter(a=>(!q.sub||a[0]===q.sub)&&F_r21phys5(q.v)>=0.1&&F_r21phys5(q.v)<=20&&OK_r21phys5(qm(q.v,Q(a[1],1000)),'metres of water'))); return m?{sub:m[0],d:m[1]}:null; },
  p=>'that is a depth of '+p.sub+' on a glacier, of density '+p.d+' kg a cubic metre, and water is 1000 kg a cubic metre; a depth is changed to the depth of water it would melt to by its density over water’s: find it in metres of water',
  (p,x)=>qm(x,Q(p.d,1000)),
  (p,x)=>V_r21phys5(qm(x,Q(p.d,1000)),'metres of water',[[x,'the depth is used as it is, unchanged to water'],[qm(x,Q(1000,p.d)),'the densities are set the wrong way up'],[qm(x,Q(p.d,100)),'the density is divided by 100, not 1000'],[qm(x,Q(9,10)),'ice’s 0.9 is used for every layer']]));
/* trim-line: the old ice's thickness to the pull along its bed, ρ g H sin α, with ice 900 kg a cubic metre and g = 9.8 */
T('21·phys5.pull','21·phys5','metres','kilopascals','the trim-line technique',
  q=>{ const s=pk([[1,50],[1,40],[1,30],[1,25],[1,20],[1,15],[1,10],[3,100],[3,50],[7,200]].filter(([a,b])=>F_r21phys5(q.v)>=20&&F_r21phys5(q.v)<=2000&&OK_r21phys5(qm(q.v,Q(8820*a,1000*b)),'kilopascals')&&F_r21phys5(qm(q.v,Q(8820*a,1000*b)))>=20&&F_r21phys5(qm(q.v,Q(8820*a,1000*b)))<=250)); return s?{a:s[0],b:s[1]}:null; },
  p=>'that is the thickness of an old glacier, read from the trim line on its valley walls; its surface fell with a slope whose sine is '+qs(Q(p.a,p.b))+', and ice of 900 kg a cubic metre pulls along its bed with ρgH sin α for each square metre, g = 9.8: find that pull in kilopascals',
  (p,x)=>qm(x,Q(8820*p.a,1000*p.b)),
  (p,x)=>V_r21phys5(qm(x,Q(8820*p.a,1000*p.b)),'kilopascals',[[qm(x,Q(900*p.a,1000*p.b)),'g is left out'],[qm(x,Q(9800*p.a,1000*p.b)),'water’s density, 1000, is used for the ice'],[qm(x,Q(8820*p.a,500*p.b)),'the slope is doubled'],[qm(x,Q(8820*p.a,p.b)),'the pascals are not changed to kilopascals']]));
//@src
S('21·phys5.s_pit','21·phys5','metres','a spring snow pit',()=>{ const n=pk([2,3,4,5]), w=pk(WHO); return {v:Q(n),sub:'snow',story:w+' digs a snow pit on a glacier in spring at '+AT()+': it is '+n+' metres deep.'}; });
S('21·phys5.s_ice','21·phys5','metres','an old glacier’s depth',()=>{ const n=pk([250,300,400,430,500,600]), w=pk(WHO); return {v:Q(n),story:w+' finds a trim line high on the walls of an empty valley at '+AT()+': the old ice was at least '+n+' metres thick.'}; });
