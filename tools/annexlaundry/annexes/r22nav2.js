/* 22·nav2 Which Flat Map Keeps What? (charts and maps, rung 22). Techniques: stretch-rule, cap-radius, true-parallel, gore,
   true-distance, compromise, perspective, solid-unfolding, chosen-property. Numbers only from the page: east stretch sec φ; north 1
   (even latitudes, area 2 at 60°), sec²φ (light at the centre, 4 and area 8), the heading map's north equal to its east; caps drawn
   with πr² = 2πR²(1 − cos c); gore width at φ is the equator width times cos φ (60°: half); perspective radius R(P − 1) sin c/(P − cos c);
   equal-area sky cells 12 times a power of 4; a table read between rows (two fifths of the way at 62°); a steady-heading route is
   its northing times sec β. Cosines 4/5, 3/5 and 12/13 are stated as cases so the trig stays exact.
   The true-parallel technique is linked through its gores (each gore is a piece of it).
   No link: the true-distance technique's pole and cone (π and √3 come in), and the solid faces' stretches (√ values). */
//@nl
const W_r22nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const P_r22nav2=(x,k)=>{ let v=Q(1); for(let i=0;i<k;i++) v=qm(v,x); return v; };
/* stretch-rule: area stretch = east sec φ times the north stretch the height rule gives */
nl('22·nav2.area',{cite:'the stretch-rule technique',mk:()=>pick([{k:1,s:'evenly spaced latitudes, north stretch 1'},{k:2,s:'the heading rule, north stretch equal to the east'},{k:3,s:'a light at the centre, height R tan φ, north stretch sec²φ'}]),
  say:(p,x,nm)=>'a straight-grid map stretches east-west lengths by '+nm+' at some latitude, sec φ there; it draws latitudes by '+p.s+'; give its area stretch there',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)?P_r22nav2(x,p.k):null,
  w:(x,p)=>W_r22nav2(P_r22nav2(x,p.k),[1,2,3,4].filter(k=>k!==p.k).map(k=>[k===1?'the north stretch is taken as 1, as for evenly spaced latitudes':k===2?'the north stretch is taken as the east, as on the heading map':k===3?'the north stretch is taken as sec²φ, as for the light at the centre':'the north stretch is squared again',P_r22nav2(x,k)])),
  ln:(x,p,r)=>qs(x)+' × '+(p.k===1?'1':p.k===2?qs(x):qs(x)+'²')+' = '+r});
/* cap-radius: πr² = 2πR²(1 − cos c), so r² = 2R²(1 − cos c) */
nl('22·nav2.cap',{cite:'the cap-radius technique',mk:()=>({}),
  say:(p,x,nm)=>'a polar chart keeps every area, drawing a point at angle c from the pole at radius r, so that πr² is the cap’s area 2πR²(1 − cos c); with cos c = '+nm+', give r² in units of R²',
  f:x=>qpos(x)&&qlt(x,Q(1))?qm(Q(2),qa(Q(1),qn(x))):null,
  w:x=>W_r22nav2(qm(Q(2),qa(Q(1),qn(x))),[['the 2 is forgotten',qa(Q(1),qn(x))],['the cosine is added, not taken off',qm(Q(2),qa(Q(1),x))],['the half-arc form 4R² sin²(c/2) is used with sin²(c/2) read as 1 − cos c',qm(Q(4),qa(Q(1),qn(x)))]]),
  ln:(x,p,r)=>'2(1 − '+qs(x)+') = '+r});
/* perspective: at c = 90°, r = R(P − 1)/P */
nl('22·nav2.persp',{cite:'the perspective technique',mk:()=>({}),
  say:(p,x,nm)=>'an eye at '+nm+' times R from the globe’s centre, above the point where the sheet touches, draws each point by its line of sight onto the sheet; give the radius, in units of R, at which a point 90° from the touching point is drawn',
  f:x=>{ const P=wh(x); return P&&P>=2&&P<=12?Q(P-1,P):null; },
  w:x=>{ const P=wh(x); return W_r22nav2(Q(P-1,P),[['the bottom, P − cos c, is taken as 1',P-1],['the fraction is turned over',Q(P,P-1)],['far light, R sin c, is taken',1]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) · 1 ÷ ('+qs(x)+' − 0) = '+r});
/* solid-unfolding: equal-area sky cells, 12 base cells each cut into four k times */
nl('22·nav2.cells',{cite:'the solid-unfolding technique',mk:()=>({}),
  say:(p,x,nm)=>'a sky map starts from twelve equal-area base cells and cuts every cell into four, '+nm+' times over; give the number of cells',
  f:x=>{ const k=wh(x); return k&&k>=1&&k<=3?Q(12*Math.pow(4,k)):null; },
  w:x=>{ const k=wh(x); return W_r22nav2(Q(12*Math.pow(4,k)),[['each cut is taken to make two cells',12*Math.pow(2,k)],['the twelve base cells are forgotten',Math.pow(4,k)],['the cuts are multiplied in, not raised to a power',48*k]]); },
  ln:(x,p,r)=>'12 · 4^'+qs(x)+' = '+r});
/* compromise: a map's table read between the rows at 60° and 65° */
nl('22·nav2.table',{cite:'the compromise technique',mk:()=>({j:pick([1,2,3,4]),d:pick([5,10,15,20])}),
  say:(p,x,nm)=>'a map’s table gives a parallel’s length as '+nm+' units at 60° and shows it '+p.d+' units shorter at 65°; read between the rows and give the length at '+(60+p.j)+'°',
  f:(x,p)=>{ const v=qa(x,Q(-p.j*p.d,5)); return qpos(x)&&qpos(v)?v:null; },
  w:(x,p)=>W_r22nav2(qa(x,Q(-p.j*p.d,5)),[['the 65° row is read',qa(x,Q(-p.d))],['the share is counted from the far row',qa(x,Q(-(5-p.j)*p.d,5))],['the change is added, not taken off',qa(x,Q(p.j*p.d,5))]]),
  ln:(x,p,r)=>qs(x)+' − '+p.j+'/5 × '+p.d+' = '+r});
sd('22·nav2.counts','22·nav2','stretches, cosines, distances and table values',()=>pick([pick([2,3,Q(5,4),Q(5,3),Q(3,2)]),pick([Q(1,2),Q(4,5),Q(3,5),Q(1,4)]),pick([2,3,4,5,6]),pick([60,70,80,100])]));
//@st
const D_r22nav2=v=>nice(v)&&[1,2,5,10].includes(v.q)&&qf(v)<=999;
const CS_r22nav2=[[Q(1,2),'of 60°',null],[Q(4,5),'whose cosine is 4/5',Q(3,5)],[Q(3,5),'whose cosine is 3/5',Q(4,5)]];
/* gore: the gore's width at the equator to its width at latitude φ, times cos φ */
T('22·nav2.gore','22·nav2','centimetres','centimetres','the gore technique',
  q=>{ const c=pk(CS_r22nav2.filter(([c])=>D_r22nav2(qm(q.v,c)))); return c?{c:c[0],t:c[1],s:c[2]}:null; },
  p=>'that is the width of a globe’s gore at the equator; at a latitude '+p.t+' each parallel across the gore is drawn at its true length: find the gore’s width there in centimetres',
  (p,x)=>qm(x,p.c),
  (p,x)=>[[qd(x,p.c),'the width is divided by the cosine'],[x,'the width is taken as the same at every latitude'],p.s?[qm(x,p.s),'the sine of the latitude is used, not the cosine']:[qm(x,Q(1,4)),'the cosine is squared, as for an area']]);
/* chosen-property: the northing of a steady-heading route to its length, times sec β */
T('22·nav2.rhumb','22·nav2','nautical miles','nautical miles','the chosen-property technique',
  q=>{ const c=pk([[Q(1,2),'60° off north'],[Q(4,5),'whose cosine is 4/5'],[Q(3,5),'whose cosine is 3/5'],[Q(12,13),'whose cosine is 12/13']].filter(([c])=>D_r22nav2(qd(q.v,c)))); return c?{c:c[0],t:c[1]}:null; },
  p=>'that is how far north a ship gains on a steady heading '+p.t+'; a steady-heading route is drawn at its true length, the northing times the sec of the heading: find the route’s length in nautical miles',
  (p,x)=>qd(x,p.c),
  (p,x)=>[[qm(x,p.c),'the northing is multiplied by the cosine, not divided'],[x,'the northing is taken as the route'],[qd(x,qm(p.c,p.c)),'the sec is squared, as for the north stretch of a centre-lit map']]);
//@src
S('22·nav2.s_gore','22·nav2','centimetres','a gore for a globe',()=>{ const n=pk([4,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' cuts paper gores for a globe at '+AT()+': each is '+n+' cm wide at the equator.'}; });
S('22·nav2.s_north','22·nav2','nautical miles','a run northward',()=>{ const n=pk([30,60,90,120,240]), w=pk(WHO); return {v:Q(n),story:w+' plots a run from '+AT()+' that gains '+n+' nautical miles of northing.'}; });
