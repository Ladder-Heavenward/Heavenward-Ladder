/* 17·meas11 How Is a Colour Measured? (measuring instruments, rung 17). Techniques: colorimeter, spectrophotometer, even-step, distance,
   shine-and-haze. Numbers only from the page: gain = the white tile's certified 93.0 over its 1.860 V, 50 a volt, Y = 50 × 0.400 = 20.0;
   the share x = X/(X + Y + Z) (18.0 over 76.0); bands 10 nm wide from 400 to 700 nm, thirty one, each read three times (sample, tile,
   trap); reflectance (sample − trap) ÷ (tile − trap) × the tile's certified reflectance (1840, 2040, 40, 0.920 give 0.828);
   L* = 116 (Y/Yₙ)^⅓ − 16 with Yₙ = 100; ΔE the root of the summed squares; shine read at 60 degrees, 20 above about 70 and 85 below about
   10; haze = T₄/T₂ − T₃/T₁. Tiles, sums, counts, readings and differences other than the page's are made-up cases, chosen so cube
   roots and roots come out exact. */
//@nl
const W_r17meas11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CB_r17meas11=n=>{ if(!(n>=0)) return null; const r=Math.round(Math.cbrt(n)); return r*r*r===n?r:null; };
const SQ_r17meas11=n=>{ if(!(n>=0)) return null; const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; };
/* colorimeter: the gain set on a certified white tile, then Y = gain × the cell's volts */
nl('17·meas11.gain',{cite:'the colorimeter technique',mk:()=>pick([{c:93,v:Q(93,50)},{c:90,v:Q(3,2)},{c:96,v:Q(2)},{c:80,v:Q(8,5)},{c:95,v:Q(19,10)}]),
  say:(p,x,nm)=>'a colorimeter’s Y cell reads a white tile certified at Y = '+p.c+' as '+String(p.v.p/p.v.q)+' V, the dark reading already taken off; a paint then reads '+nm+' V on the same cell: give the paint’s Y',
  f:(x,p)=>qpos(x)&&qlt(x,Q(3))?qm(x,qd(Q(p.c),p.v)):null,
  w:(x,p)=>W_r17meas11(qm(x,qd(Q(p.c),p.v)),[['the tile’s volts are left out, its certified number taken as the gain',qm(x,Q(p.c))],['the gain is turned over',qm(x,qd(p.v,Q(p.c)))],['the paint’s volts are put over the tile’s, without the certificate',qd(x,p.v)],['the volts are read as Y',x]]),
  ln:(x,p,r)=>'gain '+p.c+' ÷ '+String(p.v.p/p.v.q)+' = '+qs(qd(Q(p.c),p.v))+' a volt; '+qs(qd(Q(p.c),p.v))+' × '+qs(x)+' = '+r});
/* colorimeter: the first share x = X ÷ (X + Y + Z) */
nl('17·meas11.share',{cite:'the colorimeter technique',mk:()=>pick([{Y:20,Z:40},{Y:30,Z:30},{Y:20,Z:20},{Y:25,Z:15},{Y:40,Z:20},{Y:10,Z:30}]),
  say:(p,x,nm)=>'a colour’s three sums are X = '+nm+', Y = '+p.Y+' and Z = '+p.Z+'; give its first share, which leaves brightness aside',
  f:(x,p)=>{ const v=qd(x,qa(x,Q(p.Y+p.Z))); return qpos(x)&&v.q<=12?v:null; },
  w:(x,p)=>W_r17meas11(qd(x,qa(x,Q(p.Y+p.Z))),[['X is put over the other two sums only',qd(x,Q(p.Y+p.Z))],['X is put over Y alone',qd(x,Q(p.Y))],['the second share, Y over the total, is given',qd(Q(p.Y),qa(x,Q(p.Y+p.Z)))],['the total is put over X',qd(qa(x,Q(p.Y+p.Z)),x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+p.Y+' + '+p.Z+') = '+r});
/* spectrophotometer: reflectance = (sample − trap) ÷ (tile − trap) × the tile's certified reflectance */
nl('17·meas11.refl',{cite:'the spectrophotometer technique',mk:()=>pick([{w:10,t:1,r:Q(9,10)},{w:9,t:1,r:Q(4,5)},{w:7,t:1,r:Q(1,2)},{w:13,t:1,r:Q(3,4)},{w:11,t:2,r:Q(9,10)}]),
  say:(p,x,nm)=>'in one band a cell reads '+nm+' hundred counts for a paint, '+p.w+' hundred for the white tile and '+p.t+' hundred for the black trap; the tile’s certified reflectance is '+String(p.r.p/p.r.q)+': give the paint’s reflectance in that band',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.t||n>=p.w) return null; const v=qm(Q(n-p.t,p.w-p.t),p.r); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r17meas11(qm(Q(n-p.t,p.w-p.t),p.r),[['the trap is not taken off',qm(Q(n,p.w),p.r)],['the tile’s certified reflectance is left out',Q(n-p.t,p.w-p.t)],['the trap is taken off the paint only',qm(Q(n-p.t,p.w),p.r)],['the tile’s reflectance divides instead of multiplying',qd(Q(n-p.t,p.w-p.t),p.r)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.t+') ÷ ('+p.w+' − '+p.t+') × '+String(p.r.p/p.r.q)+' = '+r});
/* even-step: lightness L* = 116 (Y/100)^⅓ − 16 */
nl('17·meas11.light',{cite:'the even-step technique',mk:()=>({}),
  say:(p,x,nm)=>'a colour’s Y is '+nm+' of the Y of white under the same lamp; give its lightness on the even-step scale',
  f:x=>{ if(!qpos(x)||qlt(Q(1),x)) return null; const s=x, a=CB_r17meas11(s.p), b=CB_r17meas11(s.q); if(!a||!b||qlt(s,Q(1,100))) return null; const v=qsub(qm(Q(116),Q(a,b)),Q(16)); return qpos(v)?v:null; },
  w:x=>{ const s=x, c=Q(CB_r17meas11(s.p),CB_r17meas11(s.q)); return W_r17meas11(qsub(qm(Q(116),c),Q(16)),[['the cube root is not taken',qsub(qm(Q(116),s),Q(16))],['the 16 is not taken off',qm(Q(116),c)],['the cube root is taken as the lightness, times 100',qm(Q(100),c)],['the square root is taken in place of the cube root',(()=>{ const a=SQ_r17meas11(s.p), b=SQ_r17meas11(s.q); return a&&b?qsub(qm(Q(116),Q(a,b)),Q(16)):null; })()]]); },
  ln:(x,p,r)=>{ const s=x; return '116 × ('+qs(s)+')^⅓ − 16 = 116 × '+qs(Q(CB_r17meas11(s.p),CB_r17meas11(s.q)))+' − 16 = '+r; }});
/* distance: ΔE = √(ΔL*² + Δa*² + Δb*²) */
nl('17·meas11.diff',{cite:'the distance technique',mk:()=>pick([{a:2,b:2},{a:3,b:6},{a:4,b:8},{a:6,b:9},{a:4,b:7},{a:2,b:6},{a:6,b:7},{a:4,b:4},{a:1,b:2}]),
  say:(p,x,nm)=>'a batch differs from the standard by '+nm+' in lightness, '+p.a+' in red-to-green and '+p.b+' in yellow-to-blue; give the colour difference',
  f:(x,p)=>{ if(!qpos(x)||x.q!==1&&x.q!==2) return null; const s=qa(qm(x,x),Q(p.a*p.a+p.b*p.b)), a=SQ_r17meas11(s.p), b=SQ_r17meas11(s.q); return a&&b?Q(a,b):null; },
  w:(x,p)=>{ const s=qa(qm(x,x),Q(p.a*p.a+p.b*p.b)); return W_r17meas11(Q(SQ_r17meas11(s.p),SQ_r17meas11(s.q)),[['the three differences are added, not squared',qa(x,Q(p.a+p.b))],['the root of the sum of squares is not taken',s],['only the largest difference is taken',qlt(x,Q(Math.max(p.a,p.b)))?Q(Math.max(p.a,p.b)):x],['the squares are added and halved',qd(s,Q(2))]]); },
  ln:(x,p,r)=>'√('+qs(x)+'² + '+p.a+'² + '+p.b+'²) = √'+qs(qa(qm(x,x),Q(p.a*p.a+p.b*p.b)))+' = '+r});
/* shine-and-haze: haze = scattered with the sheet over passed with it, less the ball's own scatter, as a percentage */
nl('17·meas11.haze',{cite:'the shine-and-haze technique',mk:()=>pick([{T1:100,T2:80,T3:Q(1,2)},{T1:100,T2:90,T3:Q(1)},{T1:100,T2:50,T3:Q(1,2)},{T1:100,T2:75,T3:Q(1)}]),
  say:(p,x,nm)=>'a haze meter reads '+p.T1+' with no sheet and the door shut, '+p.T2+' with the sheet and the door shut, '+String(p.T3.p/p.T3.q)+' with no sheet and the door open, and '+nm+' with the sheet and the door open; give the haze in percent',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(p.T2,2))) return null; const v=qsub(qd(qm(x,Q(100)),Q(p.T2)),qd(qm(p.T3,Q(100)),Q(p.T1))); return qpos(v)?v:null; },
  w:(x,p)=>W_r17meas11(qsub(qd(qm(x,Q(100)),Q(p.T2)),qd(qm(p.T3,Q(100)),Q(p.T1))),[['the ball’s own scatter is not taken off',qd(qm(x,Q(100)),Q(p.T2))],['the scattered light is put over the light with no sheet',qsub(qd(qm(x,Q(100)),Q(p.T1)),qd(qm(p.T3,Q(100)),Q(p.T1)))],['the total passed is given, not the haze',Q(p.T2*100,p.T1)],['the readings with the door open are simply subtracted',qsub(x,p.T3)]]),
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.T2+' − '+qs(p.T3)+' ÷ '+p.T1+') × 100 = '+r});
/* shine-and-haze: the angle to read shine at, from the 60 degree reading */
nl('17·meas11.angle',{cite:'the shine-and-haze technique',mk:()=>({}),
  say:(p,x,nm)=>'a finish reads a shine of '+nm+' at 60 degrees; give the angle, in degrees, the gloss meter should read it at',
  f:x=>{ const n=wh(x); if(!n||n<1||n>100||(n>=8&&n<=12)||(n>=66&&n<=74)) return null; return Q(n>70?20:n<10?85:60); },
  w:x=>{ const n=wh(x), r=n>70?20:n<10?85:60; return W_r17meas11(Q(r),[['the angles are swapped: glancing for high shine',r===20?85:20],['60 degrees is kept for every finish',r===60?null:60],['the colour instruments’ 45 degrees is used',45],['the angle is taken as the shine itself',n]]); },
  ln:(x,p,r)=>qs(x)+(wh(x)>70?' is above about 70':wh(x)<10?' is below about 10':' is between about 10 and 70')+': '+r+' degrees'});
sd('17·meas11.readings','17·meas11','readings, sums and differences',()=>pick([pick([Q(1,2),Q(3,5),Q(4,5),Q(6,5),2]),pick([20,40,30,10]),pick([3,4,5,6,7]),pick([Q(1,8),Q(27,64),Q(8,27),Q(1,27),Q(64,125)]),pick([1,2,4,6,8]),pick([4,5,92,40,85])]));
//@st
const F_r17meas11=a=>a.p/a.q;
const V_r17meas11=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* spectrophotometer: a span of wavelengths to the readings taken, bands w nm wide end to end, each read for sample, tile and trap */
T('17·meas11.bands','17·meas11','nanometres','readings','the spectrophotometer technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<50||q.v.p>1000) return null; const w=pk([5,10,20].filter(w=>q.v.p%w===0&&3*(q.v.p/w+1)<=999)); return w?{w}:null; },
  p=>'that is the span a spectrophotometer reads, in bands '+p.w+' nm wide with a band centred at each end, and each band is read three times, for the sample, the white tile and the black trap: find how many readings one sample takes',
  (p,x)=>Q(3*(x.p/p.w+1)),
  (p,x)=>V_r17meas11(Q(3*(x.p/p.w+1)),[[Q(x.p/p.w+1),'each band is read once'],[Q(3*x.p/p.w),'the band at one end is left out'],[Q(x.p/p.w),'the bands are counted once and an end left out'],[Q(3*(x.p/p.w+2)),'a band is added at both ends']]));
//@src
S('17·meas11.s_span','17·meas11','nanometres','a spectrophotometer’s range',()=>{ const n=pk([300,400,200,360,500]), w=pk(WHO); return {v:Q(n),story:w+' sets a spectrophotometer to read a span of '+n+' nanometres at '+AT()+'.'}; });
