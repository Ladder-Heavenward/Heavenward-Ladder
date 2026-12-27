/* 8·elec2 How Can a Tangle of Resistors Be Made Simple? (circuits, rung 8). Techniques: one-source, weighted-push, triangle-to-star,
   balance, loop, tiling. Numbers only from the page: packs of 9 V and 6 V each with 3 Ω of wiring on a 1 Ω lamp (9/5 V and 6/5 V alone,
   3 V together); a third pack of 12 V with 6 Ω, push 42/11 V; triangle 10, 10, 5 Ω to arms 4, 2, 2 Ω; given 18 W and 6 W, taken 12, 3
   and 9 W; iron 100 mm at 2,000 times air, gap 0.5 mm open and 0.05 mm home, 18% of the drive holds; a table 33 wide and 32 deep,
   32/33 Ω. Other wirings, sides, gaps and tables are stated cases.
   All techniques linked. */
//@nl
const W_r08elec2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isFinite(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* balance: power given by the sources equals power taken by the rest */
nl('8·elec2.balance',{cite:'the balance technique',mk:()=>pick([{a:12,b:3},{a:9,b:4},{a:6,b:2},{a:8,b:8}]),
  say:(p,x,nm)=>'in a network of two packs, their wiring and a lamp, the packs give '+nm+' watts between them, and the two pieces of wiring take '+p.a+' and '+p.b+' watts; give the watts the lamp takes',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(p.a+p.b),x)||qlt(Q(999),x)) return null; return qsub(x,Q(p.a+p.b)); },
  w:(x,p)=>W_r08elec2(qsub(x,Q(p.a+p.b)),[['the wiring’s watts are added to what the packs give',qa(x,Q(p.a+p.b))],['only one piece of wiring is taken off',qsub(x,Q(p.a))],['the lamp is taken to get all the packs give',x],['the wiring’s watts are taken as the lamp’s',Q(p.a+p.b)]]),
  ln:(x,p,r)=>'lamp = '+qs(x)+' − '+p.a+' − '+p.b+' = '+r});
/* loop: the share of the pull-in drive that holds a relay's arm home, the hindrance home over the hindrance open */
nl('8·elec2.hold',{cite:'the loop technique',mk:()=>pick([{i:5,h:5},{i:2,h:3},{i:5,h:10},{i:10,h:5}]),
  say:(p,x,nm)=>'a relay’s iron path counts as '+p.i+' hundredths of a millimetre of air, and its gap is '+nm+' hundredths of a millimetre open and '+p.h+' hundredths when the arm is home; hindrances in a row add; give the share of the pull-in drive that holds the arm home',
  f:(x,p)=>{ const n=wh(x); if(!n||n<=p.h||n>200) return null; const v=Q(p.i+p.h,p.i+n); return v.q<=12?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08elec2(Q(p.i+p.h,p.i+n),[['the iron is left out, gaps alone compared',Q(p.h,n)],['the share is turned upside down',Q(p.i+n,p.i+p.h)],['the iron is counted only in the open loop',Q(p.h,p.i+n)],['the gaps are taken off each other',Q(n-p.h,p.i+n)]]); },
  ln:(x,p,r)=>'('+p.i+' + '+p.h+') ÷ ('+p.i+' + '+qs(x)+') = '+r});
/* tiling: a rectangle cut into squares as a network of 1 Ω resistors, its push the depth and its current the width */
nl('8·elec2.tiles',{cite:'the tiling technique',mk:()=>({w:pick([3,4,5,6,8,9,10,11,12])}),
  say:(p,x,nm)=>'a rectangle '+p.w+' wide and '+nm+' deep is cut into squares, each read as a 1 Ω resistor whose side is both the drop across it and the current through it; give the resistance of the whole network in ohms',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>200||n===p.w) return null; const v=Q(n,p.w); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const n=wh(x); return W_r08elec2(Q(n,p.w),[['the width is put over the depth',Q(p.w,n)],['the area is given',n*p.w],['the sides are added',n+p.w],['each square is counted as 1 Ω in a row, one along the depth',n]]); },
  ln:(x,p,r)=>'resistance = push ÷ current = '+qs(x)+' ÷ '+p.w+' = '+r});
sd('8·elec2.counts','8·elec2','watts given, gaps and depths',()=>pick([pick([20,24,30,36]),pick([25,45,50,55,95]),pick([6,8,10,12,24,32])]));
//@st
const V_r08elec2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999*v.q||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const par_r08elec2=(a,b)=>qd(qm(a,b),qa(a,b));
/* one-source: one pack's push to the push it gives at the top alone, the other pack replaced by a wire, its wiring kept */
T('8·elec2.alone','8·elec2','volts','volts','the one-source technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>240) return null; const c=pk([[3,3,1],[2,2,1],[1,1,1],[3,6,2],[6,3,1]].filter(([a,b,l])=>{ const s=par_r08elec2(Q(b),Q(l)); return nice(qm(q.v,qd(s,qa(Q(a),s)))); })); return c?{a:c[0],b:c[1],l:c[2]}:null; },
  p=>'that is the push of one of two packs feeding a '+p.l+' Ω lamp side by side; this pack has '+p.a+' Ω of wiring and the other pack '+p.b+' Ω; with the other pack switched off, a plain wire put where its push was and its wiring kept: find the push this pack alone gives at the top of the lamp, in volts',
  (p,x)=>{ const s=par_r08elec2(Q(p.b),Q(p.l)); return qm(x,qd(s,qa(Q(p.a),s))); },
  (p,x)=>{ const s=par_r08elec2(Q(p.b),Q(p.l)), r=qm(x,qd(s,qa(Q(p.a),s))); return V_r08elec2(r,[[qm(x,Q(p.l,p.a+p.l)),'the other pack is taken out, its wiring with it'],[x,'the whole push is taken to reach the lamp'],[qm(x,qd(s,Q(p.a))),'the sum is left out of the bottom'],[qm(x,Q(1,2)),'the push is shared equally between wiring and lamp']]); });
/* weighted-push: one pack's push to the push between the wires, each path's push weighted by its ease */
T('8·elec2.mean','8·elec2','volts','volts','the weighted-push technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>240) return null; const o=pk([[3,6,3,1],[2,4,2,1],[6,12,6,2],[3,9,3,1],[2,6,4,4]].filter(([a,E,b,l])=>nice(qd(qa(qd(q.v,Q(a)),Q(E,b)),qa(Q(1,a),qa(Q(1,b),Q(1,l))))))); return o?{a:o[0],E:o[1],b:o[2],l:o[3]}:null; },
  p=>'that is the push of a pack with '+p.a+' Ω of wiring, joined between two wires beside a '+p.E+' V pack with '+p.b+' Ω of wiring and a '+p.l+' Ω lamp; each path’s ease is one over its resistance, and the push between the wires is each path’s push times its ease, added, over the sum of the eases: find it in volts',
  (p,x)=>qd(qa(qd(x,Q(p.a)),Q(p.E,p.b)),qa(Q(1,p.a),qa(Q(1,p.b),Q(1,p.l)))),
  (p,x)=>V_r08elec2(qd(qa(qd(x,Q(p.a)),Q(p.E,p.b)),qa(Q(1,p.a),qa(Q(1,p.b),Q(1,p.l)))),[[qd(qa(x,Q(p.E)),Q(2)),'the two packs’ pushes are given a plain mean'],[qd(qa(qd(x,Q(p.a)),Q(p.E,p.b)),qa(Q(1,p.a),Q(1,p.b))),'the lamp’s ease is left out of the bottom'],[qa(qd(x,Q(p.a)),Q(p.E,p.b)),'the top is not divided by the eases'],[qd(qa(x,Q(p.E)),Q(3)),'the three paths’ pushes are given a plain mean']]),{par:1});
/* triangle-to-star: one side of a triangle to the star arm at one of its ends, the two sides meeting there over the sum */
T('8·elec2.star','8·elec2','ohms','ohms','the triangle-to-star technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>1000) return null; const o=pk([[10,5],[10,10],[6,3],[4,4],[20,5],[5,10]].filter(([b,s])=>nice(qd(qm(q.v,Q(b)),qa(q.v,Q(b+s)))))); return o?{b:o[0],c:o[1]}:null; },
  p=>'that is the side between points A and B of a triangle of resistors whose side from A to C is '+p.b+' Ω and from B to C '+p.c+' Ω; its star twin has an arm to each point, the product of the two sides meeting there over the sum of all three: find the arm to A, in ohms',
  (p,x)=>qd(qm(x,Q(p.b)),qa(x,Q(p.b+p.c))),
  (p,x)=>V_r08elec2(qd(qm(x,Q(p.b)),qa(x,Q(p.b+p.c))),[[qd(Q(p.b*p.c),qa(x,Q(p.b+p.c))),'the side opposite A is used, not the side from A to B'],[qd(qm(x,Q(p.b)),qa(x,Q(p.b))),'the sum is of the two sides meeting at A only'],[qd(qm(x,Q(p.b)),Q(p.c)),'the product is put over the side opposite A'],[par_r08elec2(x,Q(p.b+p.c)),'the resistance from A to B is given, not the arm']]));
//@src
S('8·elec2.s_pack','8·elec2','volts','a battery pack for a garden light',()=>{ const n=pk([3,6,9,12]), w=pk(WHO); return {v:Q(n),story:w+' fits a battery pack to a garden light at '+AT()+': it pushes '+n+' volts.'}; });
