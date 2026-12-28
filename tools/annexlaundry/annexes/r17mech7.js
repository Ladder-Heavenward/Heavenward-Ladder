/* 17·mech7 How Fast Does a Casting Freeze? (mechanical engineering, rung 17). Techniques: freezing-size, riser, pouring, spinning,
   strand, falling-drop, moulding, build-direction. Numbers only from the page: a cube's freezing size a³/(6a²), the mould figure about
   5 minutes a square centimetre; aluminium shrinks a fifteenth, a riser gives a seventh of its volume, a riser standing on the casting
   has freezing size D/5; a jet of 2.0 m/s from a 20 cm fall, a flow share of 0.8, about
   10 seconds to fill; a spun mould r → 4r turns at half the speed for the same g number; the strand's middle frozen in about 19 minutes;
   a lead drop falling freely ½gt² with g 9.8; clamp = shadow area × 40 MPa; a wall twice as thick cools in four times the time;
   layers 0.2 mm deep. Other figures (test figures, fill times, pull speeds, pressures) are made-up cases.
   No link: the sprue's taper and the jet speed are square roots of 2gh that are not exact; the sand's let-through number 501/(pt)
   is a fitted figure with no exact use; the pattern's 1.3 per cent gives no small fractions; the cooling-time log of the moulding technique is not exact. */
//@nl
const W_r17mech7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* freezing-size: a cube a cm on a side has volume a³ and cooling surface 6a², so its freezing size is a ÷ 6 */
nl('17·mech7.cube',{cite:'the freezing-size technique',mk:()=>({}),
  say:(p,x,nm)=>'a test cube of metal is '+nm+' cm on a side and cools through all six faces into the sand; give its freezing size, its volume over its cooling surface, in cm',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=60?Q(a,6):null; },
  w:x=>W_r17mech7(Q(x.p,6),[['one face is taken as the whole cooling surface',x],['the surface is put over the volume',Q(6,x.p)],['the top and bottom are left out of the cooling surface',Q(x.p,4)],['the cube is taken to cool through three faces',Q(x.p,3)]]),
  ln:(x,p,r)=>'M = a³ ÷ 6a² = '+qs(x)+' ÷ 6 = '+r});
/* riser: a round riser D across and D tall, its foot on the casting, cools by its side and top: πD³/4 over 5πD²/4 = D ÷ 5 */
nl('17·mech7.riserm',{cite:'the riser technique',mk:()=>({}),
  say:(p,x,nm)=>'a round riser is '+nm+' cm across and as tall, and stands on the casting, so only its side and top cool; give its freezing size, its volume over its cooling surface, in cm',
  f:x=>{ const d=wh(x); return d&&d>=2&&d<=60?Q(d,5):null; },
  w:x=>W_r17mech7(Q(x.p,5),[['the foot is counted as cooling too',Q(x.p,6)],['only the side is counted as cooling',Q(x.p,4)],['the width is used as if it were the radius',Q(x.p,10)]]),
  ln:(x,p,r)=>'M = (πD³/4) ÷ (5πD²/4) = D ÷ 5 = '+qs(x)+' ÷ 5 = '+r});
/* build-direction: a part h mm tall printed in layers 0.2 mm deep needs h ÷ 0.2 = 5h layers */
nl('17·mech7.layers',{cite:'the build-direction technique',mk:()=>({}),
  say:(p,x,nm)=>'a part stands '+nm+' mm tall the way it is to be printed, in layers 0.2 mm deep; give the number of layers',
  f:x=>{ const h=wh(x); return h&&h>=1&&h<=199?Q(5*h):null; },
  w:x=>W_r17mech7(Q(5*x.p),[['the height is multiplied by the layer depth',qm(x,Q(1,5))],['each millimetre is taken as one layer',x],['a layer is counted at each end of the height',Q(5*x.p+1)],['the layers are taken as 0.1 mm deep',Q(10*x.p)]]),
  ln:(x,p,r)=>qs(x)+' ÷ 0.2 = '+r});
/* strand: a cooled shell grows as the square root of time, so a shell k times as thick takes k² times as long */
nl('17·mech7.shell',{cite:'the strand technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a steel shell freezing inward from a cooled copper box reaches the thickness needed '+nm+' minutes after entering it; give the minutes for a shell '+p.k+' times as thick, the shell growing as the square root of the time',
  f:(x,p)=>qpos(x)&&x.p*p.k*p.k*p.k<=999?qm(x,Q(p.k*p.k)):null,
  w:(x,p)=>W_r17mech7(qm(x,Q(p.k*p.k)),[['the time is taken to grow as the shell, '+p.k+' times the shell in '+p.k+' times the time',qm(x,Q(p.k))],['the square root is put on the wrong side, so the time is divided',qd(x,Q(p.k*p.k))],['the shell is cubed',qm(x,Q(p.k*p.k*p.k))]]),
  ln:(x,p,r)=>'t grows as s²: '+qs(x)+' × '+p.k+'² = '+r});
/* falling-drop: a small drop sheds heat from its face, so its freezing time grows as its radius, not its square */
nl('17·mech7.drop',{cite:'the falling-drop technique',mk:()=>({k:pick([2,3,4])}),
  say:(p,x,nm)=>'a small lead drop cools evenly through and freezes in '+nm+' seconds as it falls; give the seconds for a drop '+p.k+' times the radius, the heat it holds growing as the cube of the radius and its face as the square',
  f:(x,p)=>qpos(x)&&x.p*p.k*p.k*p.k<=999?qm(x,Q(p.k)):null,
  w:(x,p)=>W_r17mech7(qm(x,Q(p.k)),[['the soak-through rule is used, as if heat had to cross the drop: the radius squared',qm(x,Q(p.k*p.k))],['only the heat held is counted, the radius cubed',qm(x,Q(p.k*p.k*p.k))],['the bigger face is taken to freeze it faster',qd(x,Q(p.k))]]),
  ln:(x,p,r)=>'t grows as r: '+qs(x)+' × '+p.k+' = '+r});
sd('17·mech7.counts','17·mech7','cube sides, riser widths, heights and times',()=>pick([pick([3,5,6,10,12]),pick([5,8,10,15,20]),pick([10,20,40,60]),pick([1,2,3,4,6])]));
//@st
const SI_r17mech7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17mech7=v=>!!v&&v.p>0&&v.q>=1&&v.p/v.q<=99999&&nice(v)&&SI_r17mech7(v);
const V_r17mech7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17mech7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17mech7=a=>a.p/a.q;
const T0_r17mech7=T;
{ /* stations dealt only when the input is positive, the answer shows in four figures and three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17mech7(id,step,i,o,cite,mk.length>1?(q,c)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q,c); return p&&OK_r17mech7(f(p,q.v))&&w(p,q.v).length>=3?p:null; }:q=>{ if(!q||!q.v||!(q.v.p>0)) return null; const p=mk(q); return p&&OK_r17mech7(f(p,q.v))&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* freezing-size: a freezing size in cm to a freezing time in minutes, t = B M² */
T('17·mech7.freeze','17·mech7','centimetres','minutes','the freezing-size technique',
  (q,c)=>{ const M=F_r17mech7(q.v); if(M<0.25||M>5) return null; const B=pk([2,3,4,5,6].filter(B=>OK_r17mech7(qm(Q(B),qm(q.v,q.v))))); return B?{B}:null; },
  p=>'that is the freezing size of a casting, its volume over its cooling surface, and a test piece in the same sand gives a mould figure of '+p.B+' minutes a square centimetre; the freezing time is the figure times the size squared: find it in minutes',
  (p,x)=>qm(Q(p.B),qm(x,x)),
  (p,x)=>V_r17mech7(qm(Q(p.B),qm(x,x)),[[qm(Q(p.B),x),'the size is not squared'],[qd(qm(x,x),Q(p.B)),'the size squared is divided by the figure'],[qm(Q(p.B*p.B),qm(x,x)),'the figure is squared along with the size'],[qm(Q(2*p.B),x),'the size is doubled, not squared']]));
/* freezing-size: a casting's volume in millilitres to its freezing size in cm, over its cooling surface */
T('17·mech7.size','17·mech7','millilitres','centimetres','the freezing-size technique',
  q=>{ const A=pk([50,80,100,120,150,160,200,240,250,300,400,480,500,600,800,960].filter(A=>{ const v=qd(q.v,Q(A)); return OK_r17mech7(v)&&F_r17mech7(v)>=0.25&&F_r17mech7(v)<=6; })); return A?{A}:null; },
  p=>'that is the volume of a casting, a millilitre being a cubic centimetre, and its cooling surface is '+p.A+' square centimetres; its freezing size is its volume over its cooling surface: find it in cm',
  (p,x)=>qd(x,Q(p.A)),
  (p,x)=>V_r17mech7(qd(x,Q(p.A)),[[qd(Q(p.A),x),'the surface is put over the volume'],[qd(x,Q(2*p.A)),'the surface is counted twice, inside and out'],[qm(qd(x,Q(p.A)),qd(x,Q(p.A))),'the size is squared here, as the freezing time will need'],[qd(x,Q(6*p.A)),'the surface is taken as one face of six and divided again by 6'],[qm(x,Q(p.A)),'the volume is multiplied by the surface']]));
/* riser: a casting's volume to the riser volume it needs, 7 × its shrink of a fifteenth (aluminium) */
T('17·mech7.riser','17·mech7','millilitres','millilitres','the riser technique',
  (q,c)=>F_r17mech7(q.v)>=15&&F_r17mech7(q.v)<=30000?{}:null,
  ()=>'that is the volume of an aluminium casting, which shrinks by a fifteenth as it freezes; a riser can give only a seventh of its own volume before it freezes too, so it must hold 7 times the shrink: find the riser’s volume in millilitres',
  (p,x)=>qm(x,Q(7,15)),
  (p,x)=>V_r17mech7(qm(x,Q(7,15)),[[qd(x,Q(15)),'the shrink alone is taken as the riser'],[qm(x,Q(15,7)),'the fractions are turned upside down'],[qm(x,Q(7)),'the shrink is taken as the whole casting'],[qm(x,Q(8,15)),'the shrink is added again on top of the seven']]));
/* pouring: a casting's volume to the gate's area, A = V ÷ (0.8 × 200 cm/s × t) */
T('17·mech7.gate','17·mech7','millilitres','square centimetres','the pouring technique',
  q=>{ const t=pk([5,8,10,12,15,20].filter(t=>OK_r17mech7(qd(q.v,Q(160*t))))); return t?{t}:null; },
  p=>'that is the volume of a casting, in cubic centimetres; metal falling 20 cm reaches the gate at about 2.0 m/s, 200 cm/s, with a flow share of 0.8, and the gate must pass it all in '+p.t+' seconds: find the gate’s area in square centimetres',
  (p,x)=>qd(x,Q(160*p.t)),
  (p,x)=>V_r17mech7(qd(x,Q(160*p.t)),[[qd(x,Q(200*p.t)),'the flow share is left out'],[qd(qm(x,Q(4,5)),Q(200*p.t)),'the flow share multiplies the volume instead of the flow'],[qd(x,Q(2*p.t)),'the speed is left in metres a second']]));
/* spinning: turns a minute for a spun mould to turns a minute for one k² times the radius, the same g number: N ÷ k */
T('17·mech7.spin','17·mech7','turns a minute','turns a minute','the spinning technique',
  (q,c)=>{ const k=pk([2,3].filter(k=>OK_r17mech7(qd(q.v,Q(k))))); return F_r17mech7(q.v)>=60&&F_r17mech7(q.v)<=6000&&k?{k}:null; },
  p=>'that is the speed of a spun pipe mould; one '+(p.k*p.k)+' times its radius is wanted at the same g number at the wall, and the turns go as one over the square root of the radius: find its speed in turns a minute',
  (p,x)=>qd(x,Q(p.k)),
  (p,x)=>V_r17mech7(qd(x,Q(p.k)),[[qd(x,Q(p.k*p.k)),'the turns are taken to go as one over the radius'],[qm(x,Q(p.k)),'a wider mould is taken to need more turns'],[x,'the same speed is taken to give the same g number']]));
/* strand: pulling speed in metres a minute to the length still liquid inside, the speed times the minutes to freeze the middle */
T('17·mech7.core','17·mech7','metres a minute','metres','the strand technique',
  q=>{ const T=pk([10,12,15,19,20,25].filter(T=>OK_r17mech7(qm(q.v,Q(T))))); return F_r17mech7(q.v)>=0.1&&F_r17mech7(q.v)<=100&&T?{T}:null; },
  p=>'that is the speed a slab of steel is pulled from its cooled box, and its middle freezes '+p.T+' minutes after it leaves; the strand stays liquid inside for the speed times that time: find how far, in metres',
  (p,x)=>qm(x,Q(p.T)),
  (p,x)=>V_r17mech7(qm(x,Q(p.T)),[[qd(x,Q(p.T)),'the speed is divided by the time'],[qd(Q(p.T),x),'the time is divided by the speed'],[qm(x,Q(60*p.T)),'the minutes are turned to seconds against a speed a minute'],[qa(qm(x,Q(p.T)),Q(7,10)),'the 0.7 m of the cooled box is added on, though the time is counted from leaving it']]));
/* falling-drop: seconds to freeze to the metres a drop falls freely meanwhile, ½ × 9.8 × t² */
T('17·mech7.shot','17·mech7','seconds','metres','the falling-drop technique',
  (q,c)=>{ const t=F_r17mech7(q.v); if(t<0.5||t>6) return null; const v=qm(Q(49,10),qm(q.v,q.v)); return OK_r17mech7(v)?{}:null; },
  ()=>'that is the time a small lead drop takes to freeze as it falls down a shot tower; falling freely it covers half of 9.8 m/s² times the time squared, the most height it can need: find the height in metres',
  (p,x)=>qm(Q(49,10),qm(x,x)),
  (p,x)=>V_r17mech7(qm(Q(49,10),qm(x,x)),[[qm(Q(49,5),qm(x,x)),'the half is left off'],[qm(Q(49,10),x),'the time is not squared'],[qm(Q(49,5),x),'the speed at the end is found, not the height'],[qm(Q(5),qm(x,x)),'g is rounded to 10 m/s²']]));
/* moulding: shadow area in square centimetres to the clamp in kilonewtons, area × cavity pressure (1 cm² at 1 MPa is 0.1 kN) */
T('17·mech7.clamp','17·mech7','square centimetres','kilonewtons','the moulding technique',
  q=>{ const P=pk([30,40,50,60].filter(P=>OK_r17mech7(qm(q.v,Q(P,10))))); return F_r17mech7(q.v)>=10&&F_r17mech7(q.v)<=20000&&P?{P}:null; },
  p=>'that is the shadow of a plastic part on the parting face of its steel mould, and the melt presses on the mould at '+p.P+' MPa; a square centimetre at 1 MPa takes 0.1 kN, and the clamp must at least match area times pressure: find the clamp in kilonewtons',
  (p,x)=>qm(x,Q(p.P,10)),
  (p,x)=>V_r17mech7(qm(x,Q(p.P,10)),[[qm(x,Q(p.P,5)),'both faces of the part are counted, not its shadow'],[qm(x,Q(p.P,100)),'the 0.1 kN a square centimetre is taken as 0.01 kN'],[qm(x,Q(p.P)),'the square centimetres are not turned to square metres']]));
/* moulding: a part's cooling time in seconds to the time for a wall k times as thick, k² times as long */
T('17·mech7.wall','17·mech7','seconds','seconds','the moulding technique',
  (q,c)=>{ const k=pk([2,3,Q(1,2)].filter(k=>OK_r17mech7(qm(q.v,qm(Q(k),Q(k)))))); return F_r17mech7(q.v)>=1&&F_r17mech7(q.v)<=120&&k!=null?{k:Q(k)}:null; },
  p=>'that is how long a moulded plastic part must cool before it is thrown out; its cooling time grows as its wall’s thickness squared, and a wall '+qs(p.k)+' times as thick is wanted: find the new time in seconds',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V_r17mech7(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the time is taken to grow as the thickness'],[qd(x,qm(p.k,p.k)),'the square is divided, not multiplied'],[qm(x,qm(p.k,qm(p.k,p.k))),'the thickness is cubed']]));
}
//@src
S('17·mech7.s_cast','17·mech7','millilitres','an aluminium casting',()=>{ const n=pk([480,800,1200,1500,2400,3000]), w=pk(WHO); return {v:Q(n),story:w+' works out the volume of an aluminium casting at '+AT()+': '+n.toLocaleString('en-US')+' cubic centimetres, that is millilitres.'}; });
S('17·mech7.s_pull','17·mech7','metres a minute','a slab caster',()=>{ const m=pk([[Q(1),'1'],[Q(2),'2'],[Q(3),'3'],[Q(3,2),'1.5'],[Q(5,2),'2.5']]), w=pk(WHO); return {v:m[0],story:w+' sets the pull of a slab caster at '+AT()+': '+m[1]+' metres a minute.'}; });
