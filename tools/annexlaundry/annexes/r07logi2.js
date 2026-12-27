/* 7·logi2 Which Choice Is Worth Most When the Future Is Unsure? (logistics). Techniques: known-chance, fold-back, knowing, survey, diagram.
   Numbers only from the page: the stall table (100, 30, −30; 50, 40, 15; 0, 30, 60), hot 3, mild 5, wet 2 in 10, totals 100, 105, 90;
   hall 250, field 500 dry 6 in 10, tent 100, call off −150; best-in-column 62 less 39 = 23; water 3 in 10, survey says wet over 8 in 10
   of wet plots and 2 in 10 of dry, 100 plots giving 24, 6, 14, 56. Other chances and payoffs are teaching cases. Money in coins.
   No link: the diagram technique redraws the tree as boxes, ovals and arrows; its numbers are the fold-back's again. */
//@nl
const W3_r07logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* known-chance: the every-column-alike rule is the expected value with a chance of a third each, the total over three */
nl('7·logi2.alike',{cite:'the known-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'a row of a choice table has three columns whose payoffs total '+nm+' coins, and each column is taken as equally likely: give the row’s expected value in coins',
  f:x=>qpos(x)?qd(x,Q(3)):null,
  w:x=>W3_r07logi2(qd(x,Q(3)),[['the total is given, not the expected value',x],['the total is halved, as if there were two columns',qd(x,Q(2))],['the total is multiplied by three',qm(x,Q(3))],['the total is shared among four, one too many columns',qd(x,Q(4))]]),
  ln:(x,p,r)=>'a third each: '+qs(x)+' ÷ 3 = '+r});
/* survey: count n plots through the survey; water on a in 10, and it says wet over b in 10 of plots with water */
nl('7·logi2.survey',{cite:'the survey technique',mk:()=>pick([{a:3,b:8},{a:2,b:9},{a:4,b:7},{a:5,b:8},{a:1,b:9}]),
  say:(p,x,nm)=>'a ground survey is counted through '+nm+' plots; records give water on '+p.a+' plots in 10, the survey says “wet” over '+p.b+' in 10 of plots that have water and over 2 in 10 of plots that do not: give how many plots have water and are called “wet”',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<10||n%10||(n*p.a*p.b)%100) return null; return Q(n*p.a*p.b/100); },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07logi2(Q(n*p.a*p.b/100),[['the survey’s hits are left out: every plot with water is counted',n*p.a/10],['the records are left out: the hit rate is taken over every plot',n*p.b/10],['every plot the survey calls “wet” is counted, with water or not',(n*(p.a*p.b+(10-p.a)*2))/100],['the plots with water it misses are counted',n*p.a*(10-p.b)/100]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.a+'/10 · '+p.b+'/10 = '+r});
sd('7·logi2.counts','7·logi2','totals of coins and counts of plots',()=>pick([90,100,105,150,200,300,500]));
//@st
const D3_r07logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* fold-back: what a booking clears if dry, to its expected value; if wet, the tent is chosen on the day, a square folded first */
T('7·logi2.fold','7·logi2','coins','coins','the fold-back technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const o=pk([[6,100,150],[7,100,150],[3,100,150],[8,100,200],[4,200,100],[6,50,200]].filter(([a,t])=>qf(q.v)>t&&nice(qa(qm(q.v,Q(a,10)),Q(t*(10-a),10))))); return o?{a:o[0],t:o[1],L:o[2]}:null; },
  p=>'that is what a booking clears if the day is dry, and a dry day comes '+p.a+' times in 10; if it is wet, the choice on the day is between calling off, losing '+p.L+' coins, and hiring a tent, clearing '+p.t+' coins; fold the tree back, best at a choice and expected value at a chance: find the booking’s value in coins',
  (p,x)=>qa(qm(x,Q(p.a,10)),Q(p.t*(10-p.a),10)),
  (p,x)=>D3_r07logi2(qa(qm(x,Q(p.a,10)),Q(p.t*(10-p.a),10)),[[qa(qm(x,Q(p.a,10)),Q(-p.L*(10-p.a),10)),'the tent is forgotten, so the wet day loses'],[qa(qm(x,Q(p.a,10)),Q((p.t-p.L)*(10-p.a),20)),'the wet choice is averaged, not the best taken'],[qd(qa(x,Q(p.t)),Q(2)),'dry and wet are taken as equally likely'],[qm(x,Q(p.a,10)),'the wet branch is left out']]));
/* knowing: expected value with the answer known first, less the best choice now, is the worth of knowing */
T('7·logi2.know','7·logi2','coins','coins','the knowing technique',
  (q,c)=>{ if(!(q.v.p>0)||q.v.q!==1||q.v.p<20||q.v.p>20000) return null; const k=pk([Q(1,3),Q(2,3),Q(3,4),Q(3,5),Q(4,5),Q(5,8)].filter(k=>{ const e=qm(q.v,k); return e.q===1; })); return k?{E:qm(q.v,k)}:null; },
  p=>'that is the expected value of choosing after the answer is known, taking each column’s best row, and the best row chosen now has an expected value of '+p.E.p.toLocaleString('en-US')+' coins: find the most any information about the unknown can be worth, in coins',
  (p,x)=>qa(x,qm(p.E,Q(-1))),
  (p,x)=>D3_r07logi2(qa(x,qm(p.E,Q(-1))),[[x,'the best choice made now is not taken off'],[qa(x,p.E),'the best choice now is added'],[p.E,'the best choice now is given as the worth'],[qd(qa(x,p.E),Q(2)),'the two are averaged']]),{par:1});
//@src
S('7·logi2.s_dry','7·logi2','coins','what an outdoor booking clears in fine weather',()=>{ const n=pk([300,400,500,600,800,1000]), w=pk(WHO); return {v:Q(n),story:w+' prices an open-air show at '+AT()+': on a dry day it clears '+n+' coins.'}; });
