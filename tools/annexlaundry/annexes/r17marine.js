/* 17·marine How Does a Model in a Tank Predict a Ship? (boats and ships, rung 17). Techniques: tank-run, Froude-scale, shape-share,
   self-propulsion, like-ship, trial-law. Numbers only from the page: up to speed at 0.25 m/s², stop at 0.5 m/s², 50 s of steady
   running (177 m at 3 m/s); scale 36, speeds and times by √λ = 6, forces by λ³, powers by λ to the 3.5, forces and powers also times
   1.025; 1 + k = 0.00407 ÷ 0.00370 = 1.10, waves 0.00500 − 1.10 × 0.00313, ship 1.10 × line + waves + 0.0002; thrust share 0.18,
   wake share 0.25 (1250 kN, 9 m/s); power as weight to the two thirds times speed cubed; trial law n = ln(power ratio) ÷ ln(speed
   ratio). Other scales, shares, rates and ratios are cases. Logs only where exact: Froude and trial powers from ratios that are whole
   powers of one base. No link: the power at the propeller, tow power over (1 − t)/(1 − w), the open-water and behind-hull efficiencies,
   since a power-to-power station is shut and the page's shares (0.62, 1.01) are not exact; power scaled by λ to the 3.5 likewise
   (the Froude power of λ is linked as a number instead). */
//@nl
const W3_r17marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r17marine=x=>{ const n=wh(x); if(!(n>1)) return null; for(const b of [2,3,5,10]){ let m=n, i=0; while(m%b===0){ m/=b; i++; } if(m===1) return {b,i}; } return null; };
/* Froude-scale: a quantity's power of the scale is ln(ship over model) over ln λ */
const FR_r17marine=(x,p)=>{ const L=LG_r17marine(x); if(!L) return null; const lam=Math.pow(L.b,p.j); const e=Q(L.i,p.j); if(lam>1000||![[1,2],[1,1],[3,1],[7,2]].some(([a,b])=>qe(e,Q(a,b)))) return null; return {b:L.b,i:L.i,lam,e}; };
nl('17·marine.power',{cite:'the Froude-scale technique',mk:()=>({j:pick([1,2,2])}),
  say:(p,x,nm)=>{ const g=FR_r17marine(x,p); return 'a model is one '+(g?g.lam:'λ')+'th of its ship, and at equal Froude number a quantity on the ship is '+nm+' times the model’s, before any density is allowed for; it scales as the scale to a power, so give that power, the log of the ratio over the log of the scale'; },
  f:(x,p)=>{ const g=FR_r17marine(x,p); return g?g.e:null; },
  w:(x,p)=>{ const g=FR_r17marine(x,p); if(!g) return []; return W3_r17marine(g.e,[['the two ratios are divided, not their logs',qd(x,Q(g.lam))],['the logs are turned over',Q(p.j,g.i)],['the log of the scale is taken as 1',Q(g.i)],['the power is read as the ratio itself',x]]); },
  ln:(x,p,r)=>{ const g=FR_r17marine(x,p); return 'ln '+qs(x)+' ÷ ln '+g.lam+' = '+g.i+' ln '+g.b+' ÷ '+p.j+' ln '+g.b+' = '+r; }});
/* shape-share: 1 + k is the slow-run coefficient over the plank line's */
const SH_r17marine=(x,p)=>{ const n=wh(x); if(!(n>0)) return null; for(const L of p.Ls){ const r=Q(n,L); if(n>L&&2*n<=3*L&&r.q<=12) return L; } return null; };
nl('17·marine.shape',{cite:'the shape-share technique',mk:()=>{ const a=[20,24,25,30,32,36,40,45,48,50,60]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return {Ls:a}; },
  say:(p,x,nm)=>'at a very slow speed a model’s measured push coefficient is '+nm+' ten-thousandths and the flat-plank line gives '+(SH_r17marine(x,p)||p.Ls[0])+'; the waves are tiny there, so the hull’s rub is the whole of it: give 1 + k, the measured coefficient over the plank line',
  f:(x,p)=>{ const L=SH_r17marine(x,p); return L?Q(wh(x),L):null; },
  w:(x,p)=>{ const L=SH_r17marine(x,p); if(!L) return []; const n=wh(x); return W3_r17marine(Q(n,L),[['the line is taken away, not divided',n-L],['the ratio is turned over',Q(L,n)],['the shape share k is given, not 1 + k',Q(n-L,L)],['1 is added to the ratio, as if the ratio were k',Q(n+L,L)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+SH_r17marine(x,p)+' = '+r});
/* shape-share: the wave coefficient is what is left after taking 1 + k times the line */
nl('17·marine.waves',{cite:'the shape-share technique',mk:()=>({s:pick([Q(11,10),Q(6,5),Q(21,20)]),L:pick([20,24,28,30,32,40])}),
  say:(p,x,nm)=>'a model’s measured push coefficient at speed is '+nm+' ten-thousandths; its shape share gives 1 + k = '+qs(p.s)+', and the plank line at that speed is '+p.L+': give the wave coefficient left after taking off 1 + k times the line',
  f:(x,p)=>{ const r=qsub(x,qm(p.s,Q(p.L))); return qpos(x)&&qpos(r)?r:null; },
  w:(x,p)=>W3_r17marine(qsub(x,qm(p.s,Q(p.L))),[['only the plank line is taken off, so the shape’s extra rub is counted as waves',qsub(x,Q(p.L))],['the hull’s rub is given, not the waves',qm(p.s,Q(p.L))],['the shape share k alone times the line is taken off',qsub(x,qm(qsub(p.s,Q(1)),Q(p.L)))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.s)+' × '+p.L+' = '+r});
/* like-ship: power goes as the weight to the two thirds times the speed cubed */
const LS_r17marine=[{w:Q(8),v:Q(1),f:Q(4),w23:'4'},{w:Q(27),v:Q(1),f:Q(9),w23:'9'},{w:Q(27,8),v:Q(1),f:Q(9,4),w23:'9/4'},{w:Q(1,8),v:Q(1),f:Q(1,4),w23:'1/4'},{w:Q(1),v:Q(2),f:Q(8),w23:'1'},{w:Q(1),v:Q(1,2),f:Q(1,8),w23:'1'},{w:Q(8),v:Q(1,2),f:Q(1,2),w23:'4'},{w:Q(64,27),v:Q(1),f:Q(16,9),w23:'16/9'}];
nl('17·marine.like',{cite:'the like-ship technique',mk:()=>pick(LS_r17marine),
  say:(p,x,nm)=>'a known ship takes '+nm+' thousand kilowatts; a new ship of the same shape '+(qe(p.w,Q(1))?'weighs the same':'weighs '+qs(p.w)+' times as much')+' and runs at '+(qe(p.v,Q(1))?'the same speed':qlt(p.v,Q(1))?qs(p.v)+' of the speed':qs(p.v)+' times the speed')+'; power goes as the weight to the two thirds times the speed cubed: give the new ship’s power, in thousands of kilowatts',
  f:(x,p)=>qpos(x)?qm(x,p.f):null,
  w:(x,p)=>{ const v3=qm(p.v,qm(p.v,p.v)), v2=qm(p.v,p.v), w23=qd(p.f,v3); return W3_r17marine(qm(x,p.f),[['the area is taken to grow as the weight',qm(x,qm(p.w,v3))],['the speed is squared, not cubed',qm(x,qm(w23,v2))],['power is taken to go as the speed',qm(x,qm(w23,p.v))],['the weight is left out',qm(x,v3)]]); },
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.w)+')^(2/3) × ('+qs(p.v)+')³ = '+qs(x)+' × '+p.w23+' × '+qs(qm(p.v,qm(p.v,p.v)))+' = '+r});
/* trial-law: from trials at two speeds, n = ln(power ratio) ÷ ln(speed ratio) */
const TL_r17marine=(x,p)=>{ const L=LG_r17marine(x); if(!L) return null; for(let j=1;j<=4;j++){ const s=Math.pow(L.b,j), e=Q(L.i,j), f=e.p/e.q; if(f>=2.5&&f<=4.5&&s<=100) return {b:L.b,i:L.i,j,s,e}; } return null; };
nl('17·marine.law',{cite:'the trial-law technique',mk:()=>({}),
  say:(p,x,nm)=>{ const g=TL_r17marine(x,p); return 'trials of one ship at two speeds, the faster '+(g?g.s:'some')+' times the slower, find its power '+nm+' times as large; if power goes as the speed to a power n, give n, the log of the power ratio over the log of the speed ratio'; },
  f:(x,p)=>{ const g=TL_r17marine(x,p); return g?g.e:null; },
  w:(x,p)=>{ const g=TL_r17marine(x,p); if(!g) return []; return W3_r17marine(g.e,[['the ratios are divided, not their logs',qd(x,Q(g.s))],['the cube law is taken for granted',3],['the logs are turned over',Q(g.j,g.i)],['the log of the speed ratio is taken as 1',g.i],['the power ratio itself is read as the power',x]]); },
  ln:(x,p,r)=>{ const g=TL_r17marine(x,p); return 'n = ln '+qs(x)+' ÷ ln '+g.s+' = '+g.i+' ln '+g.b+' ÷ '+g.j+' ln '+g.b+' = '+r; }});
sd('17·marine.ratios','17·marine','ratios and coefficients',()=>pick([pick([2,4,8,16,32,64,128,256,10,100,1000,27,81,125,243]),pick([44,48,33,36,40,50,42,30])]));
//@st
const B_r17marine=BigInt, PR_r17marine=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17marine={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17marine=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17marine){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17marine[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17marine[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17marine(Math.round(v.p)), d=B_r17marine(v.q); if(k>=0) n*=B_r17marine(10)**B_r17marine(k); else d*=B_r17marine(10)**B_r17marine(-k); if(n%d!==B_r17marine(0)) continue; const t=n/d; if(t>=B_r17marine(10)&&t<B_r17marine(10000)) return true; } return false; };
const V_r17marine=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17marine(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17marine=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>{ try{ return OK_r17marine(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
/* tank-run: the carriage's steady speed to the run's whole length, v²/(2a) + vT + v²/(2b) */
const F_r17marine_run=(p,x)=>{ const v2=qm(x,x); return qa(qa(qd(v2,qm(Q(2),p.a)),qm(x,Q(p.T))),qd(v2,qm(Q(2),p.b))); },
  W_r17marine_run=(p,x)=>{ const v2=qm(x,x); return V_r17marine(F_r17marine_run(p,x),[[qa(qd(v2,qm(Q(2),p.a)),qm(x,Q(p.T))),'the stopping stretch is forgotten'],[qa(qa(qd(v2,p.a),qm(x,Q(p.T))),qd(v2,p.b)),'the 2 under the speed squared is left out'],[qm(x,Q(p.T)),'only the steady stretch is counted'],[qa(qa(qd(x,qm(Q(2),p.a)),qm(x,Q(p.T))),qd(x,qm(Q(2),p.b))),'the speed is not squared']],'metres'); };
T('17·marine.run','17·marine','metres a second','metres','the tank-run technique',
  (q,c)=>q.v&&qf(q.v)<=6?PK_r17marine([{a:Q(1,4),b:Q(1,2),T:50},{a:Q(1,2),b:Q(1),T:40},{a:Q(1,4),b:Q(1,2),T:30},{a:Q(1,5),b:Q(2,5),T:50}],F_r17marine_run,W_r17marine_run,'metres',q):null,
  p=>'that is a towing carriage’s steady speed down a tank; it comes up to speed at '+qs(p.a)+' m/s², is read over '+p.T+' s of steady running and stops at '+qs(p.b)+' m/s², each start and stop taking the speed squared over twice the rate: find the run’s whole length, in metres',
  F_r17marine_run,W_r17marine_run);
/* Froude-scale: a model's speed to the ship's, times √λ */
const F_r17marine_speed=(p,x)=>qm(x,Q(p.r)),
  W_r17marine_speed=(p,x)=>V_r17marine(F_r17marine_speed(p,x),[[qm(x,Q(p.r*p.r)),'the speed is scaled like a length'],[qd(x,Q(p.r)),'the scale is turned over'],[x,'the speed is matched, not the Froude number'],[qm(x,Q(p.r*p.r*p.r)),'the speed is scaled by the scale to the 3/2']],'metres');
T('17·marine.speed','17·marine','metres a second','metres a second','the Froude-scale technique',
  q=>PK_r17marine([4,5,6,7,8,10].map(r=>({r})),F_r17marine_speed,W_r17marine_speed,'metres',q),
  p=>'that is a model’s speed in a towing tank, the model one '+(p.r*p.r)+'th of its ship; at equal Froude number every speed scales by the square root of the scale: find the ship’s speed, in metres a second',
  F_r17marine_speed,W_r17marine_speed);
/* Froude-scale: a time on the model to the ship's, times √λ */
const F_r17marine_time=(p,x)=>qm(x,Q(p.r)),
  W_r17marine_time=(p,x)=>V_r17marine(F_r17marine_time(p,x),[[qm(x,Q(p.r*p.r)),'the time is scaled like a length'],[qd(x,Q(p.r)),'the model’s time is taken as the longer'],[x,'the model’s waves are taken to keep the ship’s period']],'seconds');
T('17·marine.time','17·marine','seconds','seconds','the Froude-scale technique',
  q=>PK_r17marine([4,5,6,7,8,10].map(r=>({r})),F_r17marine_time,W_r17marine_time,'seconds',q),
  p=>'that is a time measured on a model in a tank, such as the gap between the waves it meets, the model one '+(p.r*p.r)+'th of its ship; a time is a length over a speed, so at equal Froude number it scales by the square root of the scale: find the ship’s time, in seconds',
  F_r17marine_time,W_r17marine_time);
/* Froude-scale: a model's wave push to the ship's, times λ³ and the sea's density over fresh water's */
const F_r17marine_force=(p,x)=>qm(x,qm(Q(p.l*p.l*p.l),Q(41,40))),
  W_r17marine_force=(p,x)=>V_r17marine(F_r17marine_force(p,x),[[qm(x,Q(p.l*p.l*p.l)),'the sea’s density over fresh water’s is left out'],[qm(x,qm(Q(p.l*p.l),Q(41,40))),'the force is scaled as an area'],[qm(x,qm(Q(p.l*p.l*p.l),Q(40,41))),'the densities are turned over'],[qm(x,qm(Q(p.l),Q(41,40))),'the force is scaled like a length']],'newtons');
T('17·marine.force','17·marine','newtons','newtons','the Froude-scale technique',
  q=>PK_r17marine([4,10,20,40,100].map(l=>({l})),F_r17marine_force,W_r17marine_force,'newtons',q),
  p=>'that is the wave push measured on a model in a fresh-water tank, the model one '+p.l+'th of its ship; at equal Froude number a wave-made force scales by the cube of the scale, and also by the sea’s density over fresh water’s, 1.025: find the ship’s wave push, in newtons',
  F_r17marine_force,W_r17marine_force);
/* self-propulsion: the tow push to the thrust the propeller must give, over 1 − t */
const sub_r17marine=(a,b)=>qa(a,qn(b));
const F_r17marine_thrust=(p,x)=>qd(x,sub_r17marine(Q(1),p.t)),
  W_r17marine_thrust=(p,x)=>V_r17marine(F_r17marine_thrust(p,x),[[qm(x,sub_r17marine(Q(1),p.t)),'the share is taken off the tow push'],[qm(x,qa(Q(1),p.t)),'the share is added to the tow push, not divided out'],[x,'the propeller is taken to push just the tow push'],[qd(x,p.t),'the push is divided by the share itself']],'kilonewtons');
T('17·marine.thrust','17·marine','kilonewtons','kilonewtons','the self-propulsion technique',
  q=>PK_r17marine([Q(1,5),Q(1,10),Q(1,4),Q(1,6),Q(1,3)].map(t=>({t})),F_r17marine_thrust,W_r17marine_thrust,'kilonewtons',q),
  p=>'that is the push needed to tow a hull at its service speed; its propeller sucks on the stern and loses a thrust share of '+qs(p.t)+' of its thrust to that suction: find the thrust the propeller must give, in kilonewtons',
  F_r17marine_thrust,W_r17marine_thrust);
/* self-propulsion: the ship's speed to the water's speed into the propeller, times 1 − w */
const F_r17marine_wake=(p,x)=>qm(x,sub_r17marine(Q(1),p.w)),
  W_r17marine_wake=(p,x)=>V_r17marine(F_r17marine_wake(p,x),[[qm(x,p.w),'the share lost is given, not the speed left'],[qd(x,sub_r17marine(Q(1),p.w)),'the share is divided out, as for the thrust'],[qm(x,qa(Q(1),p.w)),'the hull is taken to speed the water up'],[x,'the propeller is taken to meet water at the ship’s speed']],'metres');
T('17·marine.wake','17·marine','metres a second','metres a second','the self-propulsion technique',
  q=>PK_r17marine([Q(1,4),Q(1,5),Q(3,10),Q(1,10),Q(1,3)].map(w=>({w})),F_r17marine_wake,W_r17marine_wake,'metres',q),
  p=>'that is a ship’s speed; the hull drags water along with it, and the wake share, the share of the ship’s speed lost by the water reaching the propeller, is '+qs(p.w)+': find the speed of the water into the propeller, in metres a second',
  F_r17marine_wake,W_r17marine_wake);
//@src
S('17·marine.s_carriage','17·marine','metres a second','a towing carriage’s speed',()=>{ const n=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']]), w=pk(WHO); return {v:n[0],story:w+' sets a towing carriage running down a tank at '+AT()+': '+n[1]+' metres a second.'}; });
S('17·marine.s_push','17·marine','newtons','a model’s wave push',()=>{ const n=pk([10,12,16,20,24,40]), w=pk(WHO); return {v:Q(n),story:w+' reads the wave part of a model’s push off a tank’s gauge at '+AT()+': '+n+' newtons.'}; });
S('17·marine.s_tow','17·marine','kilonewtons','a hull’s tow push',()=>{ const n=pk([600,800,1000,1200,1250,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' works up a tank forecast at '+AT()+': the hull needs a tow push of '+n.toLocaleString('en-US')+' kilonewtons at its service speed.'}; });
