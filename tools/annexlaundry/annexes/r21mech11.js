/* 21·mech11 How Much Power Can the Sea Give or Take? (mechanical engineering, rung 21). Techniques: basin, stream, sea-heat, bollard,
   holding. Numbers from the page: sea water 1025 and air 1.2 kilograms a cubic metre; basin energy ½ρgAh², so it goes as the range
   squared; stream power ½ρAV³ through the disc (3 m/s peak; a peak half as fast gives an eighth); sea-heat flow = heat over the
   specific heat, about 4000 joules a kilogram a kelvin, times the cooling allowed (3 K); heat in per unit of work is one over the share;
   bollard pull T³ = 2ρAP², so the pull goes as power to the two thirds and as disc area to the one third; holding push ½ρAv² with
   the tested number about 1 (wind 15 m/s, stream 1 m/s); tugs of 28 tonnes at the post. Other areas, speeds and coolings are cases.
   No link: the stream's mean factor 4/(3π) and the bare pull's cube root of 2ρAP² are never exact; the cap 1 − Tc/Th in kelvins has
   denominators near 300, past what a link may show, so the share enters only through the heat-per-work link. */
//@nl
const W_r21mech11=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* basin: a barrage's yield goes as the tide range squared */
nl('21·mech11.basin',{cite:'the basin technique',mk:()=>{ const h=pick([2,3,4,6,8]); return {h,k:pick([2,3,4,6,8,9,12].filter(k=>k!==h))}; },
  say:(p,x,nm)=>'a barrage gives '+nm+' gigajoules each time its bay empties through a tide range of '+p.h+' m; give what it gives from a range of '+p.k+' m, all else the same',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qm(Q(p.k,p.h),Q(p.k,p.h))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const k=Q(p.k,p.h); return W_r21mech11(qm(x,qm(k,k)),[['the energy is taken to grow as the range',qm(x,k)],['the energy is taken to grow as the cube of the range',qm(x,qm(k,qm(k,k)))],['the ratio of the ranges is turned over',qd(x,qm(k,k))],['the ranges are added, not scaled',qa(x,Q(p.k-p.h>0?p.k-p.h:p.h-p.k))]]); },
  ln:(x,p,r)=>'energy ∝ range²: '+qs(x)+' × ('+p.k+'/'+p.h+')² = '+r});
/* stream: a stream turbine's power goes as the cube of the peak speed */
nl('21·mech11.cube',{cite:'the stream technique',mk:()=>{ const c=pick([[Q(1,2),'half as fast'],[Q(2),'twice as fast'],[Q(3,2),'one and a half times as fast'],[Q(2,3),'two thirds as fast'],[Q(3),'three times as fast']]); return {k:c[0],ks:c[1]}; },
  say:(p,x,nm)=>'a turbine in a tidal stream gives a mean power of '+nm+' kW over a tide; give its mean power in a tide whose peak stream is '+p.ks+', the power going as the cube of the speed',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,qm(p.k,qm(p.k,p.k))); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r21mech11(qm(x,qm(p.k,qm(p.k,p.k))),[['the power is taken to grow as the speed',qm(x,p.k)],['the power is taken to grow as the square of the speed',qm(x,qm(p.k,p.k))],['the factor is turned over',qd(x,qm(p.k,qm(p.k,p.k)))],['the speed factor is tripled, not cubed',qm(x,qm(p.k,Q(3)))]]),
  ln:(x,p,r)=>'power ∝ speed³: '+qs(x)+' × ('+qs(p.k)+')³ = '+r});
/* sea-heat: each unit of work needs one over the share in heat */
nl('21·mech11.perwork',{cite:'the sea-heat technique',mk:()=>({}),
  say:(p,x,nm)=>'a plant working between warm and cold sea water turns a share '+nm+' of the heat it takes in into work; give the units of heat it must take in for each unit of work',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1))) return null; const r=qd(Q(1),x); return r.p<=100*r.q&&r.q<=12?r:null; },
  w:x=>W_r21mech11(qd(Q(1),x),[['the heat thrown away for each unit of work is given, not the heat taken in',qsub(qd(Q(1),x),Q(1))],['the share itself is given',x],['the share is halved, as if it were the cap, before turning it over',qd(Q(2),x)],['the heat is taken as the share of the work',qm(x,x)]]),
  ln:(x,p,r)=>'heat in per unit of work = 1 ÷ ('+qs(x)+') = '+r});
/* bollard: the pull at the post goes as power to the two thirds, and as the disc area to the one third */
nl('21·mech11.bollard',{cite:'the bollard technique',mk:()=>pick([{k:Q(8),ks:'8 times the power',e:2},{k:Q(27),ks:'27 times the power',e:2},{k:Q(1,8),ks:'an eighth of the power',e:2},{k:Q(8),ks:'a disc of 8 times the area',e:1},{k:Q(27),ks:'a disc of 27 times the area',e:1}]),
  say:(p,x,nm)=>'a tug tied to a post pulls '+nm+' kN; give its pull with '+p.ks+', all else the same, the pull being the cube root of 2ρAP²',
  f:(x,p)=>{ if(!qpos(x)) return null; const k=p.k, c=qe(k,Q(8))?Q(2):qe(k,Q(27))?Q(3):Q(1,2), r=qm(x,p.e===2?qm(c,c):c); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>{ const k=p.k, c=qe(k,Q(8))?Q(2):qe(k,Q(27))?Q(3):Q(1,2), r=qm(x,p.e===2?qm(c,c):c);
    return W_r21mech11(r,p.e===2?[['twice the power is taken to give twice the pull, so the pull goes as the power',qm(x,k)],['the cube root is taken, as for the disc area',qm(x,c)],['the factor is turned over',qd(x,qm(c,c))]]
      :[['the pull is taken to go as the disc area',qm(x,k)],['the two thirds power is used, as for the power',qm(x,qm(c,c))],['a larger disc is taken to pull less',qd(x,c)]]); },
  ln:(x,p,r)=>'T ∝ '+(p.e===2?'P^(2/3)':'A^(1/3)')+': '+qs(x)+' × ('+qs(p.k)+')^('+p.e+'/3) = '+r});
/* holding: the fewest tugs whose pulls at the post together reach the pull needed */
nl('21·mech11.tugs',{cite:'the holding technique',mk:()=>({t:pick([20,25,28,30,35,40])}),
  say:(p,x,nm)=>'a ship side-on at a berth needs a pull of '+nm+' tonnes to hold it, and each tug pulls '+p.t+' tonnes at the post; give the fewest tugs whose pulls together reach it',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.t&&n<=600?Q(Math.ceil(n/p.t)):null; },
  w:(x,p)=>{ const n=x.p, r=Math.ceil(n/p.t); return W_r21mech11(Q(r),[['the count is rounded down, leaving the ship short of pull',Math.floor(n/p.t)],['the pull a tug is taken away from the pull needed, not shared out',n-p.t],['one extra tug is counted on top of the fewest that hold',r+1],['the pull is shared between two tugs only',Math.ceil(n/2)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.t+' rounded up = '+r});
sd('21·mech11.counts','21·mech11','pulls, powers and shares',()=>pick([pick([Q(1,15),Q(1,30),Q(1,20),Q(1,10),Q(1,12)]),pick([106,140,90,60,75]),pick([12,24,40,48,100])]));
//@st
const PR_r21mech11=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech11={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech11=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech11){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech11[b]) continue; const [lo,hi]=BS_r21mech11[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech11=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech11(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech11=a=>a.p/a.q;
/* stream: square metres of turbine disc to watts through it at the peak, ½ρAV³ with sea water 1025 */
T('21·mech11.disc','21·mech11','square metres','watts','the stream technique',
  q=>{ const V=pk([2,3,4].filter(V=>OK_r21mech11(qm(q.v,Q(1025*V*V*V,2)),'watts'))); return V?{V}:null; },
  p=>'that is the area of a turbine’s disc in a tidal stream at its peak of '+p.V+' m/s; the power the stream brings through the disc is half the sea water’s density, 1025 kilograms a cubic metre, times the area times the speed cubed: find that power in watts',
  (p,x)=>qm(x,Q(1025*p.V*p.V*p.V,2)),
  (p,x)=>V_r21mech11(qm(x,Q(1025*p.V*p.V*p.V,2)),'watts',[[qm(x,Q(1025*p.V*p.V*p.V)),'the half is left out'],[qm(x,Q(1025*p.V*p.V,2)),'the speed is squared, not cubed'],[qm(x,Q(1025*p.V*p.V*p.V*16,54)),'the slowing limit of 16/27 is taken off, though the power through the disc is asked'],[qm(x,Q(1025*p.V,2)),'the speed is not cubed']]));
/* sea-heat: watts of heat taken from the warm water to kilograms a second of warm water, P/(4000·ΔT) */
T('21·mech11.flow','21·mech11','watts','kilograms a second','the sea-heat technique',
  q=>{ const t=pk([1,2,3,4,5].filter(t=>OK_r21mech11(qd(q.v,Q(4000*t)),'kilograms a second'))); return t?{t}:null; },
  p=>'that is the heat drawn each second from warm surface water in the exchanger of a plant working between warm and cold sea water; the water gives up its flow times its specific heat, about 4000 joules a kilogram a kelvin, times the cooling allowed, '+p.t+' K: find the flow of warm water in kilograms a second',
  (p,x)=>qd(x,Q(4000*p.t)),
  (p,x)=>V_r21mech11(qd(x,Q(4000*p.t)),'kilograms a second',[[qd(x,Q(4000)),'the cooling allowed is left out'],[qd(qm(x,Q(p.t)),Q(4000)),'the heat is multiplied by the cooling, not divided'],[qd(x,Q(8000*p.t)),'the warm water’s cooling and the cold water’s warming are added as one'],[qd(x,Q(4*p.t)),'the specific heat is taken a gram, 4 joules, against flows in kilograms']]));
/* holding: square metres of side facing the flow to newtons of push, ½ρAv² with the tested number 1 */
T('21·mech11.hold','21·mech11','square metres','newtons','the holding technique',
  q=>{ const c=pk([['wind',Q(6,5),10],['wind',Q(6,5),15],['wind',Q(6,5),20],['wind',Q(6,5),25],['stream',Q(1025),Q(1,2)],['stream',Q(1025),Q(1)],['stream',Q(1025),Q(2)]].filter(([s,r,v])=>OK_r21mech11(qm(q.v,qm(qd(r,Q(2)),qm(Q(v),Q(v)))),'newtons'))); return c?{s:c[0],r:c[1],v:Q(c[2])}:null; },
  p=>'that is the side area of a moored ship facing a '+p.s+' of '+qs(p.v)+' m/s; the push is half the '+(p.s==='wind'?'air’s density, 1.2':'sea water’s density, 1025')+' kilograms a cubic metre, times the area, times the speed squared, the tested number taken as 1: find the push in newtons',
  (p,x)=>qm(x,qm(qd(p.r,Q(2)),qm(p.v,p.v))),
  (p,x)=>{ const o=p.s==='wind'?Q(1025):Q(6,5); return V_r21mech11(qm(x,qm(qd(p.r,Q(2)),qm(p.v,p.v))),'newtons',[[qm(x,qm(p.r,qm(p.v,p.v))),'the half is left out'],[qm(x,qm(qd(p.r,Q(2)),p.v)),'the speed is not squared'],[qm(x,qm(qd(o,Q(2)),qm(p.v,p.v))),'the other fluid’s density is used'],[qm(x,qm(qd(p.r,Q(2)),qm(p.v,qm(p.v,p.v)))),'the speed is cubed, as for a stream’s power']]); });
//@src
S('21·mech11.s_hull','21·mech11','square metres','a ship’s side',()=>{ const n=pk([500,1000,1500,2000,2500,3000]), w=pk(WHO); return {v:Q(n),story:w+' reads from a ship’s plans at '+AT()+' that the side of its hull facing the flow is '+n.toLocaleString('en-US')+' square metres.'}; });
S('21·mech11.s_disc','21·mech11','square metres','a turbine’s disc',()=>{ const n=pk([50,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' looks up a tidal turbine at '+AT()+': its rotor sweeps a disc of '+n+' square metres.'}; });
