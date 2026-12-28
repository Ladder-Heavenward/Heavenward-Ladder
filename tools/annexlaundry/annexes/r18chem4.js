/* 18·chem4 Where Does a Substance or a Mix Sit on the Map? (analysis and lab methods). Techniques: share-triangle, tie-line, region,
   charge-share, random-pairing, bond-triangle, straight-trend, closeness. Numbers from the page: soil sand 40, silt 40, clay 20; the
   watery and oily layers (the solvent shares here are stated cases chosen to come out exact); gases 120, 240 and 40 parts in a million;
   calcium counts twice its amount; white copies are the white share plus half the pink, pink plants 2x(1 − x) at random pairing; grasps
   sodium 0.9 and chlorine 3.2, mean and gap; lavas of 50, 60 and 70 silica mixed half and half.
   No link: closeness takes a root of a sum of squares that does not come out exact (the page’s 68); the region technique’s naming is a
   verdict (its first step, amounts to shares, is the gas link). */
//@nl
const W_r18chem4=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* share-triangle: the sand share is what the silt and clay leave */
nl('18·chem4.sand',{cite:'the share-triangle technique',mk:()=>({c:pick([10,20,30,40])}),
  say:(p,x,nm)=>'a soil is '+nm+' hundredths silt and '+p.c+' hundredths clay by weight; give the sand share in hundredths, the share that needs no move of its own',
  f:(x,p)=>qpos(x)&&qlt(qa(x,Q(p.c)),Q(100))?qsub(Q(100-p.c),x):null,
  w:(x,p)=>W_r18chem4(qsub(Q(100-p.c),x),[['the clay is forgotten',qsub(Q(100),x)],['the silt and clay are added, as if they were the sand',qa(x,Q(p.c))],['the silt is forgotten',Q(100-p.c)]]),
  ln:(x,p,r)=>'100 − '+qs(x)+' − '+p.c+' = '+r});
/* region: amounts to shares, each over the whole */
nl('18·chem4.gas',{cite:'the region technique',mk:()=>{ const c=pick([[240,40],[120,40],[60,20],[100,100],[160,40]]); return {a:c[0],b:c[1]}; },
  say:(p,x,nm)=>'a sample of transformer oil holds '+nm+' parts in a million of methane, '+p.a+' of ethylene and '+p.b+' of acetylene; give methane’s share of the three, in hundredths',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(100)),qa(x,Q(p.a+p.b))):null,
  w:(x,p)=>{ const T=qa(x,Q(p.a+p.b)); return W_r18chem4(qd(qm(x,Q(100)),T),[['the amount is placed, not its share',x],['ethylene’s share is given',qd(Q(100*p.a),T)],['methane is put over the other two only',qd(qm(x,Q(100)),Q(p.a+p.b))]]); },
  ln:(x,p,r)=>'100 × '+qs(x)+' ÷ ('+qs(x)+' + '+p.a+' + '+p.b+') = '+r});
/* tie-line: the lever along a tie line, from one share */
nl('18·chem4.tie',{cite:'the tie-line technique',mk:()=>{ const c=pick([[10,60],[5,45],[10,70],[20,80],[0,40],[10,30]]); return {w:c[0],o:c[1]}; },
  say:(p,x,nm)=>'a jar settles into a watery layer with '+p.w+' hundredths of solvent and an oily layer with '+p.o+' hundredths, and the whole jar holds '+nm+' hundredths of solvent; give the oily layer’s share of the jar, as a fraction',
  f:(x,p)=>qlt(Q(p.w),x)&&qlt(x,Q(p.o))?qd(qsub(x,Q(p.w)),Q(p.o-p.w)):null,
  w:(x,p)=>W_r18chem4(qd(qsub(x,Q(p.w)),Q(p.o-p.w)),[['the arm next to the oily end is used, which gives the watery layer',qd(qsub(Q(p.o),x),Q(p.o-p.w))],['the share is measured from 0, not from the watery end',qd(x,Q(p.o))],['the arm is put over the oily share, not the whole tie line',qd(qsub(x,Q(p.w)),Q(p.o))]]),
  ln:(x,p,r)=>'('+qs(x)+' − '+p.w+') ÷ ('+p.o+' − '+p.w+') = '+r});
/* charge-share: ions counted by charge, calcium twice */
nl('18·chem4.charge',{cite:'the charge-share technique',mk:()=>({s:pick([2,4,6,8,10,12])}),
  say:(p,x,nm)=>'a water’s positive ions are calcium, Ca²⁺, at '+nm+' millimoles a litre and sodium, Na⁺, at '+p.s+' millimoles a litre; give calcium’s share of the positive charge, as a fraction',
  f:(x,p)=>qpos(x)?qd(qm(x,Q(2)),qa(qm(x,Q(2)),Q(p.s))):null,
  w:(x,p)=>W_r18chem4(qd(qm(x,Q(2)),qa(qm(x,Q(2)),Q(p.s))),[['the ions are counted, not their charge',qd(x,qa(x,Q(p.s)))],['sodium’s share is given',qd(Q(p.s),qa(qm(x,Q(2)),Q(p.s)))],['the charge is put over the count of ions',qd(qm(x,Q(2)),qa(x,Q(p.s)))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' ÷ (2 × '+qs(x)+' + '+p.s+') = '+r});
/* random-pairing: white copies are the white share plus half the pink */
nl('18·chem4.copies',{cite:'the random-pairing technique',mk:()=>({w:pick([4,9,16,25,30])}),
  say:(p,x,nm)=>'of every 100 plants in a bed, '+nm+' are pink, with one copy of each colour, and '+p.w+' are white; give the share of white copies among all copies, in hundredths',
  f:(x,p)=>qpos(x)&&qlt(qa(x,Q(p.w)),Q(101))?qa(Q(p.w),qd(x,Q(2))):null,
  w:(x,p)=>W_r18chem4(qa(Q(p.w),qd(x,Q(2))),[['a pink plant is counted as two white copies',qa(x,Q(p.w))],['the white copies in pink plants are left out',Q(p.w)],['the copies are counted but not put over twice the plants',qa(x,Q(2*p.w))]]),
  ln:(x,p,r)=>p.w+' + '+qs(x)+' ÷ 2 = '+r});
/* random-pairing: pink plants at 2x(1 − x) */
nl('18·chem4.pair',{cite:'the random-pairing technique',mk:()=>({}),
  say:(p,x,nm)=>'in a bed of red, pink and white plants, white copies are '+nm+' hundredths of all colour copies; give the pink plants, in hundredths, if the plants pair at random',
  f:x=>qpos(x)&&qlt(x,Q(100))?qd(qm(qm(x,Q(2)),qsub(Q(100),x)),Q(100)):null,
  w:x=>W_r18chem4(qd(qm(qm(x,Q(2)),qsub(Q(100),x)),Q(100)),[['the 2 is left out, so only one order of pairing is counted',qd(qm(x,qsub(Q(100),x)),Q(100))],['the white plants, x², are given',qd(qm(x,x),Q(100))],['the red plants, (1 − x)², are given',qd(qm(qsub(Q(100),x),qsub(Q(100),x)),Q(100))],['the share of copies is taken as the share of plants',x]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' × (100 − '+qs(x)+') ÷ 100 = '+r});
/* bond-triangle: a pair's mean grasp */
nl('18·chem4.mean',{cite:'the bond-triangle technique',mk:()=>pick([{b:Q(16,5),t:'3.2, as chlorine'},{b:Q(9,10),t:'0.9, as sodium'}]),
  say:(p,x,nm)=>'one element grasps a shared pair at '+nm+' and the other at '+p.t+'; give the pair’s mean grasp, the number read across the bond triangle',
  f:(x,p)=>qpos(x)&&!qlt(Q(4),x)&&!qe(x,p.b)?qd(qa(x,p.b),Q(2)):null,
  w:(x,p)=>W_r18chem4(qd(qa(x,p.b),Q(2)),[['the two are added but not halved',qa(x,p.b)],['the grasp gap is given',qlt(x,p.b)?qsub(p.b,x):qsub(x,p.b)],['half the gap is given',qd(qlt(x,p.b)?qsub(p.b,x):qsub(x,p.b),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.b)+') ÷ 2 = '+r});
sd('18·chem4.shares','18·chem4','shares, amounts and grasps',()=>pick([2,3,20,25,30,35,40,42,50,60,120]));
//@st
const V_r18chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r18chem4=(a,b)=>qa(a,qn(b)), lt_r18chem4=(a,b)=>a.p*b.q<b.p*a.q;
/* straight-trend: a melt mixed half and half with another lies at the midpoint */
T('18·chem4.mix','18·chem4','percent','percent','the straight-trend technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>=100) return null; const b=pk([50,60,70].filter(b=>!qe(q.v,Q(b)))); return b&&nice(qd(qa(q.v,Q(b)),Q(2)))?{b}:null; },
  p=>'that is the silica share of a melt by weight, and it is stirred half and half with a second melt of '+p.b+' percent silica, so the mix sits midway on the segment between them: find the mix’s silica share in percent',
  (p,x)=>qd(qa(x,Q(p.b)),Q(2)),
  (p,x)=>V_r18chem4(qd(qa(x,Q(p.b)),Q(2)),[[qa(x,Q(p.b)),'the two shares are added but not halved'],[qd(lt_r18chem4(x,Q(p.b))?sub_r18chem4(Q(p.b),x):sub_r18chem4(x,Q(p.b)),Q(2)),'half the gap between them is given'],[Q(p.b),'the mix is taken as the second melt'],[qd(x,Q(2)),'the first share alone is halved']]),{par:1});
/* tie-line: the solvent share of a whole jar to the oily layer's share of the jar */
T('18·chem4.lever','18·chem4','percent','percent','the tie-line technique',
  (q,c)=>{ const k=pk([[10,60],[5,45],[10,70],[20,80],[0,40],[10,30]].filter(([w,o])=>lt_r18chem4(Q(w),q.v)&&lt_r18chem4(q.v,Q(o))&&nice(qd(qm(sub_r18chem4(q.v,Q(w)),Q(100)),Q(o-w))))); return k?{w:k[0],o:k[1]}:null; },
  p=>'that is the solvent share of a whole jar that settles into a watery layer of '+p.w+' percent solvent and an oily layer of '+p.o+' percent, the mix lying on the tie line between them: find the oily layer’s share of the jar, in percent',
  (p,x)=>qd(qm(sub_r18chem4(x,Q(p.w)),Q(100)),Q(p.o-p.w)),
  (p,x)=>V_r18chem4(qd(qm(sub_r18chem4(x,Q(p.w)),Q(100)),Q(p.o-p.w)),[[qd(qm(sub_r18chem4(Q(p.o),x),Q(100)),Q(p.o-p.w)),'the arm next to the oily end is used, which gives the watery layer'],[qd(qm(x,Q(100)),Q(p.o)),'the share is measured from 0, not from the watery end'],[qd(qm(sub_r18chem4(x,Q(p.w)),Q(100)),Q(p.o)),'the arm is put over the oily share, not the whole tie line'],[Q(50),'the mix is taken to sit at the tie line’s middle']]));
//@src
S('18·chem4.s_lava','18·chem4','percent','silica in a lava',()=>{ const n=pk([45,48,50,52,55,58]), w=pk(WHO); return {v:Q(n),story:w+' has a lava from one volcano weighed out by its oxides at '+AT()+': silica is '+n+' percent of it.'}; });
S('18·chem4.s_jar','18·chem4','percent','solvent in a shaken jar',()=>{ const n=pk([20,25,30,35,40,50]), w=pk(WHO); return {v:Q(n),story:w+' shakes water, vinegar’s acid and an oily solvent together in a jar at '+AT()+': the solvent is '+n+' percent of the whole.'}; });
