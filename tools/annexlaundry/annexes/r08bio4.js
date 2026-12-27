/* 8·bio4 How Much of Each Is in the Mix? (biology, rung 8). Techniques: breath, density, source, label, film, belonging.
   Numbers only from the page: breath ratio 1.0 for sugar and 0.7 for fat; fat 0.90 and lean 1.10 kg a litre; gene shares 0.9 and 0.1
   (west, east), 0.2 and 0.6; route A half its product with two tags, route B a tenth; card 80 and 20, film over it 60 and 24.
   Other gene shares and cards are made-up cases, said as cases.
   No link: the belonging technique says what the eye groups a patch with, not an amount; the breath’s energy sum needs kilocalories,
   which the web does not carry. */
//@nl
const W3_r08bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* breath: the share of oxygen going to fat, (1 − ratio) ÷ 0.3 */
nl('8·bio4.fat',{cite:'the breath technique',mk:()=>({o:pick([20,30,40,50,60])}),
  say:(p,x,nm)=>'a body burning only sugar and fat uses '+p.o+' units of oxygen a minute and makes '+nm+' units of carbon dioxide, and sugar makes 1.0 of carbon dioxide for each oxygen, fat 0.7; give the share of its oxygen that burns fat',
  f:(x,p)=>{ const R=qd(x,Q(p.o)); return qlt(Q(7,10),R)&&qlt(R,Q(1))?qd(qsub(Q(1),R),Q(3,10)):null; },
  w:(x,p)=>{ x=qd(x,Q(p.o)); return W3_r08bio4(qd(qsub(Q(1),x),Q(3,10)),[['the breath ratio is taken as the fat share',x],['the sugar’s share is given',qd(qsub(x,Q(7,10)),Q(3,10))],['the gap from 1.0 is not divided by 0.3',qsub(Q(1),x)],['the gap is divided by fat’s 0.7, not by 0.3',qd(qsub(Q(1),x),Q(7,10))]]); },
  ln:(x,p,r)=>'ratio = '+qs(x)+' ÷ '+p.o+' = '+qs(qd(x,Q(p.o)))+'; (1 − '+qs(qd(x,Q(p.o)))+') ÷ 0.3 = '+r});
/* source: the share from the first source, where the mixed value sits between the two sources’ values */
nl('8·bio4.source',{cite:'the source technique',mk:()=>pick([{a:90,b:10},{a:20,b:60},{a:70,b:30},{a:60,b:20},{a:40,b:10},{a:50,b:20}]),
  say:(p,x,nm)=>'a gene form is carried by '+p.a+' in 100 of one source herd, '+p.b+' in 100 of the other, and '+nm+' in 100 of the mixed herd; give the share of the mixed herd’s genes from the first source',
  f:(x,p)=>{ const lo=Math.min(p.a,p.b), hi=Math.max(p.a,p.b); return qlt(Q(lo),x)&&qlt(x,Q(hi))?qd(qsub(x,Q(p.b)),Q(p.a-p.b)):null; },
  w:(x,p)=>{ const a=Q(p.a), b=Q(p.b); return W3_r08bio4(qd(qsub(x,b),qsub(a,b)),[['the mixed herd’s share is taken as the answer',qd(x,Q(100))],['the distance is not divided by the whole stretch',qd(qsub(x,b),Q(100))],['the share from the second source is given',qd(qsub(p.a,x),qsub(p.a,p.b))],['the distance is set over the first source’s value, not the whole distance',qd(qsub(x,p.b),p.a)],['the whole stretch is set over the distance',qd(qsub(a,b),qsub(x,b))]]); },
  ln:(x,p,r)=>'('+qs(x)+' − '+p.b+') ÷ ('+p.a+' − '+p.b+') = '+r});
/* label: the share of a flow by route B, from the share of the product carrying two tags */
nl('8·bio4.route',{cite:'the label technique',mk:()=>({n:pick([100,50,20,10])}),
  say:(p,x,nm)=>'a product is made by two routes, route A giving two tags to half its product and route B to a tenth, and '+nm+' in every '+p.n+' of the product carry two tags; give the share of the flow by route B',
  f:(x,p)=>{ x=qd(x,Q(p.n)); return qlt(Q(1,10),x)&&qlt(x,Q(1,2))?qd(qsub(Q(1,2),x),Q(2,5)):null; },
  w:(x,p)=>{ x=qd(x,Q(p.n)); return W3_r08bio4(qd(qsub(Q(1,2),x),Q(2,5)),[['the share by route A is given',qd(qsub(x,Q(1,10)),Q(2,5))],['the gap is not divided by 0.4',qsub(Q(1,2),x)],['the two-tag share is taken as the answer',x],['the gap is divided by a half, not by 0.4',qd(qsub(Q(1,2),x),Q(1,2))]]); },
  ln:(x,p,r)=>'(0.5 − '+qs(x)+' ÷ '+p.n+') ÷ 0.4 = '+r});
/* film: clearness is the difference through the film over the difference without it */
nl('8·bio4.film',{cite:'the film technique',mk:()=>pick([{a:80,b:20,q:24},{a:90,b:30,q:36},{a:70,b:10,q:22},{a:92,b:80,q:84},{a:62,b:50,q:53},{a:42,b:30,q:33},{a:24,b:12,q:15},{a:30,b:18,q:20}]),
  say:(p,x,nm)=>'a card’s light side sends back '+p.a+' parts in 100 and its dark side '+p.b+'; through a tinted film the light side reads '+nm+' and the dark side '+p.q+'; give the film’s clearness',
  f:(x,p)=>{ const c=qd(qsub(x,Q(p.q)),Q(p.a-p.b)); return c.p>0&&qlt(c,Q(1))?c:null; },
  w:(x,p)=>W3_r08bio4(qd(qsub(x,Q(p.q)),Q(p.a-p.b)),[['the reading is set over the card alone, forgetting the film’s own grey',qd(x,Q(p.a))],['the difference through the film is set over the light side alone',qd(qsub(x,Q(p.q)),Q(p.a))],['the differences are set the wrong way up',qd(Q(p.a-p.b),qsub(x,Q(p.q)))],['the difference through the film is read as parts in 100',qd(qsub(x,Q(p.q)),Q(100))],['the dark side’s reading is set over the card’s dark side',Q(p.q,p.b)]]),
  ln:(x,p,r)=>'c = ('+qs(x)+' − '+p.q+') ÷ ('+p.a+' − '+p.b+') = '+r});
sd('8·bio4.shares','8·bio4','breath ratios, gene shares and readings',()=>pick([pick([24,25,34,35,45,51]),pick([22,26,30,34,42,46]),pick([40,48,50,60,66])]));
//@st
/* density: kilograms of fat or lean to litres, each part’s volume its mass over its density; the part rides as q.sub */
T('8·bio4.vol','8·bio4','kilograms','litres','the density technique',
  (q,c)=>{ const P=[['fat',Q(9,10),'0.90'],['lean tissue',Q(11,10),'1.10']]; const m=q.sub?P.find(a=>a[0]===q.sub):pk(P.filter(a=>nice(qd(q.v,a[1])))); if(!m||!(qf(q.v)>0&&qf(q.v)<=500)) return null; return nice(qd(q.v,m[1]))?{sub:m[0],k:m[1],s:m[2],o:m[0]==='fat'?Q(11,10):Q(9,10),dealt:!q.sub}:null; },
  p=>(p.dealt?'the kilograms are of '+p.sub+' in a body; ':'')+p.sub+' weighs '+p.s+' kg a litre, and volumes add where densities do not: find its volume in litres',
  (p,x)=>qd(x,p.k),
  (p,x)=>[[qm(x,p.k),'the mass is multiplied by the density'],[x,'a kilogram is taken as a litre, as for water'],[qd(x,p.o),'the other part’s density is used']]);
//@src
S('8·bio4.s_fat','8·bio4','kilograms','fat in a body',()=>{ const m=pk([['fat',9],['fat',18],['fat',27],['lean tissue',44],['lean tissue',55],['lean tissue',66]]), n=m[1], s=m[0], w=pk(WHO); return {v:Q(n),sub:s,story:w+' reads from a body scan at '+AT()+' that a body carries '+n+' kilograms of '+s+'.'}; });
