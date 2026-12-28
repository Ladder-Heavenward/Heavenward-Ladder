/* 16·meas9 How Do You Measure Gravity? (measuring instruments, rung 16). Techniques: pendulum, spring-meter, dropping-meter, loop,
   survey. Numbers only from the page: the share of change in g is minus twice the share of change in the beat; g = 2h/t² from rest,
   a fall of about twenty centimetres in about a fifth of a second; a base reading 0.06 milligals more after 3 hours, a steady creep
   of 0.02 an hour taken off up to each reading's time; g falls with height by twice g over the Earth's radius, 0.308 milligals a
   metre (+15.4 for 50 m); a buried body's dip falls to half at about 0.77 times its depth each side. Other beats, falls, loops,
   heights and depths are made-up cases.
   The height correction is a number link, not a station: milligals would be a new unit with no way out but its own walk back.
   No link: the spring-meter technique (its table row 2141.95 + 1.0213 a unit and its factor 152.75 ÷ 152.30 give no simple
   fraction); the survey's rock sheet (0.0419 milligals a metre for each gram a cubic centimetre gives thousandths no card can hold)
   and its buried mass (G and π). */
//@nl
const W_r16meas9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* pendulum: g goes as one over the beat squared, so a share of change in the beat makes minus twice that share in g */
nl('16·meas9.beat',{cite:'the pendulum technique',mk:()=>({}),
  say:(p,x,nm)=>'a carried pendulum of fixed length beats '+nm+' millionths slower at a field station than at its base; give by how many millionths g there is less than at the base',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:x=>W_r16meas9(qm(x,Q(2)),[['the share of change in g is taken as the beat’s',x],['the beat’s share is halved, as through a square root',qd(x,Q(2))],['the beat’s share is squared',qm(x,x)],['the beat’s share is counted four times, squared twice over',qm(x,Q(4))]]),
  ln:(x,p,r)=>'Δg/g = −2 × ΔT/T = −2 × '+qs(x)+' millionths, so '+r+' millionths less'});
/* loop: the base's gain over the loop is a steady creep; a reading at hour h has the creep up to its time taken off */
nl('16·meas9.creep',{cite:'the loop technique',mk:()=>pick([{H:3,h:1},{H:3,h:2},{H:4,h:1},{H:4,h:3},{H:6,h:2},{H:6,h:5},{H:4,h:2}]),
  say:(p,x,nm)=>'a spring meter reads its base '+nm+' hundredths of a milligal higher at the end of a '+p.H+'-hour loop than at its start; taking the creep as steady, give the creep to take off a station read '+p.h+' hour'+(p.h===1?'':'s')+' after the start, in hundredths of a milligal',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>300) return null; const r=Q(n*p.h,p.H); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x); return W_r16meas9(Q(n*p.h,p.H),[['the whole creep of the loop is taken off',n],['one hour’s creep is taken off whatever the time',Q(n,p.H)],['the creep is counted back from the end of the loop',Q(n*(p.H-p.h),p.H)],['the whole creep is taken off for each hour',n*p.h]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.h+' ÷ '+p.H+' = '+r});
/* dropping-meter: a mirror falling from rest, g = 2h/t², h in centimetres turned to metres */
nl('16·meas9.drop',{cite:'the dropping-meter technique',mk:()=>({t:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'a corner mirror falls from rest '+nm+' centimetres in '+qs(p.t)+' of a second inside a pumped tube; give its acceleration, 2h over t², in metres a second squared',
  f:(x,p)=>{ if(!qpos(x)||!qlt(x,Q(201))) return null; const r=qd(qm(Q(2),qd(x,Q(100))),qm(p.t,p.t)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const h=qd(x,Q(100)); return W_r16meas9(qd(qm(Q(2),h),qm(p.t,p.t)),[['the 2 is left out',qd(h,qm(p.t,p.t))],['the time is not squared',qd(qm(Q(2),h),p.t)],['the centimetres are not turned into metres',qd(qm(Q(2),x),qm(p.t,p.t))],['the time squared is multiplied, not divided',qm(qm(Q(2),h),qm(p.t,p.t))]]); },
  ln:(x,p,r)=>'g = 2 × '+qs(qd(x,Q(100)))+' ÷ ('+qs(p.t)+')² = '+r});
/* survey: g falls with height by twice g over the Earth's radius, 0.308 milligals a metre, added back for a station's height */
nl('16·meas9.air',{cite:'the survey technique',mk:()=>({}),
  say:(p,x,nm)=>'a gravity station stands '+nm+' metres above sea level, and g falls with height by twice g over the Earth’s radius, 0.308 milligals for each metre; give the correction added back for its height alone, in milligals',
  f:x=>{ if(!qpos(x)||!qlt(x,Q(1001))) return null; const r=qm(x,Q(77,250)); return r.q<=12&&r.p<=999?r:null; },
  w:x=>W_r16meas9(qm(x,Q(77,250)),[['the pull of the rock beneath, 0.112 a metre, is taken off as well',qm(x,Q(49,250))],['the rock sheet’s 0.112 a metre is used instead',qm(x,Q(14,125))],['g over the radius is used, not twice it',qm(x,Q(77,500))],['the point of 0.308 slips a place',qm(x,Q(77,25))]]),
  ln:(x,p,r)=>qs(x)+' × 0.308 = '+r});
sd('16·meas9.reads','16·meas9','beats, creeps and falls',()=>pick([pick([12,6,5,20,25]),pick([6,9,12,8,4]),pick([20,10,5,30,15]),pick([50,25,100,75,150])]));
//@st
const OK_r16meas9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const B={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],watts:[-9,9],'watt-hours':[0,9],hertz:[0,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r16meas9=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r16meas9(v,u)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r16meas9=a=>a.p/a.q;
/* survey: the depth of a small buried body to the sideways distance where its dip falls to half, about 0.77 times the depth */
T('16·meas9.half','16·meas9','metres','metres','the survey technique',
  q=>{ if(F_r16meas9(q.v)>1000||F_r16meas9(q.v)<1) return null; const v=qm(q.v,Q(77,100)); return OK_r16meas9(v,'metres')?{}:null; },
  ()=>'that is the depth of a small buried hollow below a line of gravity stations, and its dip falls to half at a sideways distance of about 0.77 times its depth: find that distance each side, in metres',
  (p,x)=>qm(x,Q(77,100)),
  (p,x)=>V_r16meas9(qm(x,Q(77,100)),'metres',[[qm(x,Q(77,50)),'the whole width across both sides is given'],[x,'the half-dip distance is taken as the depth itself'],[qd(x,Q(77,100)),'the depth is divided by 0.77'],[qm(x,Q(77,10)),'the point of 0.77 slips a place']]));
//@src
S('16·meas9.s_depth','16·meas9','metres','a hollow under a road',()=>{ const n=pk([10,20,30,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' drills down to a hollow in the limestone under a planned road at '+AT()+': its middle is '+n+' metres deep.'}; });
