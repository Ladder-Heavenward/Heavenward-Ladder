/* 42·eng2 How Do You Draw Something Too Big for the Page? (engineering, rung 42). Techniques: look-in, look-in-one-step-up,
   level-ladder, bundle.
   Numbers from the page: cube 8 − 12 + 6 = 2, twelve-faced solid 20 − 30 + 12 = 2, the face looked through counted as the outside face;
   the four-direction cube 16 corners, 16 · 4 ÷ 2 = 32 edges, 24 squares, 8 cells, alternating count 0; light taken at about 2.58 or
   3.54 eV, the quick glow given at about 2.38 eV whatever was taken, the afterglow lower at about 2.07 eV; n parts, n + 2 phases at a
   point, n + 2 lines leaving it. Prisms and slid prisms are cases of the page's solids; glow energies in the station are cases.
   Station: the level-ladder technique, electronvolts of light taken to electronvolts lost as warmth before the quick glow. No new units. */
//@nl
const W_r42eng2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* look-in: a prism with n-sided ends has 2n corners, 3n edges and n + 2 faces, the end looked through being the outside face */
nl('42·eng2.faces',{cite:'the look-in technique',mk:()=>({}),
  say:(p,x,nm)=>'a prism with two matching flat ends and square sides has '+nm+' corners and three edges at each corner; drawn by looking in through one end, give its faces, inside and outside together, by the flat count',
  f:x=>{ const v=wh(x); return v&&v>=6&&v%2===0&&v<=900?Q(v/2+2):null; },
  w:x=>{ const v=wh(x); return v?W_r42eng2(Q(v/2+2),[['the face looked through is left out, as if corners less edges plus faces were 1',v/2+1],['the edges are taken as twice the corners',v+2],['each corner’s three edges are counted without halving',v+v/2+2]]):[]; },
  ln:(x,p,r)=>'edges = '+qs(x)+' · 3 ÷ 2 = '+(3*wh(x)/2)+'; faces = 2 − '+qs(x)+' + '+(3*wh(x)/2)+' = '+r});
/* look-in-one-step-up: a cube in k directions has 2^k corners, each with k edges, so k · 2^(k−1) edges */
nl('42·eng2.edges',{cite:'the look-in-one-step-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a cube in '+nm+' directions has as corners the lists of '+nm+' numbers each 0 or 1, two joined by an edge when they differ in one place; give its edges, counting ends twice',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=7?Q(k*Math.pow(2,k-1)):null; },
  w:x=>{ const k=wh(x); return k?W_r42eng2(Q(k*Math.pow(2,k-1)),[['each edge is counted at both its ends',k*Math.pow(2,k)],['the corners are given',Math.pow(2,k)],['the corners less one are taken, as in a tree',Math.pow(2,k)-1],['the edges of the cell looked through and the opposite cell are counted, and the joins between them forgotten',(k-1)*Math.pow(2,k-1)]]):[]; },
  ln:(x,p,r)=>'2'+['⁰','¹','²','³','⁴','⁵','⁶','⁷'][wh(x)]+' corners · '+qs(x)+' ÷ 2 = '+r});
/* look-in-one-step-up: an n-sided prism slid into the fourth direction: 4n corners, 8n edges, 5n + 4 faces, so n + 4 cells, the count being 0 */
nl('42·eng2.cells',{cite:'the look-in-one-step-up technique',mk:()=>({}),
  say:(p,x,nm)=>'a prism with n-sided ends is slid one step into a fourth direction, giving a solid with no dents that has '+nm+' corners, twice as many edges, and 5n + 4 square and end faces; give its cells, from the alternating count',
  f:x=>{ const v=wh(x); return v&&v>=12&&v%4===0&&v<=999?Q(v/4+4):null; },
  w:x=>{ const v=wh(x); return v?W_r42eng2(Q(v/4+4),[['the alternating count is taken as 2, as in three directions',v/4+2],['the starting prism’s faces are counted only',v/4+2+1],['only the two copies of the prism are counted',2]]):[]; },
  ln:(x,p,r)=>{ const v=wh(x), n=v/4; return 'n = '+n+': '+v+' − '+(2*v)+' + '+(5*n+4)+' − C = 0, so C = '+r; }});
/* bundle: where the phases of n parts meet at a point, n + 2 lines leave it */
nl('42·eng2.lines',{cite:'the bundle technique',mk:()=>({}),
  say:(p,x,nm)=>'the phases of a rock made of '+nm+' parts meet at one point on a chart of pressure against temperature; give how many lines leave the point',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=900?Q(n+2):null; },
  w:x=>{ const n=wh(x); return n?W_r42eng2(Q(n+2),[['the phases on a line, n + 1, are counted',n+1],['one line a part is taken',n],['every pair of the phases is given a line',(n+2)*(n+1)/2]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 2 phases meet, one line for each phase left out: '+r});
sd('42·eng2.counts','42·eng2','corners, directions and parts',()=>pick([pick([2,3,4,5]),pick([6,8,10,12,20]),pick([12,16,20,24]),pick([1,2,3])]));
//@st
const V_r42eng2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* level-ladder: electronvolts of light taken to electronvolts lost as warmth on the wavy arrows down to the lowest rung of the first
   upper state, from which the quick glow of g electronvolts falls (g a case) */
T('42·eng2.warm','42·eng2','electronvolts','electronvolts','the level-ladder technique',
  (q,c)=>{ const f=qf(q.v); if(!(f>2)||f>7) return null; const g=pk([Q(12,5),Q(5,2),Q(2),Q(9,4)].filter(g=>qf(g)<f-0.05&&nice(qa(q.v,qn(g))))); return g?{g}:null; },
  p=>'that is the energy of the light a dye molecule takes, and its quick glow, from the lowest rung of its first upper state, gives back '+qs(p.g)+' electronvolts whatever was taken: find the energy lost as warmth on the wavy arrows, in electronvolts',
  (p,x)=>qa(x,qn(p.g)),
  (p,x)=>V_r42eng2(qa(x,qn(p.g)),[[p.g,'the glow is given, not the warmth'],[qa(x,p.g),'the arrows’ lengths are added'],[qa(qa(x,qn(p.g)),Q(3,10)),'the warmth is counted down to the held state, which sits lower, as for the afterglow'],[x,'the glow is taken to give back nothing']]),{par:1});
