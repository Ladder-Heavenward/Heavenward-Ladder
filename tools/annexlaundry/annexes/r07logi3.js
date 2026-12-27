/* 7·logi3 How Much Is a Safeguard Worth? (logistics). Techniques: ranking, tree, yearly-loss, cost-over-loss, tilted-comparison.
   Numbers only from the page: scores 1 to 10, 8 · 2 · 7 = 112, 10 · 1 · 9 = 90; sensor 9 in 10, valve 4 in 5, losses 200, 2,000,
   20,000, expected loss 2,504; stock 80,000, a quarter lost, a flood once in 20 years, 1,000 a year, a raised shelf at 600 a year;
   frost loses 10,000, fleece 1,000 a night; tilt 3, harm 9,000, rail 15,000. Other scores, chances and sums are teaching cases.
   Money in coins, as 7·logi2 counts it. */
//@nl
const W3_r07logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||Math.abs(q.p)>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* ranking: the watch score is the product of how bad, how often and how hidden, each scored 1 to 10 */
nl('7·logi3.watch',{cite:'the ranking technique',mk:()=>({o:pick([2,3,4,5,6]),h:pick([2,3,4,5,6,7,8,9])}),
  say:(p,x,nm)=>'a way a machine part can fail is scored '+nm+' for how bad, '+p.o+' for how often and '+p.h+' for how hidden, each from 1 to 10: give its watch score',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n<=10?Q(n*p.o*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07logi3(Q(n*p.o*p.h),[['the three scores are added, not multiplied',n+p.o+p.h],['how hidden is left out',n*p.o],['how often is left out',n*p.h],['how bad is left out',p.o*p.h],['how often and how hidden are added, not multiplied',n*(p.o+p.h)],['the largest score is taken alone',Math.max(n,p.o,p.h)],['how hidden is read the wrong way round, as if a high score were the better end',n*p.o*(11-p.h)]]); },
  ln:(x,p,r)=>qs(x)+' · '+p.o+' · '+p.h+' = '+r});
/* cost-over-loss: the break-even chance is the cost of protecting over the loss it prevents */
nl('7·logi3.even',{cite:'the cost-over-loss technique',mk:()=>({}),
  say:(p,x,nm)=>'a frost on an uncovered crop loses '+nm+' times what covering it for a night costs, and covering saves all of it: give the chance of frost above which covering pays',
  f:x=>qpos(x)&&qlt(Q(2),x)?qi(x):null,
  w:x=>W3_r07logi3(qi(x),[['the loss is put over the cost',x],['cover only when frost is likelier than not',Q(1,2)],['the cost is put over the cost and the loss together',qi(qa(x,Q(1)))],['the cost is taken off the loss first',qlt(Q(2),x)?qi(qsub(x,Q(1))):null]]),
  ln:(x,p,r)=>'cost over loss = 1 ÷ '+qs(x)+' = '+r});
sd('7·logi3.counts','7·logi3','scores, and losses as times a night’s cost',()=>pick([2,3,4,5,6,8,10,12]));
//@st
const D3_r07logi3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* tree: a path's loss to chance times loss, the chance the product of the chances along the path */
T('7·logi3.path','7·logi3','coins','coins','the tree technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>50000) return null; const o=pk([[9,10,4,5,'wf'],[9,10,4,5,'f'],[4,5,3,4,'wf'],[4,5,3,4,'f'],[19,20,9,10,'wf'],[9,10,3,4,'ww'],[4,5,4,5,'ww'],[9,10,4,5,'ww']].filter(o=>nice(qm(q.v,ch_r07logi3(o))))); return o?{s:Q(o[0],o[1]),v:Q(o[2],o[3]),k:o[4]}:null; },
  p=>'that is the loss on one path when a pipe bursts, the path where '+(p.k==='ww'?'the leak sensor sounds and the shut-off valve it tells works':p.k==='wf'?'the leak sensor sounds but the shut-off valve it tells fails':'the leak sensor stays silent, so the valve is never told to shut')+'; the sensor works '+qs(p.s)+' of the time and the valve '+qs(p.v)+', and a path’s chance is the product of the chances along it: find chance times loss for that path, in coins',
  (p,x)=>qm(x,ch_r07logi3([p.s.p,p.s.q,p.v.p,p.v.q,p.k])),
  (p,x)=>{ const s=p.s, v=p.v, sn=qa(Q(1),qm(s,Q(-1))), vn=qa(Q(1),qm(v,Q(-1))), r=qm(x,ch_r07logi3([s.p,s.q,v.p,v.q,p.k]));
    return D3_r07logi3(r,p.k==='f'?[[qm(x,qm(sn,vn)),'the path is split at the valve, which is never told to act'],[qm(x,s),'the sensor’s chance of working is used'],[qm(qm(x,sn),v),'the valve’s working chance is multiplied in'],[x,'the loss is taken whole, as if the path were certain']]
      :p.k==='wf'?[[qm(x,s),'the valve’s chance is left out'],[qm(x,vn),'the sensor’s chance is left out'],[qm(qm(x,s),v),'the valve’s chance of working is used, not of failing'],[x,'the loss is taken whole, as if the path were certain']]
      :[[qm(x,s),'the valve’s chance is left out'],[qm(x,v),'the sensor’s chance is left out'],[qm(x,qa(s,v)),'the chances are added, not multiplied'],[x,'the loss is taken whole, as if the path were certain']]); });
function ch_r07logi3(o){ const s=Q(o[0],o[1]), v=Q(o[2],o[3]), sn=qa(Q(1),qm(s,Q(-1))), vn=qa(Q(1),qm(v,Q(-1))); return o[4]==='ww'?qm(s,v):o[4]==='wf'?qm(s,vn):sn; }
/* yearly-loss: a value to the expected yearly loss, value times share lost times yearly rate */
T('7·logi3.yearly','7·logi3','coins','coins','the yearly-loss technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>99999) return null; const o=pk([[1,4,20],[1,2,20],[1,10,10],[1,5,25],[1,4,10],[1,2,50],[3,4,20]].filter(([a,b,y])=>{ const v=qm(q.v,Q(a,b*y)); return nice(v)&&qf(v)>=1; })); return o?{sh:Q(o[0],o[1]),y:o[2]}:null; },
  p=>'that is the value of stock in a store, a flood would ruin '+qs(p.sh)+' of it, and floods come about once in '+p.y+' years; the loss of one event times the yearly rate is the expected yearly loss: find it in coins',
  (p,x)=>qd(qm(x,p.sh),Q(p.y)),
  (p,x)=>D3_r07logi3(qd(qm(x,p.sh),Q(p.y)),[[qm(x,p.sh),'the yearly rate is left out: the loss of one flood is given'],[qd(x,Q(p.y)),'the share lost is left out'],[qm(qm(x,p.sh),Q(p.y)),'the years between floods are multiplied in, not divided'],[qd(qm(x,qa(Q(1),qm(p.sh,Q(-1)))),Q(p.y)),'the share kept is used, not the share lost']]));
/* tilted-comparison: harm prevented, in money, to the most a measure may cost and still have to be taken */
T('7·logi3.tilt','7·logi3','coins','coins','the tilted-comparison technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>30000) return null; const t=pk([2,3,5,10].filter(t=>nice(qm(q.v,Q(t))))); return t?{t}:null; },
  p=>'that is the harm a safety measure prevents in a year, given in money, and the company tilts the comparison by '+p.t+' in favour of safety; the measure must be taken unless it costs more than the tilt times the harm prevented: find the most it may cost a year and still have to be taken, in coins',
  (p,x)=>qm(x,Q(p.t)),
  (p,x)=>D3_r07logi3(qm(x,Q(p.t)),[[x,'the tilt is left out: a plain comparison'],[qd(x,Q(p.t)),'the harm is divided by the tilt'],[qa(x,Q(p.t)),'the tilt is added, not multiplied']]));
//@src
S('7·logi3.s_stock','7·logi3','coins','stock kept by a river',()=>{ const n=pk([8000,20000,40000,60000,80000]), w=pk(WHO); return {v:Q(n),story:w+' keeps stock by a river at '+AT()+', worth '+n.toLocaleString('en-US')+' coins.'}; });
S('7·logi3.s_burst','7·logi3','coins','a burst pipe found in the morning',()=>{ const n=pk([2000,5000,10000,20000]), w=pk(WHO); return {v:Q(n),story:w+' prices what a burst pipe left running till morning would ruin at '+AT()+': '+n.toLocaleString('en-US')+' coins.'}; });
S('7·logi3.s_harm','7·logi3','coins','harm a safeguard prevents',()=>{ const n=pk([2000,3000,5000,9000,12000]), w=pk(WHO); return {v:Q(n),story:w+' prices the harm a guard rail would prevent at '+AT()+': '+n.toLocaleString('en-US')+' coins a year.'}; });
