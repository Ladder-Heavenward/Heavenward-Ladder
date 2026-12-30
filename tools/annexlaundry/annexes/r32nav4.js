/* 32·nav4 How Does a Moving Antenna Make a Sharp Picture? (navigation, rung 32). Techniques: side-scan, real-beam, made-row, strip,
   turning-target. Numbers only from the page: g = √(s² − h²); rock height = towfish height × shadow ÷ ground range to the shadow's end
   (20 × 15 ÷ 75 = 4 m); real cell λR/D (0.056 × 850 km ≈ 4.8 km); made-row cell D/2; pulse rate at least 2v/D (15 000 ÷ 10 = 1500 a
   second); strip at most c ÷ (2 × rate); sonar pings 2R ÷ 1500 apart; cell λ ÷ (2Δθ). Light's three hundred thousand kilometres a second
   and sound's 1500 m a second in sea water are textbook constants; heights, ranges, antennas and turns are made-up cases.
   All techniques linked; no number links, since every step carries a unit. */
//@st
const F_r32nav4=a=>a.p/a.q, sub_r32nav4=(a,b)=>qa(a,qn(b)), EQ_r32nav4=(a,b)=>a.p*b.q===b.p*a.q;
/* the walk writes an amount from rung 8 up as 1.0 to 999.9 with a front part (kilo, milli ...) where the unit takes one; other units must stay nice */
const OK_r32nav4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!isFinite(v.p/v.q)) return false; const B={metres:[-9,3],seconds:[-9,0],hertz:[0,9],grams:[-6,3]}, m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10);
  if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V3_r32nav4=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!OK_r32nav4(v,u)||EQ_r32nav4(v,r)||o.some(z=>EQ_r32nav4(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* a station whose cases are listed by C(q); a case is kept only when the answer and three distinct slips can be written */
/* use: T(id, step, in, out, cite, ...ST_r32nav4(out, cases, say, f, slips, two)); two = 1 keeps the station from being walked back */
const ST_r32nav4=(ou,C,say,f,w,two)=>{ const chk=q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const P=C(q).filter(p=>{ const r=f(p,q.v); return OK_r32nav4(r,ou)&&V3_r32nav4(r,ou,w(p,q.v)).length===3; }); return P.length?pk(P):null; };
  return [two?((q,c)=>chk(q)):(q=>chk(q)),say,f,(p,x)=>V3_r32nav4(f(p,x),ou,w(p,x))]; };
const DEC_r32nav4=v=>{ for(let k=0;k<=5;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
/* side-scan: slant range to ground range by the right triangle with the towfish's height; the height is a share of the slant that keeps the root whole */
T('32·nav4.ground','32·nav4','metres','metres','the side-scan technique',...ST_r32nav4('metres',
  q=>F_r32nav4(q.v)>400||F_r32nav4(q.v)<10?[]:[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[4,3,5]].map(([a,b,c])=>({h:qm(q.v,Q(a,c)),g:Q(b,c)})).filter(p=>OK_r32nav4(p.h,'metres')&&F_r32nav4(p.h)>=2),
  p=>'that is the slant range from a towed side-looking sonar '+DEC_r32nav4(p.h)+' m above a flat seabed to a point on it, read from the echo’s time of return; the distance across the seabed is the level side of the right triangle whose upright side is the towfish’s height: find that ground range in metres',
  (p,x)=>qm(x,p.g),
  (p,x)=>[[sub_r32nav4(x,p.h),'the height is taken off the slant range, not its square off the square'],[x,'the slant range is taken as the ground range'],[p.h,'the towfish’s height is taken as the ground range'],[qa(x,p.h),'the height is added to the slant range']],1));
/* side-scan: a shadow's length to the height of the rock that throws it, by similar triangles */
T('32·nav4.shadow','32·nav4','metres','metres','the side-scan technique',...ST_r32nav4('metres',
  q=>{ const o=[]; for(const h of [10,15,20,25,30]) for(const R of [50,60,75,80,100,120,150]) if(F_r32nav4(q.v)<R/2) o.push({h,R}); return o; },
  p=>'that is the length of the dark shadow across a flat seabed behind a rock in a side-scan picture; the towfish runs '+p.h+' m above the seabed and the ground range out to the shadow’s far end is '+p.R+' m, and the rock, its shadow and the grazing ray make a triangle like the towfish’s: find the rock’s height in metres',
  (p,x)=>qm(x,Q(p.h,p.R)),
  (p,x)=>[[qm(x,Q(p.R,p.h)),'the ratio of the triangles is turned over'],[qd(qm(x,Q(p.h)),sub_r32nav4(Q(p.R),x)),'the range to the shadow’s near end is used, not its far end'],[qm(x,Q(p.h,2*p.R)),'the height is halved, as if the ray went out and back'],[Q(p.h),'the towfish’s height is given']]));
/* real-beam: a slant range in kilometres to the along-track cell λR/D, in metres */
T('32·nav4.real','32·nav4','kilometres','metres','the real-beam technique',...ST_r32nav4('metres',
  q=>[[3,10],['5.6',10],[3,12],[6,12],[24,12],[5,10],[3,15],[6,15],[24,10]].map(([l,D])=>({l,D,k:Q(Math.round(Number(l)*100),D*10)})),
  p=>'that is the slant range from a radar that looks sideways at the ground with a real antenna '+p.D+' m long along the track, sending waves '+p.l+' cm long; its beam is about λ/D wide, so it cannot part things along the track closer than λR/D: find that cell in metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qm(x,qd(p.k,Q(2))),'the made row’s halving is used for a real beam'],[qd(qm(x,p.k),Q(1000)),'the kilometres are not turned into metres'],[Q(p.D,2),'the made row’s cell, half the antenna, is given'],[qm(x,qd(p.k,Q(100))),'the wavelength is read in metres as if it were centimetres']]));
/* made-row: an antenna's length to the along-track cell when echoes are added along the path, D/2 whatever the range */
T('32·nav4.cell','32·nav4','metres','metres','the made-row technique',...ST_r32nav4('metres',
  q=>F_r32nav4(q.v)<=30?[{}]:[],
  ()=>'that is the length along the track of a radar antenna that moves and adds its echoes with their turns undone, making a row as long as its beam’s width on the ground, whose out-and-back beam is half as wide as a one-way row’s: find the along-track cell in metres, whatever the range',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>[[x,'the cell is taken as the whole antenna, forgetting out and back halves it'],[qm(x,Q(2)),'a longer antenna is taken to make the cell finer, so the length is doubled'],[qd(x,Q(4)),'out and back is counted twice']]));
/* strip: the speed along the path to the least pulse rate, 2v/D */
T('32·nav4.rate','32·nav4','metres a second','hertz','the strip technique',...ST_r32nav4('hertz',
  q=>[2,4,5,8,10,12,15].map(D=>({D})),
  p=>'that is the speed along its path of a radar that adds its echoes along the path with an antenna '+p.D+' m long; the made row must be sampled at least once every D/2 of path, a pulse rate of at least 2v/D: find the least pulse rate in hertz',
  (p,x)=>qm(x,Q(2,p.D)),
  (p,x)=>[[qd(x,Q(p.D)),'one pulse is taken for every whole antenna length of path'],[qm(x,Q(4,p.D)),'one pulse is taken for every quarter antenna length'],[qm(x,Q(p.D,2)),'the speed is multiplied by half the antenna instead of divided']]));
/* strip: a pulse rate to the deepest strip in slant range, c ÷ (2 × rate) */
T('32·nav4.strip','32·nav4','hertz','kilometres','the strip technique',...ST_r32nav4('kilometres',
  q=>F_r32nav4(q.v)>=150&&F_r32nav4(q.v)<=60000?[{}]:[],
  ()=>'that is a radar’s pulse rate, and every echo of the strip must be back before the next pulse leaves, light running three hundred thousand kilometres a second out and back: find the deepest strip in slant range, in kilometres',
  (p,x)=>qd(Q(150000),x),
  (p,x)=>[[qd(Q(300000),x),'out and back is forgotten, so the whole light-path is taken as depth'],[qd(Q(75000),x),'out and back is counted twice'],[qd(x,Q(2)),'the rate is halved as if it were the depth']],1));
/* side-scan pings: the farthest range to the least time between pings, out and back at 1500 m a second */
T('32·nav4.ping','32·nav4','metres','seconds','the strip technique',...ST_r32nav4('seconds',
  q=>F_r32nav4(q.v)>=15&&F_r32nav4(q.v)<=1500?[{}]:[],
  ()=>'that is the farthest range a towed sonar listens to, and a ping cannot leave until its last echo is back, sound in sea water running about 1500 m a second: find the least time between pings, in seconds',
  (p,x)=>qd(x,Q(750)),
  (p,x)=>[[qd(x,Q(1500)),'the echo’s way back is forgotten'],[qd(x,Q(375)),'out and back is counted twice'],[qd(x,Q(330)),'sound’s speed in air, 330 m a second, is used'],[qm(x,Q(750)),'the range is multiplied by half the speed'],[qd(x,Q(150000000)),'the radar’s speed of light is used for sound']]));
/* turning-target: a wavelength to the cell across a turning ship, λ ÷ (2Δθ) */
T('32·nav4.turn','32·nav4','centimetres','centimetres','the turning-target technique',...ST_r32nav4('centimetres',
  q=>[[Q(1,20),'0.05'],[Q(1,10),'0.1'],[Q(1,25),'0.04'],[Q(1,50),'0.02'],[Q(3,100),'0.03']].map(([t,s])=>({t,s})),
  p=>'that is the wavelength of a still radar watching a ship turn through '+p.s+' radians while its echoes are added; the line of sight turning about the ship makes the same row as an antenna moving past, and the cell is λ/(2Δθ): find the cell across the ship in centimetres',
  (p,x)=>qd(x,qm(Q(2),p.t)),
  (p,x)=>[[qd(x,p.t),'the out-and-back halving is forgotten'],[qd(x,qm(Q(4),p.t)),'out and back is counted twice'],[qm(qd(x,Q(2)),p.t),'the wavelength is multiplied by the angle instead of divided']]));
//@src
S('32·nav4.s_sat','32·nav4','kilometres','a radar satellite’s range',()=>{ const n=pk([500,600,700,750,800,900,1000]), w=pk(WHO); return {v:Q(n),story:w+' plans a picture from a radar satellite at '+AT()+': it looks sideways at the ground from a slant range of '+n+' km.'}; });
S('32·nav4.s_tow','32·nav4','metres','a side-scan echo',()=>{ const n=pk([25,50,75,100,125,150,200,225,300]), w=pk(WHO); return {v:Q(n),story:w+' tows a side-looking sonar at '+AT()+' and reads an echo at a slant range of '+n+' m.'}; });
S('32·nav4.s_speed','32·nav4','metres a second','a radar’s speed along its path',()=>{ const n=pk([100,150,200,250,7000,7500]), w=pk(WHO); return {v:Q(n),story:w+' flies a radar that adds echoes along its path at '+AT()+': it moves at '+n.toLocaleString('en-US')+' m a second.'}; });
S('32·nav4.s_wave','32·nav4','centimetres','a radar’s wavelength',()=>{ const n=pk([3,6,10,24]), w=pk(WHO); return {v:Q(n),story:w+' sets up a harbour radar at '+AT()+': it sends waves '+n+' cm long.'}; });
