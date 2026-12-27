/* 5·chme4 How Are Cheese, Chocolate and Flour Made? (chemical engineering, rung 5: fractions as Q values).
   Techniques: curd, side-stream, gap, temper, dry-part, gradual reduction. Numbers only from the page: a cube of edge 2 has 24 faces'
   worth of cut surface, cut to edge 1 it has 48, twice as much; about 1 kg in 10 of the milk becomes hard cheese (1000 in, 100 cheese,
   900 whey); wheat at 12% water tempered to 16% (1000 kg, dry part 880, 1048, about 48 kg of water); white flour about 75 kg in 100,
   bran and feed 25. Other moistures (10%, 15%, 20%, 25%) are stated cases.
   No link: the gap technique (the last gap sets the largest piece) and the temper technique (melt, cool, warm) set a size and
   temperatures, with nothing worked out from them. */
//@nl
const F_r05chme4=a=>a.p/a.q;
const W_r05chme4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* curd: halving every edge of the cubes of curd doubles the cut surface */
nl('5·chme4.cut',{cite:'the curd technique',mk:()=>({}),
  say:(p,x,nm)=>'the cubes of a cut curd have '+nm+' square centimetres of cut surface in all, and every cube is cut again, halving each edge, into 8 small cubes; give the cut surface now, in square centimetres',
  f:x=>qlt(Q(1),x)&&F_r05chme4(x)<=120?qm(x,Q(2)):null,
  w:x=>W_r05chme4(qm(x,Q(2)),[['each small cube is taken to keep the big cube’s surface',qm(x,Q(8))],['the surface is taken to stay the same, the curd being the same',x],['halving the edge is squared, so the surface is taken to grow four times',qm(x,Q(4))]]),
  ln:(x,p,r)=>'8 cubes × 6 faces × (½)² of a face each = twice: '+qs(x)+' × 2 = '+r});
sd('5·chme4.surfaces','5·chme4','cut surfaces in square centimetres',()=>pick([24,48,96,150,600]));
//@st
const V_r05chme4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* side-stream: kilograms of milk to kilograms of hard cheese, about 1 in 10 */
T('5·chme4.cheese','5·chme4','kilograms','kilograms','the side-stream technique',
  q=>{ const v=qm(q.v,Q(1,10)); return nice(v)&&qf(q.v)>=10&&qf(q.v)<=60000?{}:null; },
  ()=>'that is the milk going into a cheese room making hard cheese, of which about one kilogram in ten becomes cheese: find the cheese out, in kilograms',
  (p,x)=>qm(x,Q(1,10)),
  (p,x)=>V_r05chme4(qm(x,Q(1,10)),[[qm(x,Q(9,10)),'the whey is given, not the cheese'],[x,'all the milk is taken to become cheese'],[qm(x,Q(1,100)),'one in ten is taken as one in a hundred']]));
/* side-stream: kilograms of milk to kilograms of whey, in = out round the cheese room */
T('5·chme4.whey','5·chme4','kilograms','kilograms','the side-stream technique',
  q=>{ const v=qm(q.v,Q(9,10)); return nice(v)&&qf(q.v)>=10&&qf(q.v)<=60000?{}:null; },
  ()=>'that is the milk going into a cheese room making hard cheese, of which about one kilogram in ten leaves as cheese, and a balance box round the room says milk in equals cheese and whey out: find the whey out, in kilograms',
  (p,x)=>qm(x,Q(9,10)),
  (p,x)=>V_r05chme4(qm(x,Q(9,10)),[[qm(x,Q(1,10)),'the cheese is given, not the whey'],[x,'the cheese is left out of the box'],[qm(x,Q(11,10)),'the cheese is added to the milk instead of taken from it']]));
/* dry-part: kilograms of wheat at a% water to the water to add to reach b%: x(b − a)/(100 − b) */
T('5·chme4.water','5·chme4','kilograms','kilograms','the dry-part technique',
  q=>{ const c=pk([[12,16],[12,16],[12,20],[10,20],[10,25],[15,20]].filter(([a,b])=>nice(qm(q.v,Q(b-a,100-b)))&&qf(q.v)<=60000)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the wheat into a mill at '+p.a+'% water, to be tempered to '+p.b+'% water; only water goes in, so the dry part keeps its mass: find the water to add, in kilograms',
  (p,x)=>qm(x,Q(p.b-p.a,100-p.b)),
  (p,x)=>V_r05chme4(qm(x,Q(p.b-p.a,100-p.b)),[[qm(x,Q(p.b-p.a,100)),'the rise in per cent is taken of the starting mass, as if the whole stayed the same'],[qm(x,Q(p.b-p.a,100-p.a)),'the rise is taken over the starting dry share'],[qm(x,Q(100-p.a,100-p.b)),'the new whole is given, not the water added']]));
/* gradual reduction: kilograms of wheat to kilograms of white flour, about 75 in 100 */
T('5·chme4.flour','5·chme4','kilograms','kilograms','the gradual reduction technique',
  q=>{ const v=qm(q.v,Q(3,4)); return nice(v)&&qf(q.v)>=4&&qf(q.v)<=60000?{}:null; },
  ()=>'that is the wheat milled by breaks, sifts and reductions, and a balance box round the mill gives about 75 kg of white flour in every 100 kg, the rest leaving as bran and feed: find the white flour, in kilograms',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r05chme4(qm(x,Q(3,4)),[[qm(x,Q(1,4)),'the bran and feed are given, not the flour'],[x,'all the wheat is taken to become flour'],[qm(x,Q(4,3)),'the wheat is divided by the share instead of multiplied']]));
//@src
S('5·chme4.s_milk','5·chme4','kilograms','a vat of milk',()=>{ const n=pk([1000,2000,5000,8000,10000]), w=pk(WHO); return {v:Q(n),story:w+' fills a cheese vat with milk at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
S('5·chme4.s_wheat','5·chme4','kilograms','a lorry of wheat',()=>{ const n=pk([1000,2100,4200,8400,1600,4000]), w=pk(WHO); return {v:Q(n),story:w+' weighs a load of wheat into a mill at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
