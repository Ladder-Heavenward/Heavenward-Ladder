/* 4·inde2 How Does a Factory Make Only What the Next Step Takes? (industrial engineering, rung 4: whole numbers only). Techniques:
   pull, supermarket, self-stop, call-light, small-change. Numbers only from the page: a press 60 an hour, a cell using 50, the pile
   growing 10 an hour, 80 a shift of 8 hours; bins of 20; three kinds, a run of 2 hours each, back every 6 hours, 2 bins an hour, a lane
   of at least 12 bins, 240 parts; 30 strokes a minute, an inspector every 20 minutes, up to 600 bad parts; a self-stopped press at
   most 1; 15 calls in a shift, 9 at one station; a die change of 60 minutes, loops saving 15, 10 and 5; 3 changes saving 30 each,
   360 − 90 = 270 minutes, 9 bins. Other rates are said as cases.
   Units: hours, minutes (the web's), parts (shared with 4·inde: finished pieces, the part a case).
   All techniques linked. */
//@nl
const W_r04inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!Number.isInteger(v)||v<1||v>999||(r&&wh(r)===v)||o.some(z=>wh(z[1])===v)) continue; o.push([why,Q(v)]); } return o.slice(0,3); };
/* supermarket: a press that runs each kind in turn comes back to one kind after the runs of all the kinds */
nl('4·inde2.back',{cite:'the supermarket technique',mk:()=>({h:pick([1,2,3])}),
  say:(p,x,nm)=>'a press stamps '+nm+' kinds of part in turn, and a run of each kind, with its die change, takes '+p.h+' hour'+(p.h===1?'':'s')+'; give the hours until it is back to the same kind',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n<=12?Q(n*p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r04inde2(Q(n*p.h),[['only the other kinds’ runs are counted, not this kind’s own',(n-1)*p.h],['the kinds and the hours are added',n+p.h],['one run is taken as the whole wait',p.h],['the kinds are taken as the hours',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.h+' = '+r});
/* call-light: the least count of calls at one station that is more than half the shift's tally */
nl('4·inde2.half',{cite:'the call-light technique',mk:()=>({}),
  say:(p,x,nm)=>'a shift’s call board tallies '+nm+' calls in all; give the fewest calls one station must have for more than half of them to gather there',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=400?Q(Math.floor(n/2)+1):null; },
  w:x=>{ const n=wh(x); return W_r04inde2(Q(Math.floor(n/2)+1),[[n%2?'half is rounded down, so less than half is counted':'exactly half is taken as more than half',Math.floor(n/2)],['every call but one is taken as needed',n-1],['two are added to the half, not one',Math.floor(n/2)+2],['the whole tally is taken',n]]); },
  ln:(x,p,r)=>'more than half of '+qs(x)+': '+qs(x)+' ÷ 2 = '+Math.floor(wh(x)/2)+(wh(x)%2?' remainder 1':'')+', and one more is '+r});
/* small-change: the standard time less what each loop saved, written down loop by loop */
nl('4·inde2.loops',{cite:'the small-change technique',mk:()=>pick([[15,10,5],[10,5,5],[20,10,5],[5,5,5],[12,8,4],[10,10,5]]),
  say:(p,x,nm)=>'a job takes '+nm+' minutes by the standard sheet, and three small loops, each written down before the next, save '+p[0]+', '+p[1]+' and '+p[2]+' minutes; give the minutes it takes now',
  f:(x,p)=>{ const n=wh(x), s=p[0]+p[1]+p[2]; return n!==null&&n>s&&n<=999?Q(n-s):null; },
  w:(x,p)=>{ const n=wh(x), s=p[0]+p[1]+p[2]; return W_r04inde2(Q(n-s),[['the minutes saved are given, not the minutes left',s],['only the first loop’s saving is taken off',n-p[0]],['the last loop is not written down, so its saving drifts back',n-p[0]-p[1]],['the savings are added on',n+s]]); },
  ln:(x,p,r)=>qs(x)+' − ('+p[0]+' + '+p[1]+' + '+p[2]+') = '+r});
/* small-change: minutes until the press is back, one bin used every m minutes, to the whole bins the lane must hold at least */
nl('4·inde2.bins',{cite:'the small-change technique',mk:()=>({m:pick([10,15,20,30])}),
  say:(p,x,nm)=>'a press is back to one kind every '+nm+' minutes, and the step it feeds empties one bin every '+p.m+' minutes; give the whole bins the lane must hold at least',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2*p.m&&n<=9000?Q(Math.ceil(n/p.m)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.m); return W_r04inde2(Q(r),[[n%p.m?'the part bin is dropped, so the lane runs short':'one bin is left out',n%p.m?Math.floor(n/p.m):r-1],['one bin too many is kept',r+1],['the minutes until the press is back are given as bins',n<=999?n:null],['the bins an hour are given',60/p.m]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.m+' = '+Math.floor(wh(x)/p.m)+(wh(x)%p.m?' remainder '+(wh(x)%p.m)+', so a whole bin more: ':': ')+r});
sd('4·inde2.counts','4·inde2','counts of kinds, calls and minutes',()=>pick([pick([2,3,4]),pick([15,9,21,30]),pick([60,90,120]),pick([270,360,240,180])]));
//@st
SING['parts']='part';
const V_r04inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* pull: hours of pushing to a plan to the parts on the pile, made less used each hour */
T('4·inde2.pile','4·inde2','hours','parts','the pull technique',
  q=>{ if(q.v.q!==1||q.v.p<1) return null; const c=pk([[60,50],[40,30],[30,25],[50,45],[24,20],[80,60]].filter(([m,u])=>q.v.p*(m-u)<=60000)); return c?{m:c[0],u:c[1]}:null; },
  p=>'that is how long a machine is run to a plan of '+p.m+' parts an hour, pushing them on to a step that uses '+p.u+' an hour; the pile before that step grows by what is made less what is used: find the number of parts on the pile',
  (p,x)=>qm(x,Q(p.m-p.u)),
  (p,x)=>V_r04inde2(qm(x,Q(p.m-p.u)),[[qm(x,Q(p.m)),'everything made is counted, not what is left over'],[qm(x,Q(p.u)),'what is used is counted'],[qm(x,Q(p.m+p.u)),'what is used is added to what is made'],[Q(p.m-p.u),'one hour’s growth is taken as the pile']]));
/* pull: a pile of parts used up by the next step at u an hour, the earlier step making none, to the hours it lasts */
T('4·inde2.useup','4·inde2','parts','hours','the pull technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2) return null; const u=pk([4,5,6,8,10,12,15,20,25,30,40,50,60,100].filter(u=>q.v.p%u===0&&q.v.p/u>=2&&q.v.p/u<=500)); return u?{u}:null; },
  p=>'that is a pile of parts before a step that uses '+p.u+' an hour, and under pulling the earlier step makes nothing until the pile is gone: find the number of hours the pile lasts',
  (p,x)=>qd(x,Q(p.u)),
  (p,x)=>V_r04inde2(qd(x,Q(p.u)),[[qm(x,Q(p.u)),'the pile is multiplied by the use, not shared'],[qd(x,Q(p.u*60)),'the use is taken as a minute’s, so the answer is cut sixty times'],[qa(qd(x,Q(p.u)),Q(1)),'an hour is added for the last part'],[qa(qd(x,Q(p.u)),Q(-1)),'one hour is left out']]));
/* supermarket: hours until the batch step is back to a kind, to the parts its lane must hold, at b bins of 20 an hour */
T('4·inde2.lane','4·inde2','hours','parts','the supermarket technique',
  q=>{ if(q.v.q!==1||q.v.p<2||q.v.p>48) return null; const b=pk([1,2,3]); return {b}; },
  p=>'that is how long a press that works in batches takes to come back to one kind of part; the step it feeds takes '+p.b+' bin'+(p.b===1?'':'s')+' of 20 parts an hour, and the lane must hold at least what is used until the press is back: find the number of parts the lane must hold',
  (p,x)=>qm(x,Q(20*p.b)),
  (p,x)=>V_r04inde2(qm(x,Q(20*p.b)),[[qm(x,Q(p.b)),'the bins are counted, not the parts in them'],[Q(20*p.b),'one hour’s use is taken as enough'],[qm(x,Q(20)),p.b===1?'the lane is filled for one hour less':'one bin an hour is taken'],[qm(x,Q(20*p.b+20)),'a bin more an hour is taken than the step uses'],[qm(qa(x,Q(-1)),Q(20*p.b)),'the hour the press is running this kind is left out']]));
/* self-stop: minutes between visits to the most bad parts a machine without a self-stop can make, one a stroke */
T('4·inde2.bad','4·inde2','minutes','parts','the self-stop technique',
  q=>{ if(q.v.q!==1||q.v.p<1) return null; const r=pk([20,30,40,60].filter(r=>q.v.p*r<=60000)); return r?{r}:null; },
  p=>'that is the time between two visits of an inspector to a press that runs by itself at '+p.r+' strokes a minute, one part a stroke, with no check of its own; after a fault every stroke can make a bad part: find the largest number of bad parts it can make before someone notices',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V_r04inde2(qm(x,Q(p.r)),[[Q(1),'the press is taken to stop itself at the first bad stroke, which this one cannot'],[Q(p.r),'one minute’s strokes are taken'],[x,'one bad part a minute is counted'],[qm(x,Q(60*p.r)),'the minutes are turned to seconds as well']]));
/* small-change: minutes saved on each die change to how much sooner the press is back, one change for each kind */
T('4·inde2.sooner','4·inde2','minutes','minutes','the small-change technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1||q.v.p>600) return null; const k=pk([2,3,4]); return {k}; },
  p=>'that is what a small loop saves on each die change of a press that runs '+p.k+' kinds in turn, one change before each run: find the time saved before the press is back to the same kind, in minutes',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r04inde2(qm(x,Q(p.k)),[[x,'only one change is counted'],[qa(x,Q(p.k)),'the kinds are added, not multiplied'],[qm(x,Q(p.k-1)),'the change before this kind’s own run is left out'],[qm(x,Q(p.k*2)),'each change is counted twice, once out and once in']]));
//@src
S('4·inde2.s_visit','4·inde2','minutes','an inspector’s round',()=>{ const n=pk([10,15,20,30,45,60]), w=pk(WHO); return {v:Q(n),story:w+' walks past a press on a round at '+AT()+' every '+n+' minutes.'}; });
S('4·inde2.s_plan','4·inde2','hours','a machine run to a plan',()=>{ const n=pk([4,6,8,16,24,40]), w=pk(WHO); return {v:Q(n),story:w+' runs a stamping press to its plan at '+AT()+' for '+n+' hours.'}; });
