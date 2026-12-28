/* 17·space9 How Does a Booster Land Itself? (spacecraft, rung 17). Techniques: boostback, entry-burn, grid-fin, landing-burn, leg,
   ship-landing. Numbers only from the page: the rocket rule's mass factor e^(Δv/v_e), the boostback's 2.0 km/s at a 3.0 km/s exhaust
   being almost a doubling (about v_e ln 2 a doubling); heat flow goes as the speed cubed and the air's push as its square; an engine's
   least push is about 40 percent of its full 845 kN; net braking is the push over the mass less g (9.8 here); the burn is lit at
   v² over twice the net braking; run backwards the landing and entry burns multiply about 7/5 (34.9 t from 25) and the boostback about 2
   (68.0 t). Masses, speeds and brakings are cases.
   No link: the grid-fin technique (its push grows as density times speed squared, the same rule the entry-burn push link uses, with
   no amounts of its own); the leg technique (its stroke, v²/(2gηN) with the page's 0.8 and 3, never comes out with a small
   denominator). No new units. */
//@nl
const W3_r17space9=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its value is positive and showable and three distinct slips survive */
const NL_r17space9=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const L2_r17space9=x=>{ let n=wh(x); if(!(n>1)) return null; let k=0; while(n%2===0){ n/=2; k++; } return n===1?k:null; };
/* boostback: a mass factor that is a power of 2 is so many doublings, each costing about v_e ln 2 of speed */
NL_r17space9('17·space9.doubles',{cite:'the boostback technique',mk:()=>({}),
  say:(p,x,nm)=>'by the rocket rule a burn multiplies the mass going into it by e^(Δv/v_e), and a burn of v_e ln 2 doubles it; a set of burns needs '+nm+' times the mass coming out of them: give the speed they cost in lots of v_e ln 2',
  f:x=>{ const k=L2_r17space9(x); return k&&k<=10?Q(k):null; },
  w:x=>{ const k=L2_r17space9(x), n=wh(x); return W3_r17space9(Q(k),[['the mass factor is taken as the speed',n],['the factor is halved, not its log taken',n/2],['one doubling too many is counted, the first mass taken as one',k+1],['one less than the factor is taken',n-1]]); },
  ln:(x,p,r)=>qs(x)+' = 2^'+L2_r17space9(x)+', so '+r+' lots of v_e ln 2'});
/* entry-burn: heat flow goes as the speed cubed */
NL_r17space9('17·space9.heat',{cite:'the entry-burn technique',mk:()=>pick([{k:Q(1,2),s:'half'},{k:Q(3,4),s:'three quarters'},{k:Q(2,3),s:'two thirds'},{k:Q(4,5),s:'four fifths'}]),
  say:(p,x,nm)=>'heat flows into a falling stage’s base at '+nm+' units at the top of the thick air; an entry burn cuts its speed to '+p.s+' of what it was, and heat flow goes as the speed cubed: give the heat flow now, in the same units',
  f:(x,p)=>qm(x,qm(p.k,qm(p.k,p.k))),
  w:(x,p)=>W3_r17space9(qm(x,qm(p.k,qm(p.k,p.k))),[['the heat flow is taken to go as the speed squared, like the air’s push',qm(x,qm(p.k,p.k))],['the heat flow is taken to go as the speed',qm(x,p.k)],['the share cut off is given, not the share left',qsub(x,qm(x,qm(p.k,qm(p.k,p.k))))],['the cube is turned over',qd(x,qm(p.k,qm(p.k,p.k)))]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.k)+')³ = '+r});
sd('17·space9.counts','17·space9','mass factors and heat flows',()=>pick([pick([2,4,8,16,32,64]),pick([27,64,125,250,500,1000,128])]));
//@st
const B_r17space9=BigInt, PR_r17space9=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17space9={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17space9=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17space9=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17space9(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17space9){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17space9[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17space9(v.p)); const [lo,hi]=BS_r17space9[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17space9(Math.round(v.p)), d=B_r17space9(v.q); if(k>=0) n*=B_r17space9(10)**B_r17space9(k); else d*=B_r17space9(10)**B_r17space9(-k); if(n%d!==B_r17space9(0)) continue; const t=n/d; if(t>=B_r17space9(10)&&t<B_r17space9(10000)) return true; } return false; };
const V_r17space9=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17space9(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17space9=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17space9(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17space9=(a,b)=>qa(a,qn(b));
/* entry-burn: the air's push goes as the speed squared */
const F_r17space9_push=(p,x)=>qm(x,qm(p.k,p.k)),
  W_r17space9_push=(p,x)=>V_r17space9(F_r17space9_push(p,x),[[qm(x,p.k),'the push is taken to fall as the speed'],[qm(x,qm(p.k,qm(p.k,p.k))),'the push is taken to go as the speed cubed, like the heat flow'],[qd(x,qm(p.k,p.k)),'the square is turned over'],[qm(x,sub_r17space9(Q(1),qm(p.k,p.k))),'the share cut off is given, not the share left']],'kilonewtons');
T('17·space9.drag','17·space9','kilonewtons','kilonewtons','the entry-burn technique',
  (q,c)=>PK_r17space9([[Q(7,10),'0.7'],[Q(1,2),'half'],[Q(4,5),'0.8'],[Q(3,5),'0.6'],[Q(3,4),'three quarters']].map(([k,s])=>({k,s})),F_r17space9_push,W_r17space9_push,'kilonewtons',q),
  p=>'that is the push of the air on a falling stage’s base at the top of the thick air; an entry burn cuts its speed to '+p.s+' of what it was, and the air’s push goes as the speed squared: find the push now, in kilonewtons',
  F_r17space9_push,W_r17space9_push);
/* landing-burn: an engine's push on a nearly empty stage to its net braking, push over mass less g */
const F_r17space9_brake=(p,x)=>sub_r17space9(qd(x,Q(p.m)),Q(49,5)),
  W_r17space9_brake=(p,x)=>V_r17space9(F_r17space9_brake(p,x),[[qd(x,Q(p.m)),'the weight is forgotten'],[qa(qd(x,Q(p.m)),Q(49,5)),'g is added, as if the weight helped to brake'],[qd(x,Q(p.m*49,5)),'the push is divided by the weight, not the mass'],[sub_r17space9(qd(x,Q(p.m)),Q(1)),'g is taken as 1']],'metres a second gained each second');
T('17·space9.brake','17·space9','kilonewtons','metres a second gained each second','the landing-burn technique',
  (q,c)=>PK_r17space9([25,30,20,40].map(m=>({m})),F_r17space9_brake,W_r17space9_brake,'metres a second gained each second',q),
  p=>'that is the push of the one engine lit for a landing burn, braking a nearly empty stage of '+p.m+' tonnes; the net braking is the push over the mass less g, 9.8 metres a second each second: find it in metres a second gained each second',
  F_r17space9_brake,W_r17space9_brake);
/* landing-burn: the falling speed to the height at which to light, v² over twice the net braking */
const F_r17space9_light=(p,x)=>qd(qm(x,x),Q(2*p.a)),
  W_r17space9_light=(p,x)=>V_r17space9(F_r17space9_light(p,x),[[qd(qm(x,x),Q(p.a)),'the 2 is forgotten'],[qd(x,Q(2*p.a)),'the speed is not squared'],[qd(qm(x,x),qa(Q(2*p.a),Q(98,5))),'g is added to the net braking, though it is taken off already'],[qd(qm(x,x),Q(4*p.a)),'the braking is doubled twice']],'metres');
T('17·space9.light','17·space9','metres a second','metres','the landing-burn technique',
  (q,c)=>qf(q.v)>=10&&qf(q.v)<=400?PK_r17space9([10,8,12,16,20,25].map(a=>({a})),F_r17space9_light,W_r17space9_light,'metres',q):null,
  p=>'that is how fast a stage falls when its landing burn is lit; the burn is planned at a net braking of '+p.a+' metres a second each second, and it must reach zero speed at zero height, so it is lit at v² over twice the net braking: find that height in metres',
  F_r17space9_light,W_r17space9_light);
/* ship-landing: the landed stage's mass to the propellant it must keep, run backwards burn by burn */
const F_r17space9_kept=(p,x)=>qm(x,sub_r17space9(p.f,Q(1))),
  W_r17space9_kept=(p,x)=>V_r17space9(F_r17space9_kept(p,x),p.home?[[qm(x,p.f),'the stage itself is counted with the propellant'],[qm(x,Q(2,5)),'only the landing and entry burns are run back, the boostback left out'],[qm(x,Q(12,5)),'the factors are added, 7/5 + 2, not multiplied'],[x,'only the boostback’s doubling is counted']]
    :[[qm(x,p.f),'the stage itself is counted with the propellant'],[qm(x,Q(9,5)),'the boostback is run back too, though the ship skips it'],[x,'the boostback’s doubling is used in place of the landing and entry burns'],[qm(x,Q(1,5)),'the factor less one is halved']],'tonnes of propellant');
T('17·space9.kept','17·space9','tonnes','tonnes of propellant','the ship-landing technique',
  (q,c)=>qf(q.v)<=60?PK_r17space9([{f:Q(14,5),g:Q(7,5),home:1},{f:Q(7,5),g:Q(14,5),home:0}],F_r17space9_kept,W_r17space9_kept,'tonnes of propellant',q):null,
  p=>'that is the mass of a stage as it lands '+(p.home?'back at its home pad':'on a ship at sea')+'; run backwards, its landing and entry burns multiply the mass by about 7/5'+(p.home?' and its boostback by about 2':', and landing at sea skips the boostback')+': find the propellant it must keep from the climb, in tonnes',
  F_r17space9_kept,W_r17space9_kept);
//@src
S('17·space9.s_stage','17·space9','tonnes','a stage on the pad',()=>{ const n=pk([20,25,30,35,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs an empty first stage back from a flight at '+AT()+': '+n+' tonnes.'}; });
S('17·space9.s_fall','17·space9','metres a second','a stage falling',()=>{ const n=pk([120,160,200,240,250,300]), w=pk(WHO); return {v:Q(n),story:w+' tracks a stage falling toward its pad at '+AT()+': '+n+' metres a second.'}; });
