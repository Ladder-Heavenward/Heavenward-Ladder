/* 24·eng6 Why Build a Force In Before the Load Comes? (engineering, rung 24). Techniques: preload, prestress, construction,
   price, joint-squeeze. Numbers only from the page: built-in force 20 kN with the bolt's share 1/5, so the joint opens at
   20 ÷ (4/5) = 25 kN and a load swinging 0 to 10 kN swings the bolt by 2 kN; T/A = 600 kN ÷ 0.12 m² = 5 MPa, a tendon a sixth of
   the depth low doubling the bottom squeeze to 10 MPa; a pump's rods 30 kN and water 10 kN balanced by 35 kN; a force creeping from
   20 toward a floor of 14 kN as e^(−kt); a settling of 0.1 mm on a squeeze of 0.4 mm loses 1/4, on 10 mm 1/100; a fifth of the
   squeeze creeping away (180 ÷ 0.8). Other forces, areas and shares are made-up cases.
   No link: the construction technique's ramp sets a length, with no amount carried; the joint-squeeze's bending over the section
   figure needs numbers in the hundreds of millions, past what a card shows. */
//@nl
const W_r24eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* construction: a counterweight set at the middle of the load's range, rods plus half the water */
nl('24·eng6.counter',{cite:'the construction technique',mk:()=>({w:pick([4,6,8,10,12,20])}),
  say:(p,x,nm)=>'a pump’s rods weigh '+nm+' kN and on the up stroke it also lifts '+p.w+' kN of water; give the counterweight, in kN, set at the middle of the load’s range so the motor meets only the swing either side',
  f:(x,p)=>qpos(x)&&x.p<=600?qa(x,Q(p.w,2)):null,
  w:(x,p)=>W_r24eng6(qa(x,Q(p.w,2)),[['the rods alone are balanced',x],['the rods and all the water are balanced',qa(x,Q(p.w))],['half the water alone is taken',Q(p.w,2)]]),
  ln:(x,p,r)=>'rods + half the water = '+qs(x)+' + '+p.w+' ÷ 2 = '+r});
/* price: a settling of s mm on a spring squeezed x mm loses s ÷ x of the force, as a percent */
nl('24·eng6.soft',{cite:'the price technique',mk:()=>({s:pick([Q(1,10),Q(1,5),Q(1,20)])}),
  say:(p,x,nm)=>'a joint is clamped through a spring squeezed '+nm+' mm, and the faces then settle by '+qs(p.s)+' mm; give the percent of the built-in force lost',
  f:(x,p)=>qpos(x)&&qlt(p.s,x)?qd(qm(p.s,Q(100)),x):null,
  w:(x,p)=>W_r24eng6(qd(qm(p.s,Q(100)),x),[['the percent kept is given',qsub(Q(100),qd(qm(p.s,Q(100)),x))],['the share is turned over',qd(qm(x,Q(100)),p.s)],['the settling is taken as the percent lost',qm(p.s,Q(100))]]),
  ln:(x,p,r)=>'100 × '+qs(p.s)+' ÷ '+qs(x)+' = '+r});
sd('24·eng6.sizes','24·eng6','rods’ weights in kN and spring squeezes in mm',()=>pick([pick([20,30,40,50]),pick([Q(2,5),Q(1,2),Q(1),Q(2),Q(5),Q(10)])]));
//@st
const SI_r24eng6=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r24eng6=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r24eng6(v)&&qf(v)<=99999;
const V_r24eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r24eng6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const S_r24eng6=(a,b)=>Q(a.p*b.q-b.p*a.q,a.q*b.q);
/* preload: kilonewtons of built-in force to the load that opens the joint, F ÷ (1 − s) */
T('24·eng6.open','24·eng6','kilonewtons','kilonewtons','the preload technique',
  q=>{ const s=pk([Q(1,5),Q(1,4),Q(1,3),Q(1,2)].filter(s=>OK_r24eng6(qd(q.v,S_r24eng6(Q(1),s))))); return s?{s}:null; },
  p=>'that is the built-in force a bolt leaves on a joint, and the bolt’s share of any load pushing the joint apart is '+qs(p.s)+', the squeezed parts taking the rest: find the load that opens the joint, in kilonewtons',
  (p,x)=>qd(x,S_r24eng6(Q(1),p.s)),
  (p,x)=>V_r24eng6(qd(x,S_r24eng6(Q(1),p.s)),[[x,'the joint is taken to open once the load passes the built-in force'],[qd(x,p.s),'the bolt’s share is used, not the parts’'],[qm(x,S_r24eng6(Q(1),p.s)),'the share is multiplied, not divided'],[qm(x,qa(Q(1),p.s)),'the bolt’s share is added on']]));
/* preload: kilonewtons of load swing to the bolt's swing, its share s */
T('24·eng6.swing','24·eng6','kilonewtons','kilonewtons','the preload technique',
  q=>{ const s=pk([Q(1,5),Q(1,4),Q(1,3),Q(1,10)].filter(s=>OK_r24eng6(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is how far a load on a preloaded joint swings, from nothing and back, and the bolt’s share of the load is '+qs(p.s)+': find how far the bolt’s force swings, in kilonewtons',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r24eng6(qm(x,p.s),[[x,'the bolt is taken to feel the whole load'],[qm(x,S_r24eng6(Q(1),p.s)),'the parts’ share is used'],[qd(x,p.s),'the load is divided by the share']]));
/* prestress: kilonewtons of tendon pull to megapascals of squeeze on the bottom face, tendon a sixth of the depth low: 2T ÷ A */
T('24·eng6.prestress','24·eng6','kilonewtons','megapascals','the prestress technique',
  (q,c)=>{ const a=pk([[Q(1,10),'0.1'],[Q(3,25),'0.12'],[Q(3,20),'0.15'],[Q(1,5),'0.2'],[Q(1,4),'0.25'],[Q(3,10),'0.3']].filter(([A])=>OK_r24eng6(qd(qm(q.v,Q(2)),qm(A,Q(1000))))&&qf(qd(qm(q.v,Q(2)),qm(A,Q(1000))))<=60&&qf(qd(qm(q.v,Q(2)),qm(A,Q(1000))))>=1)); return a?{A:a[0],As:a[1]}:null; },
  p=>'that is the pull in a tendon drawn tight through a concrete beam of section '+p.As+' square metres, a sixth of the depth below the middle, which doubles the squeeze T ÷ A on the bottom face: find that squeeze in megapascals',
  (p,x)=>qd(qm(x,Q(2)),qm(p.A,Q(1000))),
  (p,x)=>V_r24eng6(qd(qm(x,Q(2)),qm(p.A,Q(1000))),[[qd(x,qm(p.A,Q(1000))),'the tendon is taken as through the middle'],[qd(qm(x,Q(2)),qm(p.A,Q(100))),'kilopascals are turned to megapascals with 100, not 1000'],[qd(qm(qm(x,Q(2)),p.A),Q(1000)),'the area multiplies instead of divides']]));
/* price: kilonewtons tightened to kilonewtons left after (ln 2ⁿ) ÷ k, creeping toward a floor φF₀ */
T('24·eng6.creep','24·eng6','kilonewtons','kilonewtons','the price technique',
  q=>{ const c=pk([[Q(7,10),1],[Q(7,10),2],[Q(3,4),1],[Q(4,5),2],[Q(1,2),1]].filter(([f,n])=>OK_r24eng6(qm(q.v,qa(f,qd(S_r24eng6(Q(1),f),Q(Math.pow(2,n)))))))); return c?{f:c[0],n:c[1]}:null; },
  p=>'that is a bolt’s built-in force when tightened; the faces bed in and it creeps toward a floor of '+qs(p.f)+' of it, its height above the floor falling as e^(−kt): find the force left after a time (ln '+Math.pow(2,p.n)+') ÷ k, in kilonewtons',
  (p,x)=>qm(x,qa(p.f,qd(S_r24eng6(Q(1),p.f),Q(Math.pow(2,p.n))))),
  (p,x)=>V_r24eng6(qm(x,qa(p.f,qd(S_r24eng6(Q(1),p.f),Q(Math.pow(2,p.n))))),[[qd(x,Q(Math.pow(2,p.n))),'the floor is forgotten, so the whole force halves'],[qm(x,p.f),'the floor is given, as if creep were done'],[qm(x,qa(p.f,qd(S_r24eng6(Q(1),p.f),Q(Math.pow(2,p.n+1))))),'one halving too many is taken']]));
//@src
S('24·eng6.s_bolt','24·eng6','kilonewtons','a bolt tightened on a cover',()=>{ const n=pk([10,12,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' tightens the bolt of a pump cover at '+AT()+' to a built-in force of '+n+' kilonewtons.'}; });
