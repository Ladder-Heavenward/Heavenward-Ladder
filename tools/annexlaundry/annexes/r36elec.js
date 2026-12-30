/* 36·elec Where Should a Solar Panel Work? (electrical, rung 36). Techniques: best-voltage, hot-panel.
   Already in the live web: stations 36·elec.panel, .orbit (best-voltage, panels to watts), .hot, .hotday (hot-panel, a hot roof),
   sources .roof and .sat, the number link 36·elec.power, the gap chain .hotk and the read-graph ghumppanel. So no new stations here:
   number links only, on what those leave out.
   Numbers only from the page: the top about 84% of V_oc × I_L; a third of the light giving a third of the power, the voltage moving
   only as a log; the rating at 25 °C, c = 0.003 a degree (0.0024 to 0.0034 from makers’ sheets), the story T = 5 giving 400 × 1.06.
   Other ratings, shares and temperatures are cases.
   No link: the gap rule (1240/λ ≥ 1.12 eV gives 1,107 nm only rounded, and has no technique name of its own); the controller’s
   nudging works on the sign of a change, not on an amount; the open voltage and the top need logs that do not come out exact. */
//@nl
const W_r36elec=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* hot-panel, the cold side: a panel gains the share c of its rating for each degree its cells sit below 25 °C */
nl('36·elec.cold',{cite:'the hot-panel technique',mk:()=>({c:pick([Q(3,1000),Q(1,400)]),T:pick([5,10,15])}),
  say:(p,x,nm)=>'a panel is rated at '+nm+' watts with its cells at 25 °C, and on a cold bright day its cells sit at '+p.T+' °C; it gains a share '+qs(p.c)+' of its rating for each degree below 25: give the watts it gives',
  f:(x,p)=>x&&x.p>0?qm(x,qa(Q(1),qm(p.c,Q(25-p.T)))):null,
  w:(x,p)=>W_r36elec(qm(x,qa(Q(1),qm(p.c,Q(25-p.T)))),[['the share is taken off, as on a hot roof',qm(x,qsub(Q(1),qm(p.c,Q(25-p.T))))],['the degrees are counted from 0 °C, not from 25',qm(x,qa(Q(1),qm(p.c,Q(p.T))))],['the gain alone is given, not added to the rating',qm(x,qm(p.c,Q(25-p.T)))],['the cold is taken to change nothing, the rating given',x]]),
  ln:(x,p,r)=>qs(x)+' × (1 + '+qs(p.c)+' × (25 − '+p.T+')) = '+r});
/* best-voltage: the top of the power hump is about 84% of V_oc × I_L */
nl('36·elec.top',{cite:'the best-voltage technique',mk:()=>({}),
  say:(p,x,nm)=>'a cell’s open voltage times its light current comes to '+nm+' watts, and its power hump tops out at about 84% of that product: give the most power it gives, in watts',
  f:x=>x&&x.p>0?qm(x,Q(21,25)):null,
  w:x=>W_r36elec(qm(x,Q(21,25)),[['the top is taken as the whole product, as if the current held up to the open voltage',x],['84% is taken off instead of kept',qm(x,Q(4,25))],['the current is taken to fall in a straight line, so the top is a quarter of the product',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'top ≈ 84% of V_oc × I_L = 21/25 × '+qs(x)+' = '+r});
/* best-voltage, clouds: light sets the current almost in step and the voltage moves only as a log, so power falls with the light */
nl('36·elec.cloud',{cite:'the best-voltage technique',mk:()=>({s:pick([Q(1,3),Q(1,4),Q(2,3),Q(3,4)])}),
  say:(p,x,nm)=>'a panel gives '+nm+' watts at the top of its hump in full sun, and a cloud cuts the light to '+qs(p.s)+' of full; light sets the current almost in step and the voltage moves only as a log: give the watts at the new top',
  f:(x,p)=>x&&x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r36elec(qm(x,p.s),[['the voltage is taken to fall in step with the light too',qm(x,qm(p.s,p.s))],['the power is taken to stay put, since the voltage barely moves',x],['the share is taken off instead of kept',qm(x,qsub(Q(1),p.s))],['the power is divided by the share',qd(x,p.s)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.s)+' = '+r});
sd('36·elec.ratings','36·elec','panel ratings and cell products, in watts',()=>pick([pick([100,200,300,400,500]),pick([25,50,75,150,250]),pick([6,12,24,36])]));
