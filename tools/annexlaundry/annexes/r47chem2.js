/* 47·chem2 Why Does a Metal Ion’s Electron Count Set Its Colour and Its Place? (chemistry). Techniques: seating, lowest-term,
   same-spin, hole-count, site-lead, two-site, band-reading. Numbers only from the page: k electrons in s seats sit in s-choose-k ways
   (two of ten, 45); a term with L and S holds (2L + 1)(2S + 1) seatings; boxes m = 2 to −2 filled from the top, one to a box first,
   S half the lone count, L the sum of m, lowest terms ²D, ³F, ⁴F, ⁵D, ⁶S, ⁵D, ⁴F, ³F, ²D; a six-hole lowers each low electron 0.4Δ and
   raises each high one 0.6Δ, the electrons spread; one six-hole and two four-holes a ball, a spinel filling one eighth of the
   four-holes and half the six-holes; a shared electron’s band sits at 2t (6400 cm⁻¹ gives t = 3200).
   The wavenumbers have no unit in the web, so the shared band is a number link in hundreds of cm⁻¹, not a station: nothing leads in or
   out of cm⁻¹, and the page’s hopping formula for t has roots that are not exact.
   No link: the same-spin technique counts terms of one spin, a reading of the peeled list and not a sum; the four-hole lead comes out
   in forty-fifths of Δ (0.84Δ is 38/45), past the twelfths a number link may show; the hopping band’s width test needs √(2310 ν̃),
   not exact. */
//@nl
const W_r47chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const C_r47chem2=(n,k)=>{ if(k<0||k>n) return 0; let c=1; for(let i=1;i<=k;i++) c=c*(n-k+i)/i; return Math.round(c); };
const LONE_r47chem2=n=>n<=5?n:10-n, LV_r47chem2=[0,2,3,3,2,0,2,3,3,2];
/* seating: k electrons in a shell of s seats, the choices of k from s */
nl('47·chem2.seat',{cite:'the seating technique',mk:()=>({s:pick([6,10,10,14])}),
  say:(p,x,nm)=>'a '+({6:'p',10:'d',14:'f'})[p.s]+' shell has '+p.s+' seats, '+(p.s/2)+' shapes with two spins each, and holds '+nm+' electrons, no two in one seat; give how many seatings there are',
  f:(x,p)=>{ const k=wh(x); if(!k||k<1||k>=p.s) return null; const c=C_r47chem2(p.s,k); return c<=999?Q(c):null; },
  w:(x,p)=>{ const k=wh(x), c=C_r47chem2(p.s,k); let f=1; for(let i=2;i<=k;i++) f*=i; return W_r47chem2(Q(c),[['the electrons are taken as told apart, so order counts',c*f],['each electron is given every seat, two in one seat allowed',Math.pow(p.s,k)],['the spins are forgotten, so only the shapes are seats',C_r47chem2(p.s/2,k)],['one electron fewer is seated',C_r47chem2(p.s,k-1)]]); },
  ln:(x,p,r)=>'choose '+qs(x)+' of '+p.s+' = '+r});
/* seating: a term with L and S holds (2L + 1)(2S + 1) seatings */
nl('47·chem2.term',{cite:'the seating technique',mk:()=>({S:pick([Q(0),Q(1,2),Q(1),Q(3,2),Q(2)])}),
  say:(p,x,nm)=>'a term has orbit number L = '+nm+' and total spin S = '+qs(p.S)+'; give how many seatings it holds',
  f:(x,p)=>{ const L=wh(x); return L&&L>=1&&L<=8?qm(Q(2*L+1),qa(qm(Q(2),p.S),Q(1))):null; },
  w:(x,p)=>{ const L=wh(x), s=qa(qm(Q(2),p.S),Q(1)); return W_r47chem2(qm(Q(2*L+1),s),[['the spin’s share is left out',2*L+1],['the two counts are added, not multiplied',qa(Q(2*L+1),s)],['L and S are used without doubling and adding one',qm(Q(L),p.S)],['L is doubled but not raised by one',qm(Q(2*L),s)]]); },
  ln:(x,p,r)=>'(2 · '+qs(x)+' + 1)(2 · '+qs(p.S)+' + 1) = '+r});
/* lowest-term: S of the lowest term of dⁿ, half the lone electrons */
nl('47·chem2.spin',{cite:'the lowest-term technique',mk:()=>({}),
  say:(p,x,nm)=>'an ion keeps '+nm+' electrons in its d shapes, five boxes filled from the top one to a box before any pairs; give the total spin S of its lowest term',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(LONE_r47chem2(n),2):null; },
  w:x=>{ const n=wh(x), l=LONE_r47chem2(n); return W_r47chem2(Q(l,2),[['the lone electrons are counted, not halved',l],['every electron is taken as lone',Q(n,2)],['the pairs are counted instead of the lone ones',Q((n-l)/2,2)],['the electrons are paired first, as if the box rule ran the other way',Q(n%2,2)]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+' electrons, '+LONE_r47chem2(n)+' lone: S = '+LONE_r47chem2(n)+'/2 = '+r; }});
/* lowest-term: L of the lowest term of dⁿ, the sum of m filled from the top */
nl('47·chem2.orbit',{cite:'the lowest-term technique',mk:()=>({}),
  say:(p,x,nm)=>'an ion keeps '+nm+' electrons in its d shapes, boxes m = 2, 1, 0, −1, −2 filled from the left one to a box with spins alike, then round again with the other spin; give L of its lowest term',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9&&n!==5?Q(LV_r47chem2[n]):null; },
  w:x=>{ const n=wh(x), mx=[0,2,4,5,6,6,6,5,4,2][n]; return W_r47chem2(Q(LV_r47chem2[n]),[['the largest L is taken first, pairing in the top boxes',mx],['the electrons are counted instead of the m',n],['the lone electrons are counted',LONE_r47chem2(n)],['only the top box is read',2]]); },
  ln:(x,p,r)=>'sum of m for d'+wh(x)+' = '+r});
/* site-lead: the hold of dⁿ in a six-hole, electrons spread: 0.4Δ down for each low one, 0.6Δ up for each high one */
nl('47·chem2.six',{cite:'the site-lead technique',mk:()=>({}),
  say:(p,x,nm)=>'an ion with '+nm+' d electrons sits in a six-neighbour hole, its electrons spread, the three low shapes 0.4Δ down and the two high ones 0.6Δ up; give how far the electrons are lowered in all, in units of Δ',
  f:x=>{ const n=wh(x); if(!n||n<1||n>9||n===5) return null; const t=Math.min(n,3)+Math.min(Math.max(0,n-5),3), e=n-t; return qa(qm(Q(t),Q(2,5)),qm(Q(e),Q(-3,5))); },
  w:x=>{ const n=wh(x), t=Math.min(n,3)+Math.min(Math.max(0,n-5),3), e=n-t, t2=Math.min(n,6), e2=n-t2; return W_r47chem2(qa(qm(Q(t),Q(2,5)),qm(Q(e),Q(-3,5))),[['every electron is put low',Q(2*n,5)],['the electrons are paired low before any go high',qa(qm(Q(t2),Q(2,5)),qm(Q(e2),Q(-3,5)))],['the 0.4 and 0.6 are swapped',qa(qm(Q(t),Q(3,5)),qm(Q(e),Q(-2,5)))],['the high electrons are not taken off',qm(Q(t),Q(2,5))]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=Math.min(n,3)+Math.min(Math.max(0,n-5),3); return t+' low · 0.4 − '+(n-t)+' high · 0.6 = '+r; }});
/* hole-count: one six-hole and two four-holes a ball; a spinel fills half the six-holes and one eighth of the four-holes */
nl('47·chem2.holes',{cite:'the hole-count technique',mk:()=>({four:pick([0,1])}),
  say:(p,x,nm)=>'a spinel AB₂O₄ holds '+nm+' oxide ions in the densest stacking; give how many '+(p.four?'four-neighbour':'six-neighbour')+' holes stand empty',
  f:(x,p)=>{ const n=wh(x); return n&&n>=8&&n%8===0&&n<=400?Q(p.four?7*n/4:n/2):null; },
  w:(x,p)=>{ const n=wh(x); return p.four?W_r47chem2(Q(7*n/4),[['the filled four-holes are given',n/4],['every four-hole is counted',2*n],['one four-hole a ball is taken',3*n/4]]):W_r47chem2(Q(n/2),[['two six-holes a ball are taken',3*n/2],['every six-hole is counted',n],['a quarter is taken as filled',3*n/4]]); },
  ln:(x,p,r)=>p.four?'2 · '+qs(x)+' four-holes − '+qs(x)+'/4 filled = '+r:qs(x)+' six-holes − half filled = '+r});
/* two-site: a shared electron's band sits at 2t, so t is half the band's top */
nl('47·chem2.shared',{cite:'the band-reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-site ion’s band is far narrower than a hopping bell, so its electron is shared, and the band’s top sits at '+nm+' hundred cm⁻¹; give the coupling t, in hundreds of cm⁻¹',
  f:x=>x&&x.p>0&&x.q<=6&&x.p<=400*x.q?qm(x,Q(1,2)):null,
  w:x=>W_r47chem2(qm(x,Q(1,2)),[['the band’s top is taken as t, as the hopping ion’s λ',x],['the top is doubled, not halved',qm(x,Q(2))],['the hill’s height, a quarter of the top, is given',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>'shared: band at 2t, t = '+qs(x)+' ÷ 2 = '+r});
sd('47·chem2.counts','47·chem2','counts of d electrons, oxide ions and term numbers',()=>pick([pick([1,2,3,4,6,7,8,9]),pick([8,16,32,64]),pick([64,32,15])]));
