/* 9·meas2 How Is a Telescope Folded? (measuring instruments). Techniques: power, mirror-rule, two-mirror, shadow, cancelling,
   layout, pair. Numbers only from the page: power = telescope's focus distance ÷ eyepiece's (1200 ÷ 25 = 48, ÷ 10 = 120; 5000 ÷ 25);
   mirror rule 1/u + 1/v = 1/f (f 250, u 1000, v 1000/3); bulging second mirror 1/v = 1/u − 1/f (u 200, f 250, v 1000, stretch 5);
   second-mirror width D × x ÷ f₁ (250 × 200 ÷ 1000 = 50; 200 × 150 ÷ 1200 = 25), blocked share the square of the width ratio
   (1 in 25, 1 in 64); latitude = mean of sky latitudes + half the difference of angles from straight up. Other eyepieces, mirrors
   and gaps are made-up cases.
   No link: cancelling and layout (they choose shapes and layouts from a table; nothing is computed). */
//@nl
const D_r09meas2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!qpos(v)||v.q>12||v.p>999||qe(v,r)||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* shadow: a second mirror 1/k as wide as the first blocks 1 part in k² */
nl('9·meas2.block',{cite:'the shadow technique',mk:()=>({}),
  say:(p,x,nm)=>'a telescope’s first mirror is '+nm+' times as wide as the second mirror that stands in its light: the second blocks 1 part in how many of the light?',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q(n*n):null; },
  w:x=>D_r09meas2(qm(x,x),[['the share blocked is taken as the width ratio',x],['the width ratio is doubled, not squared',qm(x,Q(2))],['the share is taken from the area left round the second mirror',qsub(qm(x,x),Q(1))]]),
  ln:(x,p,r)=>'blocked = (1/'+qs(x)+')² = 1 part in '+r});
/* pair: latitude from two stars, the mean of their sky latitudes plus half the difference of their angles from straight up */
nl('9·meas2.lat',{cite:'the pair technique',mk:()=>({d:pick([1,2,3,4,6])}),
  say:(p,x,nm)=>'two stars cross the north to south line, one each side of straight up; their sky latitudes add to '+nm+' degrees, and the south star’s angle from straight up is '+p.d+' degrees more than the north star’s: give the latitude in degrees',
  f:(x,p)=>qpos(x)&&x.q<=2&&qlt(x,Q(178))&&qlt(Q(10),x)?qa(qd(x,Q(2)),Q(p.d,2)):null,
  w:(x,p)=>D_r09meas2(qa(qd(x,Q(2)),Q(p.d,2)),[['the half difference is taken off, as if the north star were the south',qsub(qd(x,Q(2)),Q(p.d,2))],['the whole difference is added, not half',qa(qd(x,Q(2)),Q(p.d))],['the sky latitudes are added and not halved',qa(x,Q(p.d,2))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2 + '+p.d+' ÷ 2 = '+r});
sd('9·meas2.counts','9·meas2','width ratios and sums of sky latitudes',()=>pick([pick([2,3,4,5,8,10]),pick([60,70,85,90,100,120])]));
//@st
/* power: a telescope's focus distance in mm to its power, over the eyepiece's focus distance */
T('9·meas2.power','9·meas2','millimetres','times','the power technique',
  q=>{ const e=pk([25,10,20,40,6,12].filter(e=>(v=>nice(v)&&v.q<=12)(qd(q.v,Q(e)))&&qf(q.v)/e<=600)); return e&&qf(q.v)>=100?{e}:null; },
  p=>'that is a telescope’s focus distance, used with an eyepiece of focus distance '+p.e+' mm, and the power is the ratio of the two: find how many times bigger a far thing looks',
  (p,x)=>qd(x,Q(p.e)),
  (p,x)=>[[qd(Q(p.e),x),'the eyepiece’s focus distance is put on top'],[qm(x,Q(p.e)),'the focus distances are multiplied'],[qd(x,Q(2*p.e)),'the flat mirror is taken to halve the distance']]);
/* mirror-rule: a lamp's distance from a hollow mirror to where its light meets, 1/v = 1/f − 1/u */
T('9·meas2.near','9·meas2','millimetres','millimetres','the mirror-rule technique',
  (q,c)=>{ const f=pk([100,150,200,250,300,500].filter(f=>{ if(qf(q.v)<=f*1.2||qf(q.v)>20000) return false; const v=qd(qm(q.v,Q(f)),qa(q.v,Q(-f))); return (v=>nice(v)&&v.q<=12)(v); })); return f?{f}:null; },
  p=>'that is how far a lamp stands in front of a hollow mirror of focus distance '+p.f+' mm, and one over the lamp’s distance plus one over the picture’s is one over the focus distance: find how far in front of the mirror the lamp’s picture is sharp, in millimetres',
  (p,x)=>qd(qm(x,Q(p.f)),qa(x,Q(-p.f))),
  (p,x)=>[[qd(qm(x,Q(p.f)),qa(x,Q(p.f))),'one over u is added to one over f instead of taken away'],[Q(p.f),'the light is taken to meet at the focus distance, as for a far star'],[qa(x,Q(-p.f)),'the distances are taken away, not their reciprocals']]);
/* two-mirror: the first mirror's focus distance to the whole focus distance, times the stretch v/u */
T('9·meas2.stretch','9·meas2','millimetres','millimetres','the two-mirror technique',
  q=>{ const c=pk([[200,250],[100,150],[150,200],[100,200],[120,180]].filter(([u,f])=>qf(q.v)>u*2&&(v=>nice(v)&&v.q<=12)(qm(q.v,Q(f,f-u)))&&qf(q.v)*f/(f-u)<=20000)); return c?{u:c[0],f:c[1]}:null; },
  p=>'that is the focus distance of a first mirror; '+p.u+' mm before its light would meet sits a bulging second mirror of focus distance '+p.f+' mm, and one over v is one over u less one over f; the stretch v over u multiplies the first focus distance: find the whole focus distance in millimetres',
  (p,x)=>qm(x,Q(p.f,p.f-p.u)),
  (p,x)=>[[x,'the second mirror is taken to leave the focus distance alone'],[qa(x,Q(p.u*p.f,p.f-p.u)),'the new meeting point is added, not used as a stretch'],[qm(x,Q(p.f,p.u)),'the second mirror’s focus distance over u is taken as the stretch']]);
/* shadow: the first mirror's width to the smallest second mirror, width × distance left to the focus ÷ focus distance */
T('9·meas2.shadow','9·meas2','millimetres','millimetres','the shadow technique',
  q=>{ const c=pk([[200,1000],[150,1200],[100,800],[300,1200],[250,1000]].filter(([d,f])=>(v=>nice(v)&&v.q<=12)(qm(q.v,Q(d,f))))); return c&&qf(q.v)<=1000?{d:c[0],f:c[1]}:null; },
  p=>'that is the width of a first mirror of focus distance '+p.f+' mm, whose light narrows in a straight-sided cone; a second mirror stands '+p.d+' mm before the focus: find the smallest width it can have, in millimetres',
  (p,x)=>qm(x,Q(p.d,p.f)),
  (p,x)=>[[qm(x,Q(p.f-p.d,p.f)),'the distance from the first mirror is used, not the distance left to the focus'],[qm(x,qm(Q(p.d,p.f),Q(p.d,p.f))),'the width ratio is squared, as for the share of light'],[qd(x,Q(p.d,p.f)),'the ratio is divided by, not multiplied']]);
//@src
S('9·meas2.s_mirror','9·meas2','millimetres','a telescope’s main mirror',()=>{ const n=pk([800,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' reads the label on a telescope’s main mirror at '+AT()+': its focus distance is '+n.toLocaleString('en-US')+' mm.'}; });
S('9·meas2.s_wide','9·meas2','millimetres','a mirror’s width',()=>{ const n=pk([100,150,200,250,300]), w=pk(WHO); return {v:Q(n),story:w+' measures a telescope mirror across at '+AT()+': '+n+' mm.'}; });
S('9·meas2.s_lamp','9·meas2','millimetres','a lamp before a mirror',()=>{ const n=pk([600,750,1000,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' sets a lamp in front of a hollow mirror at '+AT()+': '+n.toLocaleString('en-US')+' mm away.'}; });
