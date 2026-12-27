/* 6·stat5 How Do You Put a Number on a Small Risk? (risk and reliability). Techniques: word-scale, size-class, millionth,
   life half-hour, years-cut-short, many-chances. Numbers only from the page: a scuba dive about 5 millionths, a skydive about 8 to 10,
   a marathon about 7, an ordinary day about 1; a life half-hour is 30 minutes; about 1 lost a day for each 5 kg overweight or each two
   cigarettes, about 2 gained a day by a 20-minute walk; reference age 75 (65 and 70 are cases, as the page says a report picks it);
   a one-in-a-million coincidence a person a day in a town of 100,000. Cigarette counts, weights and town sizes beyond those are cases.
   New units: millionths of a chance of dying (the page's own unit for small risks; no live unit means it), led out to people by
   the many-chances link; life half-hours (the page's unit for habits), led out to minutes.
   No link: the word-scale technique turns a chance word into a range of percents, not one amount into another. */
//@nl
const W3_r06stat5=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isFinite(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r06stat5=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* size-class: a chance of 1 in N has its first non-zero digit at the place of the number of digits of N − 1 */
nl('6·stat5.class',{cite:'the size-class technique',mk:()=>({}),
  say:(p,x,nm)=>'a chance is 1 in '+nm+'; give its size class, the number of places its first non-zero digit sits after the point',
  f:x=>{ const N=wh(x); return N>=2&&N<=99999?Q(String(N-1).length):null; },
  w:x=>{ const N=wh(x), r=String(N-1).length, d=String(N).length, z=(String(N).match(/0/g)||[]).length; return W3_r06stat5(Q(r),[['the digits of the number are counted, so a power of ten is put a class too low',d],['the zeros after the point are counted, not the place of the first digit',r-1],['the zeros of the number are counted',z],['one place too many is counted',r+1]]); },
  ln:(x,p,r)=>'1 ÷ '+qs(x)+': first non-zero digit at place '+r});
/* many-chances: a one-in-a-million chance for each of a town's people each day, over d days */
nl('6·stat5.many',{cite:'the many-chances technique',mk:()=>pick([{w:'a hundred thousand',k:Q(1,10)},{w:'two hundred thousand',k:Q(1,5)},{w:'half a million',k:Q(1,2)}]),
  say:(p,x,nm)=>'a coincidence has a chance of one in a million for one person on one day, and a town has '+p.w+' people; give how many times to expect it over '+nm+' days',
  f:(x,p)=>{ const d=wh(x); return d>=2&&d<=999?OK_r06stat5(qm(x,p.k)):null; },
  w:(x,p)=>W3_r06stat5(qm(x,p.k),[['the chance is taken to come once a day whatever the town',x],['the people are divided by a hundred thousand, not a million',qm(x,qm(p.k,Q(10)))],['the town is divided into a million, not the chance multiplied',qd(x,qm(p.k,Q(100)))],['the days are left out',p.k]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' a day = '+r});
sd('6·stat5.counts','6·stat5','chances one in so many, and counts of days',()=>pick([pick([6,36,100,200,1024,5000,20000]),pick([10,20,30,60,365])]));
//@st
const V3_r06stat5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['millionths of a chance of dying']='millionth of a chance of dying';
SING['life half-hours']='life half-hour';
/* millionth: the days of a plan, each about 1 millionth, plus the millionths of its outings */
T('6·stat5.plan','6·stat5','days','millionths of a chance of dying','the millionth technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>365) return null; const a=pk([['scuba dive','scuba dives',5],['skydive','skydives',8],['marathon','marathons',7]]), n=pk([1,2,3]); return {a:n===1?'one '+a[0]:n+' '+a[1],r:a[2],n}; },
  p=>'that is how many days a plan lasts, each ordinary day carrying about 1 millionth of a chance of dying from outside causes, and on those days it takes in '+p.a+' at about '+p.r+' millionths each'+': find the plan’s risk in millionths',
  (p,x)=>qa(x,Q(p.n*p.r)),
  (p,x)=>V3_r06stat5(qa(x,Q(p.n*p.r)),[[Q(p.n*p.r),'the ordinary days are left out'],[qm(x,Q(p.r)),'the outing’s risk is counted on every day'],[qa(x,Q(p.r)),'only one outing is counted'],[qa(qm(x,Q(2)),Q(p.n*p.r)),'each day is counted twice, as if a day were 2 millionths']]),{par:1});
/* many-chances: a risk in millionths taken by each of a large crowd: the deaths to expect */
T('6·stat5.deaths','6·stat5','millionths of a chance of dying','people','the many-chances technique',
  (q,c0)=>{ const c=pk([['a hundred thousand',Q(1,10)],['two hundred thousand',Q(1,5)],['half a million',Q(1,2)]].filter(c=>nice(qm(q.v,c[1]))&&!qe(qm(q.v,c[1]),Q(1))&&qf(q.v)<=5000)); return c?{w:c[0],k:c[1]}:null; },
  p=>'that is the risk one person takes, and '+p.w+' people each take it; the deaths to expect are the chance on one try times the tries: find how many deaths to expect, in people',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r06stat5(qm(x,p.k),[[x,'the millionths are read as the deaths'],[qd(x,p.k),'the crowd is divided into a million, not multiplied by the chance'],[qm(x,qm(p.k,Q(10))),'a million is taken as a hundred thousand'],[qm(x,qd(p.k,Q(10))),'a million is taken as ten million']]));
/* life half-hour: days of a habit to the life half-hours it takes or gives */
T('6·stat5.habit','6·stat5','days','life half-hours','the life half-hour technique',
  q=>{ if(q.v.q!==1||q.v.p<1||q.v.p>5000) return null; const h=pk([['smoking ten cigarettes a day',5,'lost'],['smoking twenty cigarettes a day',10,'lost'],['being 10 kg over a healthy weight',2,'lost'],['being 15 kg over a healthy weight',3,'lost'],['a brisk 20-minute walk every day',2,'gained']]); return {h:h[0],r:h[1],s:h[2]}; },
  p=>'that is how many days a habit is kept, '+p.h+', and the rule of thumb is about 1 life half-hour lost a day for each two cigarettes or each 5 kg overweight, and about 2 gained a day by the first 20 minutes of brisk walking: find the life half-hours '+p.s,
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V3_r06stat5(qm(x,Q(p.r)),[[x,'the habit is taken as one life half-hour a day, whatever its size'],[qm(x,Q(p.r*30)),'the minutes are given, not the half-hours'],[qm(x,Q(p.r*2)),'each half-hour is counted as two, as if it were an hour'],[qd(x,Q(p.r)),'the days are divided by the rate']]));
/* life half-hour: life half-hours to minutes */
T('6·stat5.mins','6·stat5','life half-hours','minutes','the life half-hour technique',
  q=>qf(q.v)<=3000&&nice(qm(q.v,Q(30)))?{}:null,
  ()=>'that many life half-hours are thirty minutes of expected life each: find the expected life in minutes',
  (p,x)=>qm(x,Q(30)),
  (p,x)=>V3_r06stat5(qm(x,Q(30)),[[qm(x,Q(60)),'each half-hour is taken as an hour'],[qd(x,Q(2)),'the half-hours are halved into hours, not turned into minutes'],[qm(x,Q(15)),'each is taken as a quarter of an hour']]));
/* years-cut-short: an age at death to the years cut short below a reference age */
T('6·stat5.short','6·stat5','years','years','the years-cut-short technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1) return null; const R=pk([65,70,75].filter(R=>q.v.p<R)); return R?{R}:null; },
  p=>'that is the age at which a person died, and a report counts years cut short against a reference age of '+p.R+', none for anyone older: find the years cut short by this death',
  (p,x)=>Q(p.R-x.p),
  (p,x)=>V3_r06stat5(Q(p.R-x.p),[[x,'the age at death is taken as the years cut short'],[Q(p.R),'the reference age is counted for every death'],[Q(p.R-x.p+1),'both ends are counted, as in counting birthdays'],[Q(p.R+x.p),'the age is added to the reference age']]),{par:1});
//@src
S('6·stat5.s_trip','6·stat5','days','a trip away',()=>{ const n=pk([2,3,4,7,10,14]), w=pk(WHO); return {v:Q(n),story:w+' plans a trip away from '+AT()+': it lasts '+n+' days.'}; });
S('6·stat5.s_age','6·stat5','years','an age at death in a town report',()=>{ const n=pk([19,24,30,45,52,60,68,72]), w=pk(WHO); return {v:Q(n),story:w+' reads a town report at '+AT()+': one road death was of a person aged '+n+' years.'}; });
S('6·stat5.s_plan','6·stat5','millionths of a chance of dying','a weekend’s risks added up',()=>{ const n=pk([10,12,14,20,24,30]), w=pk(WHO); return {v:Q(n),story:w+' adds up the risks of a weekend of outings from '+AT()+': about '+n+' millionths of a chance of dying.'}; });
