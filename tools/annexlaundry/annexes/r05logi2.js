/* 5·logi2 How Fast Must the Line Run? (logistics, rung 5: fractions allowed). Techniques: beat, levelling, tending, right-first,
   full-time, scarce-minute, counter. Numbers only from the page: 420 working minutes, 210 or 280 kettles, beat 2 or 1.5 minutes,
   7.3 minutes of work, stations rounded up; demands 120, 60, 30, pattern 4 : 2 : 1, 7 kettles, 30 patterns; load 1, run 6, walk 0.5;
   good shares 95%, 90%, 98%; 60 bottles a minute, time and speed shares 0.9, good share 0.95; earnings 40 for 20 minutes, 25 for 10;
   90 travellers an hour, 4 minutes each, a wait of 2 minutes: load 6, plus 2, 8 clerks. Other beats, demands, shares and service
   times are stated cases. Money on the page has no currency, so earnings stay in number links.
   No new units. No link: slips per million chances run to thousands and millions, past what a link may show. */
//@nl
const W_r05logi2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r05logi2=(a,b)=>b?G_r05logi2(b,a%b):a, C_r05logi2=v=>Math.ceil(v.p/v.q-1e-9), D_r05logi2=v=>Math.floor(v.p/v.q+1e-9);
/* beat: the working time over the units wanted */
nl('5·logi2.beat',{cite:'the beat technique',mk:()=>({T:pick([420,420,360,480])}),
  say:(p,x,nm)=>'a line works '+p.T+' minutes a day, breaks taken out, and the shop wants '+nm+' units a day; give the beat, in minutes a unit',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=999?Q(p.T,n):null; },
  w:(x,p)=>W_r05logi2(Q(p.T,x.p),[['the units are put over the minutes',qd(x,Q(p.T))],['the minutes and units are multiplied',qm(x,Q(p.T))],['the whole shift of 480 is used, breaks and all',p.T===480?null:Q(480,x.p)],['the beat is taken in hours',Q(p.T,60*x.p)],['an hour more is taken off for breaks',Q(p.T-60,x.p)]]),
  ln:(x,p,r)=>p.T+' ÷ '+qs(x)+' = '+r});
/* beat: least stations, the work in one unit over the beat, rounded up */
nl('5·logi2.stations',{cite:'the beat technique',mk:()=>({b:pick([Q(2),Q(3,2),Q(3),Q(5,2)])}),
  say:(p,x,nm)=>'the work in one unit on a line adds to '+nm+' minutes, and the beat is '+qs(p.b)+' minutes a unit; give the least number of stations the line needs',
  f:(x,p)=>qpos(x)&&qlt(qd(x,p.b),Q(40))?Q(C_r05logi2(qd(x,p.b))):null,
  w:(x,p)=>{ const v=qd(x,p.b), r=C_r05logi2(v); return W_r05logi2(Q(r),[['the quotient is rounded down',D_r05logi2(v)],['the quotient is not rounded',v],['the work is multiplied by the beat',qm(x,p.b)],['a spare station is added after rounding up',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.b)+' = '+qs(qd(x,p.b))+', rounded up = '+r});
/* levelling: the demands over their gcd give the smallest mix pattern */
nl('5·logi2.mix',{cite:'the levelling technique',mk:()=>pick([{a:60,b:30},{a:40,b:20},{a:30,b:30},{a:60,b:60}]),
  say:(p,x,nm)=>'a line makes three models a day, '+nm+' of the first, '+p.a+' of the second and '+p.b+' of the third; give the units in the smallest mix pattern that repeats all day',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>600) return null; const g=G_r05logi2(G_r05logi2(n,p.a),p.b); return Q((n+p.a+p.b)/g); },
  w:(x,p)=>{ const n=wh(x), g=G_r05logi2(G_r05logi2(n,p.a),p.b); return W_r05logi2(Q((n+p.a+p.b)/g),[['the demands are added but not divided by their gcd',n+p.a+p.b],['one of each model is taken as the pattern',3],['the demands are divided by the smallest demand, not the gcd',qd(Q(n+p.a+p.b),Q(Math.min(n,p.a,p.b)))],['the gcd itself is given',g]]); },
  ln:(x,p,r)=>{ const n=wh(x), g=G_r05logi2(G_r05logi2(n,p.a),p.b); return '('+n+' + '+p.a+' + '+p.b+') ÷ '+g+' = '+r; }});
/* levelling: patterns in a 420-minute day, a pattern taking its units times the beat */
nl('5·logi2.patterns',{cite:'the levelling technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'a mix pattern of '+nm+' units repeats all day on a line with a beat of '+p.b+' minutes and 420 working minutes; give how many patterns run in a day',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&420%(n*p.b)===0?Q(420/(n*p.b)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05logi2(Q(420/(n*p.b)),[['the beat is left out',qd(Q(420),x)],['the pattern’s length is left out, giving units a day',420/p.b],['the minutes of one pattern are given',n*p.b],['the beat is divided, not multiplied, into the pattern',qd(Q(420*p.b),x)]]); },
  ln:(x,p,r)=>'420 ÷ ('+qs(x)+' × '+p.b+') = '+r});
/* tending: the machine's cycle, load plus run, over the worker's time a machine, load plus walk */
nl('5·logi2.tend',{cite:'the tending technique',mk:()=>({}),
  say:(p,x,nm)=>'an automatic machine is stopped 1 minute while it is loaded and then runs '+nm+' minutes by itself, and walking to the next machine takes the worker half a minute; give the tending count, the machines one worker can keep busy',
  f:x=>qpos(x)&&qlt(x,Q(60))?qd(qa(x,Q(1)),Q(3,2)):null,
  w:x=>W_r05logi2(qd(qa(x,Q(1)),Q(3,2)),[['the run is put over the load',x],['the walk is left out',qa(x,Q(1))],['the load is left out of the cycle',qd(x,Q(3,2))],['the run is put over the walk alone',qm(x,Q(2))]]),
  ln:(x,p,r)=>'(1 + '+qs(x)+') ÷ (1 + 1/2) = '+r});
/* right-first: units started to units leaving right, the good shares of two stations multiplied */
nl('5·logi2.rft',{cite:'the right-first technique',mk:()=>pick([{a:Q(9,10),b:Q(5,6)},{a:Q(4,5),b:Q(3,4)},{a:Q(3,4),b:Q(2,3)},{a:Q(5,6),b:Q(4,5)},{a:Q(2,3),b:Q(3,4)}]),
  say:(p,x,nm)=>'a line starts '+nm+' units, and its two stations pass '+qs(p.a)+' and then '+qs(p.b)+' of what each receives right, a unit that fails anywhere being thrown out; give the units that leave the line right',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1) return null; const v=qm(x,qm(p.a,p.b)); return v.q===1?v:null; },
  w:(x,p)=>W_r05logi2(qm(x,qm(p.a,p.b)),[['the two shares are averaged, not multiplied',qm(x,qd(qa(p.a,p.b),Q(2)))],['the second station is forgotten',qm(x,p.a)],['the slips are added and taken off one',qm(x,qsub(qa(p.a,p.b),Q(1)))],['only the lower share is used',qm(x,qlt(p.a,p.b)?p.a:p.b)]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.a)+' × '+qs(p.b)+' = '+r});
/* right-first: units to start, the output wanted over the right-first share, rounded up */
nl('5·logi2.start',{cite:'the right-first technique',mk:()=>({s:pick([Q(9,10),Q(4,5),Q(3,4),Q(5,6)])}),
  say:(p,x,nm)=>'a line must ship '+nm+' good units, and its right-first share is '+qs(p.s)+'; give the units to start',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=700?Q(C_r05logi2(qd(x,p.s))):null; },
  w:(x,p)=>{ const v=qd(x,p.s), r=C_r05logi2(v); return W_r05logi2(Q(r),[['the units wanted are multiplied by the share',C_r05logi2(qm(x,p.s))],['the slips are forgotten',x],['the quotient is rounded down',D_r05logi2(v)],['the spoiled share of the output is added on',C_r05logi2(qm(x,qsub(Q(2),p.s)))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.s)+' = '+qs(qd(x,p.s))+', rounded up = '+r});
/* scarce-minute: earnings over the minutes a unit takes on the machine that runs out */
nl('5·logi2.scarce',{cite:'the scarce-minute technique',mk:()=>({k:pick([10,20,5,4,6,8,12])}),
  say:(p,x,nm)=>'a product earns '+nm+' a unit and takes '+p.k+' minutes on the one machine that runs out; give its earnings per scarce minute, the number the products are ranked by',
  f:(x,p)=>qpos(x)&&x.p<=999?qd(x,Q(p.k)):null,
  w:(x,p)=>W_r05logi2(qd(x,Q(p.k)),[['the minutes are put over the earnings',qd(Q(p.k),x)],['the earnings a unit are used to rank',x],['the earnings and minutes are multiplied',qm(x,Q(p.k))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('5·logi2.counts','5·logi2','minutes, units and shares on a line',()=>pick([pick([420,360,480]),pick([4,6,7,12]),pick([Q(73,10),5,6,7,8]),pick([Q(1,2),Q(2,3),Q(3,4),Q(9,10)]),pick([40,25,30])]));
//@st
const qsub_r05logi2=(a,b)=>qa(a,qn(b));
const V_r05logi2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* beat: working minutes to the units that leave the line, one each beat */
T('5·logi2.units','5·logi2','minutes','units','the beat technique',
  q=>{ const b=pk([Q(2),Q(3,2),Q(3),Q(4)].filter(b=>{ const v=qd(q.v,b); return v.q===1&&v.p>=1&&v.p<=5000; })); return b?{b}:null; },
  p=>'that is the working time of a line that keeps a beat of '+qs(p.b)+' minutes a unit, one unit leaving the line every beat: find how many units leave it',
  (p,x)=>qd(x,p.b),
  (p,x)=>V_r05logi2(qd(x,p.b),[[qm(x,p.b),'the time is multiplied by the beat'],[qd(p.b,x),'the beat is divided by the time'],[qd(qm(x,Q(60)),p.b),'the minutes are turned into seconds but the beat is not'],[x,'one unit is taken to leave each minute']]));
/* full-time: running minutes to the units made, at full speed times the speed share */
T('5·logi2.made','5·logi2','minutes','units','the full-time technique',
  q=>{ const c=pk([[60,Q(9,10),'0.9'],[60,Q(4,5),'0.8'],[40,Q(9,10),'0.9']].filter(c=>{ const v=qm(q.v,qm(Q(c[0]),c[1])); return v.q===1&&v.p<=60000; })); return c?{s:c[0],k:c[1],t:c[2]}:null; },
  p=>'that is how long a bottling machine ran, and at full speed it fills '+p.s+' bottles a minute; its speed share, what it made over what full speed would make, is '+p.t+': find the bottles it made, in units',
  (p,x)=>qm(x,qm(Q(p.s),p.k)),
  (p,x)=>V_r05logi2(qm(x,qm(Q(p.s),p.k)),[[qm(x,Q(p.s)),'the speed share is left out'],[qd(qm(x,Q(p.s)),p.k),'the speed share is divided by, not multiplied'],[qm(x,p.k),'the full speed is left out']]));
/* full-time: units made to good units, by the good share */
T('5·logi2.good','5·logi2','units','units','the full-time technique',
  q=>{ const c=pk([[Q(19,20),'0.95'],[Q(9,10),'0.9'],[Q(49,50),'0.98']].filter(c=>{ const v=qm(q.v,c[0]); return v.q===1&&v.p>=1&&qf(q.v)<=60000; })); return c?{g:c[0],t:c[1]}:null; },
  p=>'that is how many units a machine made in a shift, and its good share, good units over units made, is '+p.t+': find the good units',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r05logi2(qm(x,p.g),[[x,'every unit is taken to be good'],[qm(x,qsub_r05logi2(Q(1),p.g)),'the spoiled units are given'],[qd(x,p.g),'the units are divided by the good share']]));
/* counter: arrivals a minute to clerks, the load plus service time over target wait, rounded up */
T('5·logi2.clerks','5·logi2','people a minute','people','the counter technique',
  (q,c)=>{ const m=pk([[4,2],[4,1],[3,1],[2,1],[5,2],[6,3]].filter(m=>qf(q.v)>0&&qf(q.v)<=20)); return m?{s:m[0],w:m[1]}:null; },
  p=>'that is how many people arrive at a ticket counter each minute of its busy hour; each takes a clerk '+p.s+' minutes, and the average wait is to be no more than '+p.w+' minute'+(p.w===1?'':'s')+'; by rule of thumb the clerks are the load, arrivals a minute times minutes each, plus service time over target wait, rounded up: find the clerks needed, in people',
  (p,x)=>Q(Math.ceil(qf(qa(qm(x,Q(p.s)),Q(p.s,p.w)))-1e-9)),
  (p,x)=>{ const L=qm(x,Q(p.s)), r=Q(Math.ceil(qf(qa(L,Q(p.s,p.w)))-1e-9)); return V_r05logi2(r,[[Q(Math.ceil(qf(L)-1e-9)),'the load alone is staffed, so the queue never settles'],[Q(Math.ceil(qf(qa(L,Q(p.w,p.s)))-1e-9)),'the target wait is put over the service time'],[qa(L,Q(p.s,p.w)),'the sum is not rounded up'],[Q(Math.ceil(qf(qa(x,Q(p.s,p.w)))-1e-9)),'the arrivals are taken as the load'],[Q(Math.ceil(qf(qa(L,Q(p.s,p.w)))-1e-9)+1),'one more clerk is added after rounding up']]); });
//@src
S('5·logi2.s_shift','5·logi2','minutes','a line’s working day',()=>{ const n=pk([360,400,420,420,450]), w=pk(WHO); return {v:Q(n),story:w+' times a kettle line’s day at '+AT()+': after breaks it works '+n+' minutes.'}; });
S('5·logi2.s_queue','5·logi2','people a minute','arrivals at a counter',()=>{ const n=pk([1,2,3]), w=pk(WHO); return {v:Q(n),story:w+' counts arrivals at a ferry ticket office at '+AT()+' in the busy hour: '+n+' '+(n===1?'person':'people')+' a minute.'}; });
