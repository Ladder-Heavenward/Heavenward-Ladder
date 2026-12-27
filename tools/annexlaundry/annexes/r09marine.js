/* 9·marine How Much Does a Hull Hold Up? (boats and ships). Techniques: empty-weight, room-or-weight, season-mark, fresh-water,
   block-share, fullness (block share = end share × middle-section share; speed for length sets the end share).
   Numbers only from the page: room per tonne ore 0.4, wheat 1.3, wood chips 3 cubic metres a tonne; a season step is a forty-eighth of
   the summer draught; fresh water 1.000 and sea water 1.025 tonnes a cubic metre; fresh-water allowance = weight ÷ (4 × sinking rate) mm;
   dock allowance × (1.025 − dock) ÷ 0.025; block shares 0.80 to 0.87 for slow ships, 0.55 to 0.70 for fast; the speed-for-length table.
   Sinking rates other than the page's 63 tonnes a centimetre are teaching cases. Speed for length needs a square root of a non-square
   (9.8 × length): left without a link; its table is read in the //@rg kind instead. */
//@nl
const m9decn=v=>{ for(const d of [1,10,100,1000]) if((v.p*d)%v.q===0) return String(v.p*d/v.q/d); return qs(v); };
/* empty-weight: the carrying share of the whole weight at the mark, from carrying and empty weights in thousands of tonnes */
nl('9·marine.share',{cite:'the empty-weight technique',mk:()=>({e:pick([2,3,4,5,6,8,10,12])}),
  say:(p,x,nm)=>'a ship’s carrying weight is '+nm+' thousand tonnes and its empty weight '+p.e+' thousand tonnes; give its carrying share of its weight at the mark',
  f:(x,p)=>qpos(x)?qd(x,qa(x,Q(p.e))):null,
  w:(x,p)=>[['the carrying weight is divided by the empty weight, not by the whole',qd(x,Q(p.e))],['the empty weight’s share is given instead',qd(Q(p.e),qa(x,Q(p.e)))],['the empty weight is taken off the carrying weight first',qlt(Q(p.e),x)?qd(qsub(x,Q(p.e)),qa(x,Q(p.e))):qa(Q(1),Q(1,2))]],
  ln:(x,p,r)=>'carrying share = carrying ÷ (empty + carrying) = '+qs(x)+' ÷ ('+p.e+' + '+qs(x)+') = '+r});
/* fullness: the end share from the block share and the middle-section share */
nl('9·marine.ends',{cite:'the fullness technique',mk:()=>({m:pick([Q(9,10),Q(4,5)])}),
  say:(p,x,nm)=>'a hull’s block share is '+nm+' and its middle-section share '+m9decn(p.m)+'; give its end share',
  f:(x,p)=>qpos(x)&&qlt(x,p.m)?qd(x,p.m):null,
  w:(x,p)=>[['the two shares are multiplied',qm(x,p.m)],['the middle share is divided by the block share',qd(p.m,x)],['the middle share is taken off the block share’s whole',qsub(Q(1),qsub(p.m,x))]],
  ln:(x,p,r)=>'end share = block share ÷ middle-section share = '+qs(x)+' ÷ '+qs(p.m)+' = '+r});
sd('9·marine.carry','9·marine','carrying weights, in thousands of tonnes',()=>pick([6,10,12,18,20,24,30,36,40,60]));
sd('9·marine.blocks','9·marine','block shares',()=>pick([Q(3,5),Q(7,10),Q(18,25),Q(4,5),Q(27,40),Q(16,25)]));
//@st
const m9dec=v=>{ for(const d of [1,10,100,1000]) if((v.p*d)%v.q===0) return String(v.p*d/v.q/d); return qs(v); };
/* empty-weight: the carrying weight less fuel, fresh water and stores is the cargo (a subtraction: no walk back) */
T('9·marine.cargo','9·marine','tonnes','tonnes','the empty-weight technique',
  q=>{ const c=pk([[1200,300,300],[2400,300,300],[1800,200,200],[900,100,200],[3000,400,600]].filter(([f,w,s])=>qf(q.v)>=3*(f+w+s)&&isInt(q.v))); return c?{f:c[0],w:c[1],s:c[2]}:null; },
  p=>'that is a ship’s carrying weight, the part of its weight at the mark beyond its empty weight; for the next voyage it needs '+p.f.toLocaleString('en-US')+' tonnes of fuel, '+p.w+' tonnes of fresh water and '+p.s+' tonnes of stores and the rest: find the cargo it may load in tonnes',
  (p,x)=>qa(x,Q(-(p.f+p.w+p.s))),
  (p,x)=>[[x,'the whole carrying weight is taken as cargo'],[qa(x,Q(-p.f)),'only the fuel is taken off'],[qa(x,Q(p.f+p.w+p.s)),'the fuel, water and stores are added on']],{par:1});
/* room-or-weight: tonnes of cargo to the cubic metres of hold they need, by room per tonne; the cargo rides as q.sub */
T('9·marine.room','9·marine','tonnes','cubic metres','the room-or-weight technique',
  q=>{ const L=[['iron ore',Q(2,5)],['wheat',Q(13,10)],['wood chips',Q(3)]]; const m=q.sub?L.find(a=>a[0]===q.sub):pk(L.filter(a=>nice(qm(q.v,a[1])))); if(!m) return null; const v=qm(q.v,m[1]); return nice(v)?{sub:m[0],k:m[1]}:null; },
  p=>'the cargo is '+p.sub+', which takes '+m9dec(p.k)+' cubic metres a tonne in a hold, gaps included; the room it needs is its tonnes times its room per tonne: find that room in cubic metres',
  (p,x)=>qm(x,p.k),
  (p,x)=>[[qd(x,p.k),'the tonnes are divided by the room per tonne'],[x,'a tonne is taken to fill a cubic metre, as water does'],[qm(x,qe(p.k,Q(3))?Q(13,10):Q(3)),'another cargo’s room per tonne is used']]);
/* fresh-water: the weight at the summer mark to the fresh-water allowance in mm, weight ÷ (4 × sinking rate) */
T('9·marine.fwa','9·marine','tonnes','millimetres','the fresh-water technique',
  q=>{ const t=pk([20,25,30,40,50,60,63].filter(t=>{ const v=qd(q.v,Q(4*t)); return nice(v)&&qf(v)>=20&&qf(v)<=600; })); return t?{t}:null; },
  p=>'that is a ship’s weight at its summer mark, and it sinks 1 cm for every '+p.t+' tonnes loaded; the allowance in millimetres is the weight over four times that sinking rate: find how much deeper it floats in fresh water than in the sea, in millimetres',
  (p,x)=>qd(x,Q(4*p.t)),
  (p,x)=>[[qd(x,Q(40*p.t)),'the answer in centimetres is read as millimetres'],[qd(x,Q(p.t)),'the weight is divided by the sinking rate with no quarter'],[qd(qm(x,Q(4)),Q(p.t)),'the 4 is put on top instead of below']]);
/* fresh-water: the allowance in a dock whose water lies between fresh and sea (same unit: a change) */
T('9·marine.dock','9·marine','millimetres','millimetres','the fresh-water technique',
  q=>{ const d=pk([1005,1010,1015,1020].filter(d=>nice(qm(q.v,Q(1025-d,25)))&&qf(q.v)>=20)); return d?{d}:null; },
  p=>'that is a ship’s fresh-water allowance; it loads in a dock whose water weighs '+(p.d/1000).toFixed(3)+' tonnes a cubic metre, and sea water 1.025: the dock allowance is that times the gap to sea water over 0.025: find it in millimetres',
  (p,x)=>qm(x,Q(1025-p.d,25)),
  (p,x)=>[[qm(x,Q(p.d-1000,25)),'the gap to fresh water is used, not the gap to sea water'],[x,'the whole fresh-water allowance is used in the dock'],[qm(x,Q(1025-p.d,1000)),'the gap is taken over 1 instead of over 0.025']]);
/* season-mark: the summer draught in metres to one season step in centimetres, a forty-eighth */
T('9·marine.season','9·marine','metres','centimetres','the season-mark technique',
  q=>{ const v=qm(q.v,Q(100,48)); return nice(v)&&qf(v)>=2&&qf(v)<=60?{}:null; },
  ()=>'that is a ship’s summer draught; its winter mark sits a forty-eighth of it below the summer mark: find that season step in centimetres',
  (p,x)=>qm(x,Q(100,48)),
  (p,x)=>[[qd(x,Q(48)),'the step in metres is written as centimetres'],[qm(x,Q(100,24)),'a twenty-fourth is taken, summer to winter counted twice'],[qm(x,Q(100,12)),'a twelfth is taken for a forty-eighth']]);
/* block-share: the block's volume to the weight pushed aside, block share × volume × water density */
T('9·marine.block','9·marine','cubic metres','tonnes','the block-share technique',
  q=>{ const c=pk([[Q(4,5),Q(41,40),'sea'],[Q(17,20),Q(41,40),'sea'],[Q(3,5),Q(41,40),'sea'],[Q(4,5),Q(1),'fresh'],[Q(7,10),Q(1),'fresh'],[Q(3,5),Q(1),'fresh']].filter(([b,r])=>qf(q.v)>=10&&nice(qm(q.v,qm(b,r))))); return c?{b:c[0],r:c[1],w:c[2]}:null; },
  p=>'that is the volume of the smallest block holding a hull below the water, length times width times draught; the hull’s block share is '+m9dec(p.b)+' and it floats in '+p.w+' water of '+(p.w==='sea'?'1.025':'1.000')+' tonnes a cubic metre: find the weight it pushes aside in tonnes',
  (p,x)=>qm(x,qm(p.b,p.r)),
  (p,x)=>[[qm(x,p.r),'the block share is left out, as if the hull filled its block'],[qd(qm(x,p.r),p.b),'the volume is divided by the block share'],[qe(p.r,Q(1))?qm(x,qm(p.b,Q(41,40))):qm(x,p.b),qe(p.r,Q(1))?'sea water’s density is used in fresh water':'the water’s density is left out']]);
//@src
S('9·marine.s_ship','9·marine','tonnes','a ship’s weight at its mark',()=>{ const n=pk([12000,18000,24000,30000,36000,48000]), w=pk(WHO); return {v:Q(n),story:w+' reads the papers of a bulk carrier at '+AT()+': at its summer mark it weighs '+n.toLocaleString('en-US')+' tonnes.'}; });
S('9·marine.s_draught','9·marine','metres','a ship’s summer draught',()=>{ const n=pk([Q(6),Q(9),Q(12),Q(48,5),Q(72,5)]), w=pk(WHO); return {v:n,story:w+' reads a ship’s summer draught off its plans at '+AT()+': '+(n.q===1?n.p:(n.p/n.q).toFixed(1))+' metres.'}; });
//@rg
/* the fullness table: block share designers choose against speed for length */
K({id:'9·marine.fullness',step:'9·marine',title:'how full a hull for its speed',make(){
  const T=[[0.15,'0.84'],[0.2,'0.78'],[0.25,'0.64'],[0.3,'0.57']], i=ri(0,3), back=ri(0,1)===1;
  const fig=plot({x:[0.1,0.35],y:[0.5,0.9],sx:0.05,sy:0.1,xl:'speed for length',yl:'block share',parts:[{t:'line',pts:T.map(([a,b])=>[a,+b])},{t:'dots',pts:T.map(([a,b])=>[a,+b])}]},'block share designers choose against speed for length, falling as the speed rises');
  if(back){ const right=String(T[i][0]), o=four(right,T.filter((r,j)=>j!==i).map(r=>String(r[0]))); if(!o) return null;
    return card(this,{ix:'b'+i,fig,ask:'The curve gives the block share designers choose for a ship’s speed for its length. For which speed for length is a share of '+T[i][1]+' chosen?',right,opts:o,
      why:'Fullness technique: read across from '+T[i][1]+' to the curve and down: '+right+'. The faster a ship goes for its length, the finer its ends and the lower its share.'}); }
  const right=T[i][1], o=four(right,T.filter((r,j)=>j!==i).map(r=>r[1])); if(!o) return null;
  return card(this,{ix:'f'+i,fig,ask:'The curve gives the block share designers choose for a ship’s speed for its length. What share suits a speed for length of '+T[i][0]+'?',right,opts:o,
    why:'Fullness technique: read up from '+T[i][0]+' to the curve and across: about '+right+'. A slow ship for its length is made full; a fast one is finer.'}); }});
