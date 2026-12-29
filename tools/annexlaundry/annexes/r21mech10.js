/* 21·mech10 How Do Pilots Trade Speed for Height? (mechanical engineering, rung 21). Techniques: energy-height, spare-climb, trade,
   loop, pivot-height. Numbers from the page: energy height h + v²/(2g) (500 m at 50 m/s); spare climb v(T − D)/W (40 m/s, 1.5 kN over
   10 kN: 6 m/s); zoom (60² − 30²)/(2g); loop loads 1 + v²/(gr) at the bottom and v²/(gr) − 1 at the top; pivot height v²/g. The page
   takes g as 9.81, which never comes out exact, so every link says it takes g as 10 m/s², a stated round case; other speeds, heights,
   radii and weights are cases.
   No link: the loop's least bottom load of 6 is a fixed number, not a step; the speed at the top of a loop and the share of the spare
   climb spent on speeding up need roots or g = 9.81 and are never exact. */
//@nl
const W_r21mech10=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* loop: the load at the bottom, 1 + v²/(gr), or at the top, v²/(gr) − 1, of a round loop */
nl('21·mech10.loop',{cite:'the loop technique',mk:()=>({r:pick([40,50,60,80,90,100,120]),top:pick([0,1])}),
  say:(p,x,nm)=>'an aircraft flies a round loop of radius '+p.r+' m and is going '+nm+' m/s at its '+(p.top?'top':'bottom')+'; taking g as 10 m/s², give the load there, the wings’ lift over the aircraft’s weight',
  f:(x,p)=>{ if(!qpos(x)||x.p>200*x.q) return null; const a=qd(qm(x,x),Q(10*p.r)), r=p.top?qsub(a,Q(1)):qa(a,Q(1)); return qpos(r)&&r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const a=qd(qm(x,x),Q(10*p.r)), r=p.top?qsub(a,Q(1)):qa(a,Q(1)), h=qd(qm(x,x),Q(20*p.r));
    return W_r21mech10(r,p.top?[['one is added at the top, as at the bottom, though there the weight pulls toward the centre too',qa(a,Q(1))],['the weight is left out',a],['twice g is used, as for the energy height',qpos(qsub(h,Q(1)))?qsub(h,Q(1)):null],['the speed is not squared',qpos(qsub(qd(x,Q(10*p.r)),Q(1)))?qsub(qd(x,Q(10*p.r)),Q(1)):null]]
      :[['one is taken away at the bottom, as at the top, though there the lift must also hold up the weight',qpos(qsub(a,Q(1)))?qsub(a,Q(1)):null],['the weight is left out',a],['twice g is used, as for the energy height',qa(h,Q(1))],['the speed is not squared',qa(qd(x,Q(10*p.r)),Q(1))]]); },
  ln:(x,p,r)=>(p.top?'top: v²/(gr) − 1 = '+qs(x)+'² ÷ (10 × '+p.r+') − 1 = ':'bottom: 1 + v²/(gr) = 1 + '+qs(x)+'² ÷ (10 × '+p.r+') = ')+r});
sd('21·mech10.speeds','21·mech10','loop speeds in metres a second',()=>pick([30,40,50,60,70,80,100]));
//@st
const PR_r21mech10=[['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]], BS_r21mech10={grams:[-6,3],metres:[-9,3],newtons:[-6,9],joules:[-9,9],litres:[-3,0],volts:[-9,9],amps:[-9,9],ohms:[-3,9],seconds:[-9,0],pascals:[-3,9],watts:[-3,9],hertz:[0,9]};
const OK_r21mech10=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!Number.isInteger(v.q)) return false; const w0=String(u||'').split(' ')[0], T=BigInt(10);
  for(const [w,e] of PR_r21mech10){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!BS_r21mech10[b]) continue; const [lo,hi]=BS_r21mech10[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21mech10=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21mech10(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r21mech10=a=>a.p/a.q, sub_r21mech10=(a,b)=>qa(a,qn(b));
/* energy-height: metres a second of speed at a height h to metres of energy height, h + v²/(2g), g taken as 10 */
T('21·mech10.ehgt','21·mech10','metres a second','metres','the energy-height technique',
  (q,c)=>{ const v=F_r21mech10(q.v); if(v<5||v>300) return null; const h=pk([100,200,300,500,800,1000,1500].filter(h=>OK_r21mech10(qa(Q(h),qd(qm(q.v,q.v),Q(20))),'metres'))); return h?{h}:null; },
  p=>'that is the speed of an aircraft flying '+p.h+' m up; its energy height is its height plus its speed squared over twice g, taking g as 10 metres a second each second: find the energy height in metres',
  (p,x)=>qa(Q(p.h),qd(qm(x,x),Q(20))),
  (p,x)=>V_r21mech10(qa(Q(p.h),qd(qm(x,x),Q(20))),'metres',[[qa(Q(p.h),qd(qm(x,x),Q(10))),'the speed’s height is taken as its square over g, not over twice g'],[qa(Q(p.h),qd(x,Q(20))),'the speed is not squared'],[qd(qm(x,x),Q(20)),'the height is left out, so only the speed’s share is given'],[qa(Q(p.h),qd(qm(x,x),Q(2))),'g is left out']]));
/* spare-climb: kilonewtons of push beyond the drag to metres a second of spare climb, v(T − D)/W */
T('21·mech10.spare','21·mech10','kilonewtons','metres a second','the spare-climb technique',
  q=>{ const c=pk([[40,10],[50,10],[30,10],[60,20],[40,20],[50,25],[60,15],[80,40]].filter(([v,W])=>{ const r=qm(q.v,Q(v,W)); return F_r21mech10(r)>=1/2&&F_r21mech10(r)<=40&&OK_r21mech10(r,'metres a second'); })); return c?{v:c[0],W:c[1]}:null; },
  p=>'that is how far an aircraft’s engine push beats its drag at '+p.v+' m/s, and the aircraft weighs '+p.W+' kN; its energy height rises at the speed times the push less the drag, over the weight: find that spare climb in metres a second',
  (p,x)=>qm(x,Q(p.v,p.W)),
  (p,x)=>V_r21mech10(qm(x,Q(p.v,p.W)),'metres a second',[[qd(x,Q(p.W)),'the speed is left out, so only the push over the weight is taken'],[qm(x,Q(p.v)),'the weight is left out'],[qm(x,Q(p.W,p.v)),'the weight and the speed are swapped'],[qd(x,Q(p.v*p.W)),'the speed is put under the line with the weight']]));
/* trade: metres a second flying level to metres gained in a zoom down to the least flying speed m, (v² − m²)/(2g) */
T('21·mech10.zoom','21·mech10','metres a second','metres','the trade technique',
  (q,c)=>{ const v=F_r21mech10(q.v); if(v>300) return null; const m=pk([20,25,30,35,40].filter(m=>m<v-4&&OK_r21mech10(qd(sub_r21mech10(qm(q.v,q.v),Q(m*m)),Q(20)),'metres'))); return m?{m}:null; },
  p=>'that is the speed of an aircraft flying level that pulls up into a steep climb, its engine just paying for the drag, and it must keep at least '+p.m+' m/s to keep flying; the height it gains is the fall in its speed squared over twice g, taking g as 10 metres a second each second: find the height gained in metres',
  (p,x)=>qd(sub_r21mech10(qm(x,x),Q(p.m*p.m)),Q(20)),
  (p,x)=>{ const d=sub_r21mech10(x,Q(p.m)); return V_r21mech10(qd(sub_r21mech10(qm(x,x),Q(p.m*p.m)),Q(20)),'metres',[[qd(qm(x,x),Q(20)),'the aircraft is taken to climb until it stops, though it must keep flying speed'],[qd(qm(d,d),Q(20)),'the speeds are taken apart before squaring'],[qd(sub_r21mech10(qm(x,x),Q(p.m*p.m)),Q(10)),'the 2 under the line is left out'],[qd(d,Q(20)),'the speeds are not squared']]); });
/* pivot-height: metres a second over the ground to metres of pivot height, v²/g, g taken as 10 */
T('21·mech10.pivot','21·mech10','metres a second','metres','the pivot-height technique',
  (q,c)=>{ const v=F_r21mech10(q.v); return v>=10&&v<=150&&OK_r21mech10(qd(qm(q.v,q.v),Q(10)),'metres')?{}:null; },
  ()=>'that is an aircraft’s speed over the ground in a steady level turn; its wingtip stays on one point of the ground only at the pivot height, the speed squared over g, whatever the bank, taking g as 10 metres a second each second: find the pivot height in metres',
  (p,x)=>qd(qm(x,x),Q(10)),
  (p,x)=>V_r21mech10(qd(qm(x,x),Q(10)),'metres',[[qd(qm(x,x),Q(20)),'twice g is used, as for the energy height'],[qd(x,Q(10)),'the speed is not squared'],[qm(x,x),'g is left out'],[qm(qm(x,x),Q(10)),'the square is multiplied by g']]));
//@src
S('21·mech10.s_glide','21·mech10','metres a second','a glider’s speed',()=>{ const n=pk([20,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' reads a glider’s airspeed at '+AT()+': '+n+' metres a second.'}; });
