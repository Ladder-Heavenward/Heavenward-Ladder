/* 5·math2 Can a Picture Do the Sum? (mathematics, rung 5: fractions and squares allowed). Techniques: part-bar, flow-band,
   plant-drawing, rate-shading, count-symbol. Numbers only from the page: 3/8 spent, 30 coins left, 6 a part, 48 in all; 3 for
   every 5, 24 more, 12 a part, 36 and 60; gas 100 = 15 + 85, 85 = 30 + 25 + 20 + 10; streams 200 + 800 = 1000 kg each hour;
   400 cats in 2,000 homes (20 for every 100), 150 in 300 (50); one dot for every 10 cats; four times the cats, side times 2,
   side times 4 makes 16. Other amounts are stated cases. All techniques linked. */
//@nl
const W_r05math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* part-bar: two bars a parts and b parts long, the longer holding n more: a part is n/(b − a), the shorter bar a of them */
nl('5·math2.pair',{cite:'the part-bar technique',mk:()=>pick([{a:3,b:5},{a:3,b:5},{a:2,b:3},{a:1,b:4},{a:4,b:7}]),
  say:(p,x,nm)=>'one person has '+p.a+' coins for every '+p.b+' another has, and the other has '+nm+' more; draw the two as part bars and give the coins the first has',
  f:(x,p)=>qpos(x)&&x.q===1?qm(qd(x,Q(p.b-p.a)),Q(p.a)):null,
  w:(x,p)=>W_r05math2(qm(qd(x,Q(p.b-p.a)),Q(p.a)),[['the other’s coins are given',qm(qd(x,Q(p.b-p.a)),Q(p.b))],['the difference is taken as one part',qm(x,Q(p.a))],['the difference is shared over the longer bar’s parts',qm(qd(x,Q(p.b)),Q(p.a))],['the size of one part is given',qd(x,Q(p.b-p.a))]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.b+' − '+p.a+') · '+p.a+' = '+r});
/* flow-band: a band splits into bands whose widths add to the width in, so a missing band is the width in less the rest */
nl('5·math2.band',{cite:'the flow-band technique',mk:()=>pick([{b:[30,25,20]},{b:[15,30]},{b:[30,25,10]},{b:[20,10]},{b:[25,20,10]}]),
  say:(p,x,nm)=>'a flow band '+nm+' units wide splits into bands of '+p.b.join(', ')+' units and one more whose width is not marked; give that band’s width',
  f:(x,p)=>{ const s=p.b.reduce((a,c)=>a+c,0); return qpos(x)&&x.p>s*x.q?qsub(x,Q(s)):null; },
  w:(x,p)=>{ const s=p.b.reduce((a,c)=>a+c,0); return W_r05math2(qsub(x,Q(s)),[['the marked bands are added up and given',s],['the width in is shared equally among the bands',qd(x,Q(p.b.length+1))],['one marked band is left out of the sum',qsub(x,Q(s-p.b[0]))],['the missing band is taken as the width in',x]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.b.join(' − ')+' = '+r});
/* rate-shading: a district's count over its homes, for every 100 homes */
nl('5·math2.rate',{cite:'the rate-shading technique',mk:()=>({h:pick([200,300,400,500,1000,2000])}),
  say:(p,x,nm)=>'a district has '+nm+' cats in '+p.h.toLocaleString('en-US')+' homes; a shaded map shades it by a rate: give the cats for every 100 homes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1?Q(100*n,p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05math2(Q(100*n,p.h),[['the plain count is shaded',n],['the homes are put over the cats',Q(p.h,n)],['the rate for each home is given',Q(n,p.h)],['the rate for every 1,000 homes is given',Q(1000*n,p.h)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.h+' · 100 = '+r});
/* count-symbol: a square symbol's side multiplied by s multiplies the count its area shows by s² */
nl('5·math2.square',{cite:'the count-symbol technique',mk:()=>({}),
  say:(p,x,nm)=>'a map shows each district’s count by a square whose area is the count, and one square’s side is '+nm+' times another’s; give how many times the count it shows',
  f:x=>qpos(x)&&x.p<=31&&x.q<=3&&!qe(x,Q(1))?qm(x,x):null,
  w:x=>W_r05math2(qm(x,x),[['the side is taken as the count',x],['the side is doubled, not squared',qm(x,Q(2))],['the side is cubed',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' = '+r});
sd('5·math2.amounts','5·math2','coins more, band widths, cats and sides',()=>pick([pick([24,12,30,60,18]),pick([100,85,90,120]),pick([150,400,60,80,250]),pick([2,3,4,Q(3,2)])]));
//@st
const V_r05math2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* part-bar: what is left after spending a/b of savings to the savings, the left part being b − a parts of b */
T('5·math2.left','5·math2','coins','coins','the part-bar technique',
  (q,c)=>{ const m=pk([[3,8],[3,8],[1,4],[2,5],[1,3],[5,8],[2,3]].filter(([a,b])=>{ const v=qm(q.v,Q(b,b-a)); return nice(v)&&v.q===1&&qf(q.v)<=20000; })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is what is left of someone’s savings after spending '+p.a+'/'+p.b+' of them on one thing; drawn as a bar of '+p.b+' equal parts, the left part is '+(p.b-p.a)+' of them: find the savings, in coins',
  (p,x)=>qm(x,Q(p.b,p.b-p.a)),
  (p,x)=>V_r05math2(qm(x,Q(p.b,p.b-p.a)),[[qm(x,Q(p.b,p.a)),'what is left is taken as the spent parts'],[qm(x,Q(p.b-p.a,p.b)),'the fraction left is taken of what is left'],[qa(x,qm(x,Q(p.a,p.b))),'the spent fraction is taken of what is left and added'],[qm(x,Q(p.a,p.b-p.a)),'the spent amount is given, not the savings']]));
/* plant-drawing: a stream of concentrate to the stream out of the tank, water added a parts to one, the tank balancing */
T('5·math2.tank','5·math2','kilograms an hour','kilograms an hour','the plant-drawing technique',
  (q,c)=>{ const a=pk([4,4,3,5,9].filter(a=>qf(q.v)*(a+1)<=60000&&q.v.p>0)); return a?{a}:null; },
  p=>'that is the stream of concentrate into a mixing tank, and the water stream into it is '+p.a+' times as heavy; the tank balances, what goes in coming out: find the stream of juice out of the tank, in kilograms an hour',
  (p,x)=>qm(x,Q(p.a+1)),
  (p,x)=>V_r05math2(qm(x,Q(p.a+1)),[[qm(x,Q(p.a)),'the water stream is given, not the stream out'],[x,'only the concentrate is taken to come out'],[qa(x,Q(p.a)),'the times is added as kilograms'],[qm(x,Q(p.a+2)),'the stream out is counted in again with the streams in']]));
SING['kilograms an hour']='kilogram an hour';
/* plant-drawing: a stream on the stream table to the kilograms it carries in a shift */
T('5·math2.shift','5·math2','kilograms an hour','kilograms','the plant-drawing technique',
  (q,c)=>{ const h=pk([8,8,6,10,12].filter(h=>qf(q.v)*h<=60000)); return h&&q.v.p>0?{h}:null; },
  p=>'that is one numbered stream on a plant’s stream table, and the plant runs a shift of '+p.h+' hours: find the kilograms the stream carries in the shift',
  (p,x)=>qm(x,Q(p.h)),
  (p,x)=>V_r05math2(qm(x,Q(p.h)),[[qd(x,Q(p.h)),'the stream is divided by the hours'],[qm(x,Q(24)),'a shift is taken as a whole day'],[qm(x,Q(p.h*60)),'the stream is read as kilograms a minute'],[qa(x,Q(p.h)),'the hours are added']]));
/* plant-drawing: kilograms to be mixed in a shift to the stream an hour that carries them */
T('5·math2.stream','5·math2','kilograms','kilograms an hour','the plant-drawing technique',
  (q,c)=>{ const h=pk([8,8,6,10,12].filter(h=>{ const v=qd(q.v,Q(h)); return nice(v)&&v.q<=2&&qf(v)>=1; })); return h?{h}:null; },
  p=>'that is the juice a plant must mix in a shift of '+p.h+' hours, at a steady rate: find the stream it puts on the stream table, in kilograms an hour',
  (p,x)=>qd(x,Q(p.h)),
  (p,x)=>V_r05math2(qd(x,Q(p.h)),[[qm(x,Q(p.h)),'the kilograms are multiplied by the hours'],[qd(x,Q(24)),'the stream is shared over a whole day'],[qd(x,Q(60*p.h)),'the stream is given a minute, not an hour'],[qd(Q(p.h),x),'the hours are divided by the kilograms']]));
//@src
S('5·math2.s_left','5·math2','coins','savings left after a buy',()=>{ const n=pk([15,20,30,40,45,60,90]), w=pk(WHO); return {v:Q(n),story:w+' buys something at '+AT()+' and counts what is left of the savings: '+n+' coins.'}; });
S('5·math2.s_conc','5·math2','kilograms an hour','a stream of concentrate',()=>{ const n=pk([100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow of fruit concentrate into a mixing tank at '+AT()+': '+n+' kilograms an hour.'}; });
