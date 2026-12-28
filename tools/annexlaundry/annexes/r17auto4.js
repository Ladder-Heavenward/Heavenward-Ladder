/* 17·auto4 What Does a Catalytic Converter Do to the Exhaust? (road vehicles, rung 17). Techniques: three-job, window,
   wake-and-length, feed-back, blind-channel, clean-out, slip. Numbers only from the page: 2 CO + O₂, C₃H₆ + 9/2 O₂; the first 3 cm
   leave half, a hundredth left at 3 × ln 100 ÷ ln 2; a fed-back share of a fifth, charge 1.25 times the fresh, rise 0.8 of the old;
   2 g of soot an hour, cleaned at 24 g; 12 g of carbon to 32 g of oxygen; a kilogram of methane slipped warms as 28 of carbon dioxide,
   one burnt makes 44/16 of it. Other lengths, shares, soot rates and amounts are cases.
   No link: the window technique (an air share of exactly 1) gives no amount to work on; the air for a clean-out, oxygen over 0.23,
   is not a nice amount. */
//@nl
const W_r17auto4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!sm(q)||!(q.p>0)||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const L2_r17auto4=x=>{ const n=wh(x); if(!n||n<2) return null; let k=0, m=n; while(m%2===0){ m/=2; k++; } return m===1?k:null; };
/* wake-and-length: the length that leaves one part in n is the half-leaving length times log n over log 2 */
nl('17·auto4.len',{cite:'the wake-and-length technique',mk:()=>({L:pick([2,3,4,5])}),
  say:(p,x,nm)=>'the first '+p.L+' cm of a warm converter leave half of the carbon monoxide that reaches them, and each equal length leaves the same share; give the length, in cm, that leaves one part in '+nm,
  f:(x,p)=>{ const k=L2_r17auto4(x); return k&&k<=10?Q(p.L*k):null; },
  w:(x,p)=>{ const k=L2_r17auto4(x), n=wh(x); return W_r17auto4(Q(p.L*k),[['twice the length is taken to leave half the share, so the length grows with the parts',p.L*n/2],['one length too many is counted',p.L*(k+1)],['the halvings are counted, not their length',k],['the length is taken as the parts over the halving length',Number.isInteger(n/p.L)?n/p.L:null]]); },
  ln:(x,p,r)=>p.L+' × ln '+qs(x)+' ÷ ln 2 = '+p.L+' × '+L2_r17auto4(x)+' = '+r});
/* feed-back: a fed-back share f spreads the same heat over 1/(1 − f) the charge, so the rise is (1 − f) of the old */
nl('17·auto4.rise',{cite:'the feed-back technique',mk:()=>({f:pick([Q(1,5),Q(1,4),Q(1,10),Q(1,3)])}),
  say:(p,x,nm)=>'a flame with no exhaust fed back warms its charge by '+nm+' degrees; with a fed-back share of '+qs(p.f)+', the same fresh air and fuel with exhaust making up the rest, give the rise in degrees',
  f:(x,p)=>qpos(x)?qm(x,qsub(Q(1),p.f)):null,
  w:(x,p)=>W_r17auto4(qm(x,qsub(Q(1),p.f)),[['the rise is multiplied by the heavier charge, not divided',qd(x,qsub(Q(1),p.f))],['the fed-back share is given as the rise',qm(x,p.f)],['the exhaust is taken to burn too, so nothing changes',x]]),
  ln:(x,p,r)=>'charge = fresh ÷ (1 − '+qs(p.f)+'), so rise = '+qs(x)+' × (1 − '+qs(p.f)+') = '+r});
/* three-job: moles of carbon monoxide or of unburnt fuel (propene) to the moles of oxygen that burn them on the coated honeycomb */
nl('17·auto4.o2',{cite:'the three-job technique',mk:()=>pick([{g:'carbon monoxide',k:Q(1,2),e:'2 CO + O₂ → 2 CO₂',co:1},{g:'unburnt fuel, as propene,',k:Q(9,2),e:'C₃H₆ + 9/2 O₂ → 3 CO₂ + 3 H₂O',co:0}]),
  say:(p,x,nm)=>'on a converter’s coated honeycomb, '+nm+' moles of '+p.g+' burn as '+p.e+'; give the moles of oxygen they take',
  f:(x,p)=>qpos(x)?qm(x,p.k):null,
  w:(x,p)=>W_r17auto4(qm(x,p.k),p.co?[['the two moles of carbon monoxide are put on the oxygen',qm(x,Q(2))],['one oxygen is taken for each carbon monoxide',x],['the oxygen atoms are counted, with the one already in CO',qm(x,Q(3,2))]]
    :[['the half in 9/2 is left out',qm(x,Q(9))],['one oxygen is taken for each carbon',qm(x,Q(3))],['the ratio is turned over',qm(x,Q(2,9))]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
sd('17·auto4.counts','17·auto4','parts left and flame rises',()=>pick([pick([2,4,8,16,32,64,128,256,512,1024]),pick([4,8,16,32,64]),pick([500,600,800,900,1000])]));
//@st
const SI_r17auto4=(v,pe,lo,hi)=>{ if(!v||!(v.p>0)) return false; for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=pe-E+1; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d!==0) continue; const t=n/d; if(t>=10&&t<10000) return true; } return false; };
const OK_r17auto4=(v,si)=>!!v&&v.p>0&&v.q>=1&&(si?SI_r17auto4(v,...si)&&v.q<=100000:v.q<=12&&v.p<=60000);
const V_r17auto4=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17auto4(v,si)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r17auto4=(q,cs,F,W,si)=>{ if(!q||!q.v||!(q.v.p>0)) return null; const ok=cs.filter(p=>OK_r17auto4(F(p,q.v),si)&&W(p,q.v).length>=2); return ok.length?pk(ok):null; };
const G_r17auto4=[0,-6,3], KG_r17auto4=[3,-6,3];
/* wake-and-length: a converter's length to the percent of a gas it leaves, half for each half-leaving length */
const F_r17auto4_left=(p,x)=>{ const n=qd(x,Q(p.L)); return n.q===1&&n.p>=1&&n.p<=5?Q(100,Math.pow(2,n.p)):null; },
  W_r17auto4_left=(p,x)=>{ const n=qd(x,Q(p.L)).p; return V_r17auto4(F_r17auto4_left(p,x),[[Q(100,2*n),'each length is taken to clean the same amount, not the same share'],[Q(100,Math.pow(2,n+1)),'one halving too many is counted'],[Q(100,Math.pow(2,n-1)),'the first length is taken to leave all of it'],[Q(Math.max(0,100-50*n)),'each length is taken to clean half of what came in at the front']]); };
T('17·auto4.left','17·auto4','centimetres','percent','the wake-and-length technique',
  q=>qf(q.v)<=60?P_r17auto4(q,[2,3,4,5,6,8,10,12].filter(L=>{ const n=qd(q.v,Q(L)); return n.q===1&&n.p>=1&&n.p<=5; }).map(L=>({L})),F_r17auto4_left,W_r17auto4_left):null,
  p=>'that is the length of a warm converter whose first '+p.L+' cm leave half the carbon monoxide that reaches them, each equal length leaving the same share: find the percent of the carbon monoxide it leaves',
  F_r17auto4_left,W_r17auto4_left);
/* blind-channel: the soot a filter may hold to the hours of driving between cleanings, the load over the soot made an hour */
const F_r17auto4_hours=(p,x)=>qd(x,p.r),
  W_r17auto4_hours=(p,x)=>V_r17auto4(F_r17auto4_hours(p,x),[[qm(x,p.r),'the load is multiplied by the soot made an hour'],[qd(p.r,x),'the soot an hour is divided by the load'],[qd(x,qm(p.r,Q(2))),'the soot is taken to come twice as fast, counted in and out']]);
T('17·auto4.hours','17·auto4','grams','hours','the blind-channel technique',
  q=>qf(q.v)<=200?P_r17auto4(q,[Q(2),Q(3),Q(4),Q(3,2),Q(5,2),Q(5)].map(r=>({r})),F_r17auto4_hours,W_r17auto4_hours):null,
  p=>'that is the soot a diesel’s blind-channel filter may hold before it is burnt clean; the engine sends '+qs(p.r)+' grams of soot an hour into it: find the hours of driving between cleanings',
  F_r17auto4_hours,W_r17auto4_hours);
/* clean-out: grams of soot, nearly pure carbon, to the grams of oxygen that burn it, 32 to 12 */
const F_r17auto4_oxy=(p,x)=>qm(x,Q(8,3)),
  W_r17auto4_oxy=(p,x)=>V_r17auto4(F_r17auto4_oxy(p,x),[[qm(x,Q(3,8)),'the ratio is turned over'],[qm(x,Q(4,3)),'oxygen is taken as single atoms of 16 grams, not pairs of 32'],[qm(x,Q(11,3)),'the carbon dioxide made, 44 to 12, is given']],G_r17auto4);
T('17·auto4.oxy','17·auto4','grams','grams','the clean-out technique',
  q=>qf(q.v)<=300?P_r17auto4(q,[{}],F_r17auto4_oxy,W_r17auto4_oxy,G_r17auto4):null,
  p=>'that is the soot, nearly pure carbon, burnt out of a filter in a clean-out; it burns as C + O₂ → CO₂, 12 grams of carbon taking 32 grams of oxygen: find the oxygen used, in grams',
  F_r17auto4_oxy,W_r17auto4_oxy);
/* slip: kilograms of methane slipped unburnt to the carbon dioxide that warms as much over a century, 28 for each */
const F_r17auto4_slip=(p,x)=>qm(x,Q(28)),
  W_r17auto4_slip=(p,x)=>V_r17auto4(F_r17auto4_slip(p,x),[[qm(x,Q(11,4)),'the slip is counted as if it had burnt, 44 over 16'],[x,'the methane is counted kilogram for kilogram'],[qd(x,Q(28)),'the 28 divides instead of multiplies']],KG_r17auto4);
T('17·auto4.slip','17·auto4','kilograms','kilograms','the slip technique',
  q=>qf(q.v)<=35?P_r17auto4(q,[{}],F_r17auto4_slip,W_r17auto4_slip,KG_r17auto4):null,
  p=>'that is the methane a gas engine lets out unburnt; over a century each kilogram warms as much as 28 kilograms of carbon dioxide: find the carbon dioxide that warms as much, in kilograms',
  F_r17auto4_slip,W_r17auto4_slip);
//@src
S('17·auto4.s_soot','17·auto4','grams','soot in a filter',()=>{ const n=pk([12,18,24,30,36,48]), w=pk(WHO); return {v:Q(n),story:w+' reads the soot load of a van’s filter from its engine computer at '+AT()+': '+n+' grams.'}; });
S('17·auto4.s_slip','17·auto4','kilograms','methane slipped by a gas bus',()=>{ const n=pk([Q(1),Q(3,2),Q(2),Q(3),Q(5)]), w=pk(WHO); return {v:n,story:w+' works out the methane a gas bus let out unburnt in a month at '+AT()+': '+qs(n)+' kilograms.'}; });
