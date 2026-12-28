/* 9·stat4 How Do You Boil Many Readings Down to One Score? (statistics, rung 9). Techniques: middle-multiple, dilution, fixed-scale,
   worst-part, form, sum-score, league-table, ledger, record.
   Numbers only from the page: a median of 30, Evita's 75 is 2.5 times; about 16 points a part per million; raw lines 47 and 54 to
   fixed 63 and 72 out of 90; ten sections scored 0 to 5, nine answered adding to 18, 40%; age plus burned share plus 17 for smoke;
   weights 0.5 and 0.6 with 0.4; a soil store of 100 mm; March mean 60 mm with a spread of 20 mm. Other medians, lines, forms, ages,
   scores, days and records are made-up cases. No new units.
   The only amount with a real unit a station can carry is the soil store in millimetres (the ledger link); the readings in lab units,
   parts per million and marks are number links.
   No link: the worst-part technique's table points are decimals (9.1 to 35.4) that give no exact sub-score, and taking the larger of
   two sub-scores alone would hand back the input. */
//@nl
const W_r09stat4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* middle-multiple: a reading over its own lab's median for the week */
nl('9·stat4.mid',{cite:'the middle-multiple technique',mk:()=>({m:pick([20,24,30,40,45,50])}),
  say:(p,x,nm)=>'a lab’s reading is '+nm+' in its own units, and the median of its readings that week is '+p.m+'; give the reading as a multiple of the median',
  f:(x,p)=>qpos(x)?qd(x,Q(p.m)):null,
  w:(x,p)=>W_r09stat4(qd(x,Q(p.m)),[['the median is divided by the reading',qd(Q(p.m),x)],['the median is taken off the reading',qsub(x,Q(p.m))],['the reading is multiplied by the median',qm(x,Q(p.m))]]),
  ln:(x,p,r)=>'multiple = '+qs(x)+' ÷ '+p.m+' = '+r});
/* dilution: parts per million of the burning chemical to heat points, about 16 points each */
nl('9·stat4.heat',{cite:'the dilution technique',mk:()=>({}),
  say:(p,x,nm)=>'a chilli’s burning chemical is measured at '+nm+' parts per million, and about 16 points of the old dilution scale go to each part per million; give its heat score in points',
  f:x=>qpos(x)?qm(x,Q(16)):null,
  w:x=>W_r09stat4(qm(x,Q(16)),[['the parts per million are divided by 16',qd(x,Q(16))],['16 is added, not multiplied',qa(x,Q(16))],['the parts per million are taken as the score',x]]),
  ln:(x,p,r)=>'score = '+qs(x)+' × 16 = '+r});
/* fixed-scale: a raw mark (out of 72) between a year's B and A lines, mapped by the straight piece onto the fixed 63 to 72;
   the lines are placed round the mark: B = mark − o, A = B + g */
nl('9·stat4.scale',{cite:'the fixed-scale technique',mk:()=>{ const g=pick([6,7,9,12]); return {g,o:rint(1,g-1)}; },
  say:(p,x,nm)=>{ const b=wh(x)-p.o; return 'a raw mark of '+nm+' out of 72 lies between a year’s B line at raw '+b+' and A line at raw '+(b+p.g)+', which a board maps to 63 and 72 on its fixed scale out of 90; give the fixed mark on the straight piece between'; },
  f:(x,p)=>{ const n=wh(x); return n>0&&n-p.o>=10&&n-p.o+p.g<=72?qa(Q(63),qm(Q(9,p.g),Q(p.o))):null; },
  w:(x,p)=>{ const s=Q(9,p.g); return W_r09stat4(qa(Q(63),qm(s,Q(p.o))),[['the raw mark is scaled straight from 72 to 90',qm(x,Q(90,72))],['the step is turned upside down',qa(Q(63),qm(qi(s),Q(p.o)))],['the step is left out, one raw mark taken as one fixed mark',Q(63+p.o)],['the piece is started from the A line',qa(Q(72),qm(s,Q(p.o)))]]); },
  ln:(x,p,r)=>'63 + 9/'+p.g+' × ('+qs(x)+' − '+(wh(x)-p.o)+') = '+r});
/* form: the item scores add to x over k answered sections of 0 to 5: x ÷ 5k × 100 */
nl('9·stat4.form',{cite:'the form technique',mk:()=>({k:pick([6,7,8,9])}),
  say:(p,x,nm)=>'a form has ten sections scored 0 to 5; '+p.k+' are answered, the rest left blank, and the answers add to '+nm+'; give the score as a percentage',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=5*p.k?qd(Q(20*n),Q(p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r09stat4(qd(Q(20*n),Q(p.k)),[['the blanks are counted as no trouble, out of 50',Q(2*n)],['the five a section is left out',qd(Q(100*n),Q(p.k))],['the times 100 is left off',qd(x,Q(5*p.k))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.k+' × 5) × 100 = '+r});
/* sum-score: age plus the share of skin burned, plus 17 for smoke in the lungs */
nl('9·stat4.burn',{cite:'the sum-score technique',mk:()=>({b:pick([10,15,20,25,30,40]),s:pick([true,false])}),
  say:(p,x,nm)=>'a person aged '+nm+' years has '+p.b+'% of the skin burned'+(p.s?' and smoke in the lungs, which adds 17':' and no smoke in the lungs')+'; give the burn score',
  f:(x,p)=>{ const n=wh(x); return n>0&&n<=110?Q(n+p.b+(p.s?17:0)):null; },
  w:(x,p)=>{ const n=wh(x), r=n+p.b+(p.s?17:0); return W_r09stat4(Q(r),[[p.s?'the smoke is left out':'17 is added for smoke that is not there',p.s?r-17:r+17],['the share burned is left out',r-p.b],['the age is left out',r-n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.b+(p.s?' + 17':'')+' = '+r});
/* league-table: a weighted sum of two standard scores, teaching x and research r, weights adding to 1 */
nl('9·stat4.league',{cite:'the league-table technique',mk:()=>({r:pick([Q(1,5),Q(2,5),Q(4,5),Q(1)]),w:pick([[Q(1,2),Q(1,2)],[Q(3,5),Q(2,5)],[Q(2,5),Q(3,5)]])}),
  say:(p,x,nm)=>'a school’s standard score is '+nm+' for teaching and '+qs(p.r)+' for research, and a table weights them '+qs(p.w[0])+' and '+qs(p.w[1])+'; give its total',
  f:(x,p)=>qpos(x)&&qlt(x,Q(10))?qa(qm(x,p.w[0]),qm(p.r,p.w[1])):null,
  w:(x,p)=>W_r09stat4(qa(qm(x,p.w[0]),qm(p.r,p.w[1])),[['the weights are swapped',qa(qm(x,p.w[1]),qm(p.r,p.w[0]))],['the scores are added with no weights',qa(x,p.r)],['only the teaching is weighted',qa(qm(x,p.w[0]),p.r)],['the research is left out',qm(x,p.w[0])]]),
  ln:(x,p,r)=>qs(p.w[0])+' × '+qs(x)+' + '+qs(p.w[1])+' × '+qs(p.r)+' = '+r});
/* record: a dry period's rain as spreads below the mean for the same period of the year */
nl('9·stat4.dry',{cite:'the record technique',mk:()=>pick([{m:60,s:20},{m:80,s:20},{m:50,s:10},{m:90,s:30},{m:40,s:8}]),
  say:(p,x,nm)=>'this month had '+nm+' mm of rain, and the same month over many years has a mean of '+p.m+' mm with a spread of '+p.s+' mm; give how many spreads below the mean it lies',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.m))?qd(qsub(Q(p.m),x),Q(p.s)):null,
  w:(x,p)=>W_r09stat4(qd(qsub(Q(p.m),x),Q(p.s)),[['the rain is divided by the spread, not its gap from the mean',qd(x,Q(p.s))],['the gap is given in mm, not in spreads',qsub(Q(p.m),x)],['the gap is divided by the mean',qd(qsub(Q(p.m),x),Q(p.m))]]),
  ln:(x,p,r)=>'('+p.m+' − '+qs(x)+') ÷ '+p.s+' = '+r});
sd('9·stat4.readings','9·stat4','readings, marks, ages and rainfall',()=>pick([pick([45,60,75,90]),pick([47,49,50,52,54]),pick([12,18,24,30]),pick([30,40,25,20])]));
//@st
const F_r09stat4=a=>a.p/a.q;
const V_r09stat4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q<1||v.q>12||F_r09stat4(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* ledger: a soil store in mm to the next day's, plus rain, less use, held at no more than full (100 mm) */
T('9·stat4.ledger','9·stat4','millimetres','millimetres','the ledger technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r09stat4(q.v)>100) return null; const cs=[[0,6],[0,8],[25,4],[10,5],[2,7],[30,6]].filter(([r,u])=>F_r09stat4(q.v)+r-u>0&&F_r09stat4(q.v)+r-u!==F_r09stat4(q.v)); const k=pk(cs); return k?{r:k[0],u:k[1]}:null; },
  p=>'that is the water held in a soil store that can hold 100 mm; the day brings '+p.r+' mm of rain and the sun and plants take '+p.u+' mm, and the store is never more than full: find the store at the end of the day in millimetres',
  (p,x)=>{ const v=qa(x,Q(p.r-p.u)); return F_r09stat4(v)>100?Q(100):v; },
  (p,x)=>{ const v=qa(x,Q(p.r-p.u)), r=F_r09stat4(v)>100?Q(100):v; return V_r09stat4(r,[[v,'the store is not held at full'],[qa(x,Q(p.r+p.u)),'the use is added, not taken away'],[qa(x,Q(-p.u)),'the rain is left out'],[qa(Q(100),qn(r)),'the drought score, how far below full, is given instead']]); },{par:1});
//@src
S('9·stat4.s_soil','9·stat4','millimetres','a soil store',()=>{ const n=pk([60,75,80,87,92,100]), w=pk(WHO); return {v:Q(n),story:w+' keeps a running ledger of the soil on a farm near '+AT()+': this morning it holds '+n+' mm of water.'}; });
