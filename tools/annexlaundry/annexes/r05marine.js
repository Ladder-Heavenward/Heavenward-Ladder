/* 5·marine How Do Boats of Different Speeds Race Fairly? (boats and ships, rung 5: fractions allowed). Techniques: factor,
   allowance, two-rules, speed-table. Numbers only from the page: a course of 10 nautical miles; 100 and 120 minutes, factor 1.2 = 6/5;
   allowance 120 seconds a mile, 1,200 s = 20 min; light day 200 and 236 minutes, strong day 75 and 91; the factor gap 200 · 1.2 − 200
   = 40, 75 · 1.2 − 75 = 15; speed table: light 1200 and 1440, moderate 600 and 720, strong 450 and 600 seconds a mile (factor 4/3,
   allowance 150); a mile at 6 knots takes 3600 ÷ 6 = 600 seconds. Other course lengths and times are stated cases.
   All techniques linked. */
//@st
const V_r05marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const FAC_r05marine=[[Q(6,5),'1.2'],[Q(4,3),'4/3']];
/* factor: elapsed time to corrected time, multiplied by the boat's time factor */
T('5·marine.factor','5·marine','minutes','minutes','the factor technique',
  (q,c)=>{ const m=pk(FAC_r05marine.filter(m=>{ const v=qm(q.v,m[0]); return nice(v)&&v.q<=5&&qf(q.v)>=20&&qf(q.v)<=600; })); return m?{k:m[0],s:m[1]}:null; },
  p=>'that is a yacht’s elapsed time round a handicap course, from the start to the finish, and its time factor is '+p.s+': find its corrected time in minutes, the time the smallest of which wins',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r05marine(qm(x,p.k),[[qd(x,p.k),'the elapsed time is divided by the factor'],[qa(x,p.k),'the factor is added to the time'],[x,'the elapsed time is taken as the result, as if first across the line won'],[qm(x,qa(p.k,Q(-1))),'only the gap the factor adds is given']]));
/* allowance: an allowance in seconds a mile to the minutes it takes off over a course */
T('5·marine.allow','5·marine','seconds','minutes','the allowance technique',
  (q,c)=>{ const n=pk([10,10,12,6,15,8,20].filter(n=>{ const v=qm(q.v,Q(n,60)); return nice(v)&&v.q<=4&&qf(q.v)<=600; })); return n?{n}:null; },
  p=>'that is a slow boat’s allowance for each nautical mile of a handicap course, and the course is '+p.n+' nautical miles long; the elapsed times are in minutes: find the minutes taken off its elapsed time',
  (p,x)=>qm(x,Q(p.n,60)),
  (p,x)=>V_r05marine(qm(x,Q(p.n,60)),[[qm(x,Q(p.n)),'the seconds are not changed to minutes'],[qm(x,Q(p.n,3600)),'the seconds are changed as if to hours'],[qd(x,Q(60)),'the allowance is taken once, not for every mile'],[qm(x,Q(60*p.n)),'the seconds are multiplied by 60, not divided']]));
/* allowance: the course length to the minutes taken off, at an allowance per mile */
T('5·marine.course','5·marine','nautical miles','minutes','the allowance technique',
  (q,c)=>{ const s=pk([120,150,240,60,90].filter(s=>{ const v=qm(q.v,Q(s,60)); return nice(v)&&qf(q.v)<=200; })); return s?{s}:null; },
  p=>'that is the length of a handicap course, and a slow boat’s allowance is '+p.s+' seconds a nautical mile: find the minutes its allowance takes off its elapsed time',
  (p,x)=>qm(x,Q(p.s,60)),
  (p,x)=>V_r05marine(qm(x,Q(p.s,60)),[[qm(x,Q(p.s)),'the seconds are not changed to minutes'],[qd(x,Q(p.s,60)),'the miles are divided by the allowance'],[Q(p.s,60),'the allowance is taken for one mile only'],[qm(x,Q(p.s,3600)),'the seconds are changed as if to hours']]));
/* two-rules: an elapsed time to the minutes the factor rule gives the slower boat, which grows with the time */
T('5·marine.gap','5·marine','minutes','minutes','the two-rules technique',
  (q,c)=>{ const m=pk(FAC_r05marine.filter(m=>{ const v=qm(q.v,qa(m[0],Q(-1))); return nice(v)&&v.q<=3&&qf(q.v)>=30&&qf(q.v)<=600; })); return m?{k:m[0],s:m[1]}:null; },
  p=>'that is the faster yacht’s elapsed time on one day, and its time factor is '+p.s+' while the slower boat’s is 1: find how many minutes the factor rule lets the slower boat take beyond the faster one’s time and still tie, a gap that grows with the time',
  (p,x)=>qm(x,qa(p.k,Q(-1))),
  (p,x)=>V_r05marine(qm(x,qa(p.k,Q(-1))),[[qm(x,p.k),'the corrected time is given, not the gap'],[qd(x,p.k),'the time is divided by the factor'],[qa(x,qa(p.k,Q(-1))),'the factor’s extra is added to the time, not multiplied'],[Q(20),'the gap is taken as the same every day, as with an allowance']]));
/* speed-table: a predicted speed in knots to the seconds one nautical mile takes */
T('5·marine.mile','5·marine','knots','seconds','the speed-table technique',
  (q,c)=>{ const v=qd(Q(3600),q.v); return q.v.p>0&&qf(q.v)>=2&&qf(q.v)<=30&&nice(v)&&v.q===1?{}:null; },
  ()=>'that is a yacht’s predicted speed in one strength of wind, in knots, nautical miles an hour, and the time for a mile goes inversely as the speed: find the seconds one nautical mile takes at that speed',
  (p,x)=>qd(Q(3600),x),
  (p,x)=>V_r05marine(qd(Q(3600),x),[[qd(Q(60),x),'the minutes a mile are given, not the seconds'],[qm(x,Q(60)),'the speed is multiplied by 60'],[qd(Q(1000),x),'a nautical mile is taken as a thousand seconds an hour'],[qm(x,Q(3600)),'the speed is multiplied by the seconds in an hour']]));
//@src
S('5·marine.s_course','5·marine','nautical miles','a handicap course',()=>{ const n=pk([6,8,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' lays out a handicap course off '+AT()+': '+n+' nautical miles round.'}; });
S('5·marine.s_time','5·marine','minutes','a yacht’s time round a course',()=>{ const n=pk([75,90,100,120,150,180,200,240]), w=pk(WHO); return {v:Q(n),story:w+' times a yacht round a handicap course off '+AT()+': '+n+' minutes from start to finish.'}; });
S('5·marine.s_speed','5·marine','knots','a predicted speed',()=>{ const n=pk([3,4,5,6,8,9,10,12]), w=pk(WHO); return {v:Q(n),story:w+' reads a yacht’s predicted speed off a speed table at '+AT()+': '+n+' knots.'}; });
