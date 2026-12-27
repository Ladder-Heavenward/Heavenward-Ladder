/* 33·chem3 How Deep Does a Diffusing Atom Get? (materials). Techniques: store-front, swapped-skin, wear-ratio, balance-plane, marker,
   pair-drag. Numbers only from the page: a front 10 mm deep at 20 years, cover 25 mm; lime 1200 moles a cubic metre in the plain mix;
   potassium for sodium D about 1 × 10⁻¹⁴ m²/s, skin about 2√(Dt); squeeze 700 MPa at the face, sheet 700 μm; markers give
   D_Zn − D_Cu = 2.0 and the mixing D 2.0 (in 10⁻¹⁵ m²/s) at a zinc share 0.25. Teaching cases said as cases (other front readings,
   stores, skin depths and sheets, mixing D's and shares).
   No link: balance-plane (D needs a total read under the curve and a slope read off its tangent, two readings, not one amount in);
   pair-drag (a three-gas linear system, not one amount to another). */
//@nl
/* wear-ratio: the half-thickness in reaches √(D/k) to the wear ratio kL²/D, its square */
nl('33·chem3.wear',{cite:'the wear-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a part that water breaks down has a half-thickness '+nm+' times the water’s reach √(D/k); give its wear ratio kL²/D, the soak time over the cut time',
  f:x=>qpos(x)&&x.q<=3&&qlt(x,Q(31))?qm(x,x):null,
  w:x=>[['the ratio of the lengths is not squared',x],['the soak and cut times are swapped',qi(qm(x,x))],['the ratio is doubled, not squared',qm(x,Q(2))]],
  ln:(x,p,r)=>'wear ratio = (L ÷ reach)² = '+qs(x)+'² = '+r});
/* marker: the markers' D_fast − D_slow and the mixing D give zinc's own D, D_Zn = mixing D + X_Zn × difference */
nl('33·chem3.own',{cite:'the marker technique',mk:()=>({M:pick([2,3,4,6]),X:pick([Q(1,4),Q(1,5),Q(1,3),Q(3,4)])}),
  say:(p,x,nm)=>'markers at a join of brass and copper give D_Zn − D_Cu = '+nm+', in 10⁻¹⁵ square metres a second; the mixing D there, where zinc’s share is '+qs(p.X)+', is '+p.M+', and the mixing D is copper’s share times D_Zn plus zinc’s share times D_Cu; give zinc’s own D',
  f:(x,p)=>{ if(!qpos(x)) return null; const z=qa(Q(p.M),qm(p.X,x)); return qpos(qsub(z,x))?z:null; },
  w:(x,p)=>[['the two shares are swapped',qa(Q(p.M),qm(qsub(Q(1),p.X),x))],['the difference is taken off, not added',qsub(Q(p.M),qm(p.X,x))],['the whole difference is added',qa(Q(p.M),x)]],
  ln:(x,p,r)=>'D_Zn = mixing D + X_Zn (D_Zn − D_Cu) = '+p.M+' + '+qs(p.X)+' · '+qs(x)+' = '+r});
sd('33·chem3.reaches','33·chem3','half-thicknesses, in reaches',()=>pick([Q(1,2),Q(1,3),Q(2,3),2,3,4,5,10]));
sd('33·chem3.diffs','33·chem3','differences of two metals’ own D, in 10⁻¹⁵ m²/s',()=>pick([1,2,3,4,6]));
//@st
/* store-front: the cover over the steel to the years for the front to reach it, t = t₀ (x/x₀)²; not walked back (a square) */
T('33·chem3.front','33·chem3','millimetres','years','the store-front technique',
  (q,c)=>{ const x=q.v; if(qf(x)>60) return null; const k=pk([[10,20],[10,25],[5,4],[8,16],[6,9],[12,36]].filter(([d,t])=>!qe(x,Q(d))&&nice(qm(Q(t),qm(qd(x,Q(d)),qd(x,Q(d)))))&&qf(Q(t))*qf(x)*qf(x)/(d*d)<=2000)); return k?{d:k[0],t:k[1]}:null; },
  p=>'that is the cover of concrete over steel bars; carbon dioxide soaking in turns the lime ahead of it, and in this wall the front stood '+p.d+' mm deep at '+p.t+' years and goes as the root of the time: find the years from casting for the front to reach the steel',
  (p,x)=>qm(Q(p.t),qm(qd(x,Q(p.d)),qd(x,Q(p.d)))),
  (p,x)=>[[qm(Q(p.t),qd(x,Q(p.d))),'twice the cover is taken as twice the life'],[qm(qd(x,Q(p.d)),qd(x,Q(p.d))),'the age at the reading is left out'],[qm(Q(p.t),qm(qd(Q(p.d),x),qd(Q(p.d),x))),'the depths are put upside down']]);
/* store-front: a smaller store a moles a cubic metre, D unchanged, shortens the time to any depth in proportion, t ∝ a */
T('33·chem3.ash','33·chem3','years','years','the store-front technique',
  q=>{ if(qf(q.v)>2000) return null; const a=pk([600,800,900,1000].filter(a=>nice(qm(q.v,Q(a,1200))))); return a?{a}:null; },
  p=>'that is how long the carbonation front takes to reach the steel in a plain mix holding 1200 moles of lime a cubic metre; a mix that keeps only '+p.a+' moles, with D unchanged, has K = √(2Dc/a), so the time to a given depth goes as the store: find its years to reach the same depth',
  (p,x)=>qm(x,Q(p.a,1200)),
  (p,x)=>[[qm(x,Q(1200,p.a)),'the store ratio is put upside down'],[x,'the store is taken not to matter'],[qm(x,qm(Q(p.a,1200),Q(p.a,1200))),'the store ratio is squared, as for a depth']]);
/* swapped-skin: a skin depth wanted to the hours in the bath, from depth ≈ 2√(Dt) with D = 1 × 10⁻¹⁴ m²/s, that is 12√t micrometres
   for t in hours, so t = (depth ÷ 12)²; a square, not walked back */
T('33·chem3.skin','33·chem3','micrometres','hours','the swapped-skin technique',
  (q,c)=>{ const x=q.v; if(qf(x)>120) return null; const t=qm(qd(x,Q(12)),qd(x,Q(12))); return nice(t)&&!qe(x,Q(12))?{}:null; },
  p=>'that is the depth of squeezed skin wanted on a sheet of sodium-rich glass hung in melted potassium nitrate at about 420 °C; potassium swaps in for sodium with D about 1 × 10⁻¹⁴ square metres a second, and the skin is about 2√(Dt) deep, which is 12 micrometres times the root of the hours: find the hours in the bath',
  (p,x)=>qm(qd(x,Q(12)),qd(x,Q(12))),
  (p,x)=>[[qd(x,Q(12)),'the root is not undone: twice the depth taken as twice the bath'],[qm(qd(x,Q(6)),qd(x,Q(6))),'the 2 in front of the root is left out'],[qd(x,Q(144)),'the depth is divided by 12 squared without being squared itself']]);
/* swapped-skin: the squeeze at the face to the stretch in the middle, T = C d / (L − 2d) */
T('33·chem3.stretch','33·chem3','megapascals','megapascals','the swapped-skin technique',
  q=>{ if(qf(q.v)>2000) return null; const k=pk([[50,700],[100,700],[100,1200],[25,550]].filter(([d,L])=>nice(qm(q.v,Q(d,L-2*d))))); return k?{d:k[0],L:k[1]}:null; },
  p=>'that is the squeeze at the face of a toughened glass sheet '+p.L+' μm thick, falling in a straight line to nothing at a depth of '+p.d+' μm in each skin; nothing pushes from outside, so a steady stretch across the middle balances both skins: find the stretch in megapascals',
  (p,x)=>qm(x,Q(p.d,p.L-2*p.d)),
  (p,x)=>[[qm(x,Q(p.d,p.L)),'the skins are not taken off the middle’s thickness'],[qm(x,Q(2*p.d,p.L-2*p.d)),'each skin is counted at the full squeeze, not half'],[qm(x,Q(p.d,2*(p.L-2*p.d))),'only one skin is balanced']]);
//@src
S('33·chem3.s_cover','33·chem3','millimetres','cover over steel bars',()=>{ const n=pk([15,20,25,30,40,50]), w=pk(WHO); return {v:Q(n),story:w+' measures the concrete cover over the steel bars of an old wall at '+AT()+': '+n+' mm.'}; });
S('33·chem3.s_skin','33·chem3','micrometres','a skin wanted on cover glass',()=>{ const n=pk([24,30,36,40,48,60]), w=pk(WHO); return {v:Q(n),story:w+' is asked at '+AT()+' for cover glass with a squeezed skin '+n+' micrometres deep.'}; });
//@rg
/* the store-front clock: depth against age, x = K√t; read the age at which the front reaches a depth */
K({id:'33·chem3.clock',step:'33·chem3',title:'a root-of-time front',make(){
  const K=pk([2,3]), t=pk([4,9,16,25,36,49,64]), d=K*Math.sqrt(t);
  const right=String(t), o=four(right,[String(2*t),String(Math.round(d)),String(Math.round(t/2)),String(t+K*K),String(Math.round(d/K))]); if(!o) return null;
  return card(this,{ix:K+','+t,fig:plot({x:[0,80],y:[0,K*9+2],sx:10,sy:K===2?2:3,xl:'age, years',yl:'depth, mm',parts:[{t:'fn',f:x=>K*Math.sqrt(Math.max(0,x)),from:0,to:80,n:120},{t:'dots',pts:[[t,d]]}]},'the depth of a carbonation front against the age of the wall'),
    ask:'The curve is the depth a carbonation front has reached in a concrete wall, '+K+' mm times the root of the age in years. At what age does the front stand '+d+' mm deep?',right,opts:o,
    why:'Store-front technique: the depth goes as the root of the time, so the age is the depth over '+K+', squared: ('+d+' ÷ '+K+')² = '+t+' years. Half the depth is reached at a quarter of that age, not half.'}); }});
