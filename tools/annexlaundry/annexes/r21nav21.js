/* 21·nav21 What Can a Dip in Starlight Reveal? (navigation, rung 21). Techniques: dip, pair-weighing, speed-swing, wobble, chord,
   water-band, rock-size. Numbers only from the page: dip = (planet radius ÷ star radius)², so the planet's radius is the star's times
   √dip; P² = a³ ÷ (M₁ + M₂) in years, AU and Suns; each star's own ellipse is the gap times the other's mass over the total; the size in
   AU is seconds of arc times parsecs; the star's speed is the planet's over the mass ratio (Jupiter: about a thousandth of the Sun);
   a chord is the hidden time times the shadow's speed (6 km/s on the page); spacing across the path = spacing along the road × sine of
   the crossing angle; a bare planet is 255 K at the Earth's distance and goes as 1 ÷ √d; the same sunlight is kept at √L AU.
   Crossing angles are made-up cases with sines from whole-number right triangles (and 30°); periods, masses and speeds are cases.
   No link: the wobble technique's unseen mass comes only by halving between guesses; the rock-size technique's 1329 ÷ √whiteness and
   the line shift 4 × 10⁻⁸ are never exact. */
//@nl
const W3_r21nav21=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const ok_r21nav21=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
const pos_r21nav21=x=>!!x&&x.p>0&&x.q>=1;
const rq_r21nav21=v=>{ const a=isq(v.p), b=isq(v.q); return a!==null&&b!==null&&a>0?Q(a,b):null; };
/* dip: the share of light lost is the radius ratio squared, here as a percent */
nl('21·nav21.dip',{cite:'the dip technique',mk:()=>({}),
  say:(p,x,nm)=>'a star’s radius is '+nm+' times its planet’s; give the dip in percent as the planet crosses the star',
  f:x=>{ if(!pos_r21nav21(x)) return null; const r=qd(Q(100),qm(x,x)); return ok_r21nav21(r)?r:null; },
  w:x=>W3_r21nav21(qd(Q(100),qm(x,x)),[['the radius ratio is not squared',qd(Q(100),x)],['the ratio is squared the wrong way up',qd(qm(x,x),Q(100))],['the share is given, not the percent',qd(Q(1),qm(x,x))]]),
  ln:(x,p,r)=>'100 × (1/'+qs(x)+')² = '+r});
/* dip, run backwards: the planet's radius as a share of the star's is √(dip as a share) */
nl('21·nav21.size',{cite:'the dip technique',mk:()=>({}),
  say:(p,x,nm)=>'a star dims by '+nm+' percent once each crossing of its planet; give the planet’s radius as a share of the star’s',
  f:x=>{ if(!pos_r21nav21(x)) return null; const r=rq_r21nav21(qd(x,Q(100))); return r&&ok_r21nav21(r)?r:null; },
  w:x=>W3_r21nav21(rq_r21nav21(qd(x,Q(100))),[['the root is not taken',qd(x,Q(100))],['the root is taken of the percent, not the share',rq_r21nav21(x)],['the dip is squared, not rooted',qm(qd(x,Q(100)),qd(x,Q(100)))],['the root of the percent is taken and then cut to a hundredth',rq_r21nav21(x)?qd(rq_r21nav21(x),Q(100)):null]]),
  ln:(x,p,r)=>'√('+qs(x)+'/100) = '+r});
/* pair-weighing: total mass in Suns = a³ ÷ P² */
nl('21·nav21.mass',{cite:'the pair-weighing technique',mk:()=>({P:pick([1,2,4,8])}),
  say:(p,x,nm)=>'two stars circle each other every '+p.P+' year'+(p.P===1?'':'s')+' with a gap whose half long axis is '+nm+' AU; give their total mass in Suns',
  f:(x,p)=>{ if(!pos_r21nav21(x)) return null; const r=qd(qm(x,qm(x,x)),Q(p.P*p.P)); return ok_r21nav21(r)?r:null; },
  w:(x,p)=>W3_r21nav21(qd(qm(x,qm(x,x)),Q(p.P*p.P)),[['the period is not squared',qd(qm(x,qm(x,x)),Q(p.P))],['the gap is squared, not cubed',qd(qm(x,x),Q(p.P*p.P))],['the law is turned over',qd(Q(p.P*p.P),qm(x,qm(x,x)))],['the half long axis is halved again before cubing',qd(qm(x,qm(x,x)),Q(8*p.P*p.P))]]),
  ln:(x,p,r)=>qs(x)+'³ ÷ '+p.P+'² = '+r});
/* pair-weighing: the heavier star's own ellipse is the gap times the lighter mass over the total */
nl('21·nav21.split',{cite:'the pair-weighing technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:3,b:2},{a:4,b:1}]),
  say:(p,x,nm)=>'two stars of '+p.a+' and '+p.b+' Sun'+(p.b===1?'':'s')+' circle their shared balance point, the gap between them '+nm+' AU across its half long axis; give the half long axis, in AU, of the heavier star’s own ellipse',
  f:(x,p)=>{ if(!pos_r21nav21(x)) return null; const r=qm(x,Q(p.b,p.a+p.b)); return ok_r21nav21(r)?r:null; },
  w:(x,p)=>W3_r21nav21(qm(x,Q(p.b,p.a+p.b)),[['the heavier star is given the bigger ellipse',qm(x,Q(p.a,p.a+p.b))],['the masses are set over each other, not over the total',qm(x,Q(p.b,p.a))],['the gap is shared equally',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.b+'/'+(p.a+p.b)+' = '+r});
/* pair-weighing: the size in AU is the angle in seconds of arc times the distance in parsecs */
nl('21·nav21.gap',{cite:'the pair-weighing technique',mk:()=>({d:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'a pair of stars '+p.d+' parsecs away has a gap whose half long axis spans '+nm+' seconds of arc; give it in AU',
  f:(x,p)=>{ if(!pos_r21nav21(x)) return null; const r=qm(x,Q(p.d)); return ok_r21nav21(r)?r:null; },
  w:(x,p)=>W3_r21nav21(qm(x,Q(p.d)),[['the angle is divided by the distance',qd(x,Q(p.d))],['the distance is divided by the angle',qd(Q(p.d),x)],['the angle and the distance are added',qa(x,Q(p.d))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.d+' = '+r});
/* water-band: a bare planet like the Earth is 255 K at 1 AU from a sun-like star, and goes as 1 ÷ √d */
nl('21·nav21.warm',{cite:'the water-band technique',mk:()=>({}),
  say:(p,x,nm)=>'a bare planet that keeps the Earth’s share of sunlight circles a star like the Sun at '+nm+' AU, and at 1 AU it would be 255 K; give its balance temperature in kelvin',
  f:x=>{ if(!pos_r21nav21(x)) return null; const s=rq_r21nav21(x); if(!s) return null; const r=qd(Q(255),s); return ok_r21nav21(r)?r:null; },
  w:x=>{ const s=rq_r21nav21(x); return W3_r21nav21(qd(Q(255),s),[['the temperature is taken to go as one over the distance',qd(Q(255),x)],['the temperature is taken to go as one over the distance squared',qd(Q(255),qm(x,x))],['the root is multiplied in, not divided',qm(Q(255),s)]]); },
  ln:(x,p,r)=>'255 ÷ √'+qs(x)+' = '+r});
/* water-band: the same sunlight is kept at √L AU from a star L times the Sun's light */
nl('21·nav21.band',{cite:'the water-band technique',mk:()=>({}),
  say:(p,x,nm)=>'a star gives '+nm+' times the Sun’s light; give the distance, in AU, at which a planet gets the same sunlight as the Earth',
  f:x=>{ if(!pos_r21nav21(x)) return null; const r=rq_r21nav21(x); return r&&ok_r21nav21(r)?r:null; },
  w:x=>W3_r21nav21(rq_r21nav21(x),[['the root is not taken',x],['the light is squared',qm(x,x)],['the root is turned over',rq_r21nav21(x)?qd(Q(1),rq_r21nav21(x)):null]]),
  ln:(x,p,r)=>'√'+qs(x)+' = '+r});
sd('21·nav21.counts','21·nav21','radius ratios, dips, gaps and lights',()=>pick([pick([2,4,5,10,20]),pick([1,4,9,16,25,36]),pick([2,3,4,6,8])]));
//@st
const OK_r21nav21=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21nav21=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21nav21(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21nav21=a=>a.p/a.q;
/* pick a case whose right answer the walk can show and that leaves three distinct slips */
const P_r21nav21=(cs,g,w,u,q,lo,hi)=>pk(cs.filter(c=>{ const x=q.v; if(!(x.p>0)||F_r21nav21(x)<lo||F_r21nav21(x)>hi) return false; const r=g(c,x); return OK_r21nav21(r,u)&&V_r21nav21(r,u,w(c,x)).length===3; }))||null;
/* speed-swing: kilometres a second of a planet to metres a second of its star, × 1000 ÷ mass ratio */
const sG_r21nav21=(p,x)=>qd(qm(x,Q(1000)),Q(p.k)), sW_r21nav21=(p,x)=>[[qd(x,Q(p.k)),'the kilometres are kept as metres'],[qm(x,Q(1000)),'the star is taken to move as fast as the planet'],[qm(x,Q(500)),'the planet and the star are taken to share the speed equally'],[qd(qm(x,Q(1000)),Q(2*p.k)),'the swing is halved, as from one side to the other']];
T('21·nav21.swing','21·nav21','kilometres a second','metres a second','the speed-swing technique',
  q=>P_r21nav21([250,500,1000,2000].map(k=>({k})),sG_r21nav21,sW_r21nav21,'metres a second',q,2,300),
  p=>'that is a planet’s speed round the balance point it shares with its star, the star being '+p.k.toLocaleString('en-US')+' times as heavy; the star circles in the same period at the planet’s speed over that ratio: find the star’s speed in metres a second',
  sG_r21nav21,(p,x)=>V_r21nav21(sG_r21nav21(p,x),'metres a second',sW_r21nav21(p,x)));
/* chord: seconds hidden to kilometres of chord, × the shadow's speed */
const cG_r21nav21=(p,x)=>qm(x,Q(p.v)), cW_r21nav21=(p,x)=>[[qd(x,Q(p.v)),'the time is divided by the speed'],[qm(x,Q(p.v,2)),'the time is halved, as if it were a round trip'],[qa(x,Q(p.v)),'the speed is added to the time']];
T('21·nav21.chord','21·nav21','seconds','kilometres','the chord technique',
  q=>P_r21nav21([4,5,6,8].map(v=>({v})),cG_r21nav21,cW_r21nav21,'kilometres',q,1,30),
  p=>'that is how long a watcher saw a star hidden as an asteroid’s shadow swept past at '+p.v+' km/s; the chord the watcher sat in is the hidden time times the shadow’s speed: find the chord in kilometres',
  cG_r21nav21,(p,x)=>V_r21nav21(cG_r21nav21(p,x),'kilometres',cW_r21nav21(p,x)));
/* chord: kilometres between watchers along a road to kilometres across the shadow's path, × sine of the crossing angle */
const aG_r21nav21=(p,x)=>qm(x,p.s), aW_r21nav21=(p,x)=>[[p.c?qm(x,p.c):null,'the cosine is used in place of the sine'],[qd(x,p.s),'the spacing is divided by the sine'],[x,'the spacing along the road is taken as the spacing across'],[qm(x,qm(p.s,p.s)),'the sine is taken twice']];
T('21·nav21.across','21·nav21','kilometres','kilometres','the chord technique',
  q=>P_r21nav21([{s:Q(1,2),c:null,ss:'1/2, 30°'},{s:Q(3,5),c:Q(4,5),ss:'3/5'},{s:Q(4,5),c:Q(3,5),ss:'4/5'}],aG_r21nav21,aW_r21nav21,'kilometres',q,2,60),
  p=>'that is the spacing of watchers along a road that crosses an asteroid shadow’s path at an angle whose sine is '+p.ss+'; their spacing across the path is the spacing along the road times that sine: find it in kilometres',
  aG_r21nav21,(p,x)=>V_r21nav21(aG_r21nav21(p,x),'kilometres',aW_r21nav21(p,x)));
//@src
S('21·nav21.s_hidden','21·nav21','seconds','a star hidden by an asteroid',()=>{ const n=pk([3,4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' times a star blinking out behind an asteroid at '+AT()+': it stays hidden '+n+' seconds.'}; });
S('21·nav21.s_planet','21·nav21','kilometres a second','a planet’s speed round its star',()=>{ const n=pk([10,12,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' works out a planet’s speed round its star at '+AT()+': '+n+' km/s.'}; });
