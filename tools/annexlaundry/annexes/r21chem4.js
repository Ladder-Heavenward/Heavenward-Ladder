/* 21·chem4 What Do a Shape’s Angles and Symmetries Name? (chemistry, rung 21). Techniques: face-angle, whole-ratio, label-reading,
   cell-tag, between-number, layer, pole-swap, twist-and-flip, share-sum. Numbers only from the page: quartz side faces meet inside at
   120°, so the face angle is 60° and six close round; calcite pieces 75° and 105°; the pyrite face cutting at 1 and 2 has tan φ = 1/2;
   corner atoms count 1/8, edge 1/4, face 1/2, inside 1 (copper cF4, iron cI2, salt cF8); τ = (β − α)/60°; ten pole pairs from five
   neighbours. Other inside angles, cuts, grain sizes in cells and angle pairs are made-up cases.
   New unit: unit cells (no live unit counts crystal cells; 'cells' are living cells); the cell-tag station leads out of it to atoms.
   No link: label-reading and layer name shapes by letters and stacks; twist-and-flip is a shuffle of places with nothing to compute;
   share-sum turns lengths into e^((R₀ − R)/b), never an exact rational. */
//@nl
const W_r21chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* face-angle: faces that meet at one face angle all round close after 360° ÷ that angle */
nl('21·chem4.round',{cite:'the face-angle technique',mk:()=>({}),
  say:(p,x,nm)=>'neighbouring side faces of a crystal meet at a face angle of '+nm+' degrees, the angle between lines square to them, all the way round; give how many side faces close round',
  f:x=>{ const n=wh(x); return n&&n>=30&&n<=120&&360%n===0?Q(360/n):null; },
  w:x=>{ const n=wh(x); return W_r21chem4(Q(360/n),[['a half turn is shared out, not a whole turn',Q(180/n)],['the number is taken as the inside angle, so 180° less it is shared',n<180&&360%(180-n)===0?Q(360/(180-n)):null],['the turn is shared out in right angles',Q(4)]]); },
  ln:(x,p,r)=>'360° ÷ '+qs(x)+'° = '+r});
/* whole-ratio: a face cutting the axes at a and n, beside the third, is square to (1/a, 1/n, 0); against the face (1 0 0) its tangent is a/n */
nl('21·chem4.tan',{cite:'the whole-ratio technique',mk:()=>({a:pick([1,1,2,3])}),
  say:(p,x,nm)=>'on a cubic crystal, with the cube’s edge as the unit, a face cuts the first axis at '+p.a+' and the second at '+nm+' and runs beside the third; give the tangent of its face angle against a cube face square to the first axis',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12&&n!==p.a?Q(p.a,n):null; },
  w:(x,p)=>W_r21chem4(Q(p.a,wh(x)),[['the cuts are used, not their reciprocals',Q(wh(x),p.a)],['the first cut is taken as 1',p.a===1?null:Q(1,wh(x))],['the reciprocals are added, not set one over the other',qa(Q(1,p.a),Q(1,wh(x)))],['the angle is taken against the second axis',Q(wh(x),p.a)]]),
  ln:(x,p,r)=>'square to the face: (1/'+p.a+', 1/'+qs(x)+', 0); tan φ = (1/'+qs(x)+') ÷ (1/'+p.a+') = '+r});
/* between-number: τ = (β − α)/60° from the two largest angles at a five-neighbour centre */
nl('21·chem4.tau',{cite:'the between-number technique',mk:()=>({a:pick([120,130,140,150,155,160])}),
  say:(p,x,nm)=>'at a metal centre with five neighbours the largest angle between bonds is '+nm+' degrees and the next largest '+p.a+' degrees; give its between number τ',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a&&n<=180?Q(n-p.a,60):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21chem4(Q(n-p.a,60),[['the scale is read the wrong way round, 0 for the triangle',qa(Q(1),qn(Q(n-p.a,60)))],['the largest angle is taken as the ideal 180°',Q(180-p.a,60)],['the difference is divided by 90°',Q(n-p.a,90)],['the difference is divided by 30°',Q(n-p.a,30)]]); },
  ln:(x,p,r)=>'τ = ('+qs(x)+' − '+p.a+') ÷ 60 = '+r});
/* pole-swap: n neighbours give n(n − 1)/2 pairs that could be the poles */
nl('21·chem4.poles',{cite:'the pole-swap technique',mk:()=>({}),
  say:(p,x,nm)=>'a centre has '+nm+' labelled neighbours, two of which sit at the poles; give how many different pole pairs there are',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=44?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W_r21chem4(Q(n*(n-1)/2),[['each pair is counted in both orders',Q(n*(n-1))],['each neighbour is counted as a pair with itself too',Q(n*(n+1)/2)],['one pair is counted for each neighbour',Q(n)]]); },
  ln:(x,p,r)=>'choose 2 of '+qs(x)+': '+qs(x)+' · '+(wh(x)-1)+' ÷ 2 = '+r});
sd('21·chem4.angles','21·chem4','face angles, cuts, largest angles and neighbours',()=>pick([pick([30,36,40,45,60,72,90,120]),pick([30,40,45,60,72,90,120]),pick([2,3,4,5,6]),pick([165,170,175,180]),pick([165,170,175,180]),pick([165,170,175,180]),pick([5,6,7,8,9])]));
//@st
SING['unit cells']='unit cell';
const V_r21chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* face-angle: degrees of inside angle to degrees of face angle, a half turn less the inside angle */
T('21·chem4.face','21·chem4','degrees of angle','degrees of angle','the face-angle technique',
  (q,c)=>{ const v=q.v.p/q.v.q; return v>=45&&v<180&&v!==90&&q.v.q<=4?{}:null; },
  ()=>'that is the inside angle at which two neighbouring faces of a crystal meet; its face angle is the angle between lines square to the two faces, pointing out, a half turn less the inside angle: find the face angle in degrees',
  (p,x)=>qa(Q(180),qn(x)),
  (p,x)=>V_r21chem4(qa(Q(180),qn(x)),[[x,'the inside angle is read as the face angle'],[qa(Q(360),qn(x)),'a whole turn is used, not a half turn'],[qd(qa(Q(180),qn(x)),Q(2)),'the face angle is halved, as if each face took half']]),{par:1});
/* cell-tag: unit cells to atoms, corner atoms 1/8, edge 1/4, face 1/2, inside whole */
T('21·chem4.cell','21·chem4','unit cells','atoms','the cell-tag technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p>2000) return null; const m=pk([['copper, tag cF4, with an atom on each of the 8 corners and each of the 6 face centres',4,14,7],['iron, tag cI2, with an atom on each of the 8 corners and one at the centre',2,9,5],['rock salt, tag cF8, with sodium on the 8 corners and 6 face centres and chlorine on the 12 edges and at the centre',8,27,20]]); return {d:m[0],k:m[1],w:m[2],h:m[3]}; },
  p=>'those cells are of '+p.d+'; an atom on a corner is shared by eight cells, one on an edge by four, one on a face by two, and one inside belongs to its cell alone: find how many atoms they hold',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r21chem4(qm(x,Q(p.k)),[[qm(x,Q(p.w)),'every atom drawn in the cell is counted whole'],[qm(x,Q(p.h)),'only the corner atoms are shared; edge and face atoms are counted whole'],[qm(x,Q(p.k*2)),'shared atoms are counted as half, whatever their place']]));
//@src
S('21·chem4.s_faces','21·chem4','degrees of angle','two faces of a crystal',()=>{ const n=pk([120,120,105,75,135,150]), w=pk(WHO); return {v:Q(n),story:w+' lays a hinged arm inside the edge where two side faces of a crystal meet at '+AT()+': the inside angle is '+n+' degrees.'}; });
S('21·chem4.s_grain','21·chem4','unit cells','a speck of metal',()=>{ const n=pk([10,20,50,100,125,1000]), w=pk(WHO); return {v:Q(n),story:w+' models a speck of metal at '+AT()+' as '+n.toLocaleString('en-US')+' unit cells.'}; });
