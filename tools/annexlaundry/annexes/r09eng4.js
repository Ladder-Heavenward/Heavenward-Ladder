/* 9·eng4 How Does a Machine Hold a Function as a Table? (engineering, rung 9). Techniques: lookup-table, cut-table, difference,
   climbing. Numbers only from the page: rows (2, 10) and (3, 16), step 6, 2.5 read as 13; squares 0, 1, 4, 9, 16, 25 with first
   differences 1, 3, 5, 7, 9 and a steady second difference 2, 36 = 25 + (9 + 2); a polynomial of degree k has a constant k-th
   difference column. Other rows and coefficients are made-up cases. The page's amounts are a made-up table (kilograms to millimetres
   of arm movement) and patent years, so no stations: number links only.
   No link: the cut-table technique reads a three-row table backwards (24 mm to 3 kg), with no amount in hand to carry on; the climbing
   technique compares how rows are named on different rungs, not amounts. */
//@nl
const W_r09eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* lookup-table: an input between two rows is read along the line through them */
nl('9·eng4.between',{cite:'the lookup-table technique',mk:()=>({y:pick([10,4,20,7,12]),m:pick([6,2,3,5,4])}),
  say:(p,x,nm)=>'a table keeps a function as its rows, and an input of '+nm+' falls between two neighbouring rows; the row just below gives '+p.y+' and the row one input higher gives '+(p.y+p.m)+'; reading along the line through the two rows, give the output',
  f:(x,p)=>{ if(!qpos(x)||x.q===1||x.q>6||!qlt(x,Q(60))) return null; const a=Math.floor(x.p/x.q); return qa(Q(p.y),qm(Q(p.m),qa(x,Q(-a)))); },
  w:(x,p)=>{ const a=Math.floor(x.p/x.q), u=qa(x,Q(-a)); return W_r09eng4(qa(Q(p.y),qm(Q(p.m),u)),[['the lower row is read as it stands',p.y],['the upper row is read as it stands',p.y+p.m],['the point halfway between the rows is taken, whatever the input',qa(Q(p.y),Q(p.m,2))],['the step is taken from the upper row back the wrong way',qa(Q(p.y+p.m),qm(Q(p.m),qn(u)))],['the step is multiplied by the whole input, not its part past the lower row',qa(Q(p.y),qm(Q(p.m),x))]]); },
  ln:(x,p,r)=>{ const a=Math.floor(x.p/x.q); return p.y+' + '+p.m+' × ('+qs(x)+' − '+a+') = '+r; }});
/* difference: the next square from the row before, its first difference and the steady second difference 2 */
nl('9·eng4.next',{cite:'the difference technique',mk:()=>({}),
  say:(p,x,nm)=>'a difference machine builds the table of squares by adding alone; at row '+nm+' it holds the square, the first difference that reached it, and the steady second difference 2; give the next row of the table',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=30?Q((n+1)*(n+1)):null; },
  w:x=>{ const n=wh(x); return W_r09eng4(Q((n+1)*(n+1)),[['the old difference is added without growing it',n*n+2*n-1],['only the steady 2 is added to the row',n*n+2],['the difference is grown twice before it is added',n*n+2*n+3],['the row number is added to its square',n*n+n]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n*n+' + ('+(2*n-1)+' + 2) = '+r; }});
/* difference: the steady column of a·nᵏ, which is a × k! (2a for degree 2, 6a for degree 3) */
nl('9·eng4.steady',{cite:'the difference technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'a table holds '+nm+' × n'+(p.k===2?'²':'³')+' for n = 0, 1, 2, …; take differences until a column is steady, and give the value in that steady column',
  f:(x,p)=>{ if(!qpos(x)||x.q>6) return null; const v=qm(x,Q(p.k===2?2:6)); return v.p<=999?v:null; },
  w:(x,p)=>W_r09eng4(qm(x,Q(p.k===2?2:6)),[['the coefficient is taken as the steady difference',x],['the degree times the coefficient is taken',qm(x,Q(p.k))],['the degree squared times the coefficient is taken',qm(x,Q(p.k*p.k))],['the coefficient is forgotten, so the steady column of n'+(p.k===2?'²':'³')+' alone is given',Q(p.k===2?2:6)],['the coefficient is multiplied by the degree plus one',qm(x,Q(p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' × '+(p.k===2?'2':'3 × 2')+' = '+r});
sd('9·eng4.rows','9·eng4','table inputs and coefficients',()=>pick([pick([Q(5,2),Q(7,2),Q(9,4),Q(13,3),Q(11,2),Q(21,4)]),pick([3,4,5,6,7,8,9,10,12,15]),pick([1,2,3,Q(1,2),5])]));
