/* 42·inde5 How Do You Share the Work Fairly Along a Line? (industrial engineering: line balancing). Techniques: weight-behind,
   stack, breakdown, four-step, presentation. Numbers only from the page: 480 a day in 8 hours, a beat of 28 800 s over 480 = 60 s;
   nine tasks of 220 s in all, ⌈220 ÷ 60⌉ = 4 stations; weight behind = own time + the times of every task reachable (A 20 + 200,
   B 35 + 90 with 35 in the tasks that need it directly, C 30 + 70, E 25 + 50, F 20 + 55); bar 1 is 65 s with a walk of 10 s,
   waste, against a beat of 60; a rack 2.4 m wide ÷ 0.3 m a lane = 8 lanes. Other shifts, demands, beats, walks and rack widths are
   made-up cases, said as cases.
   No link: the breakdown technique (important steps, key points, reasons) and the four-step technique (prepare, present, try out,
   follow up) order words and passes, not amounts. */
//@nl
const W_r42inde5=(r,c)=>{ const o=[]; for(const [why,v0] of c){ const v=v0==null?null:typeof v0==='number'?(Number.isInteger(v0)?Q(v0):null):v0; if(!v||!(v.p>0)||v.q<1||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* weight-behind: the floor of stations, the total work over the beat rounded up */
const L_r42inde5_floor=(n,b)=>[['the work over the beat is rounded down',Math.floor(n/b)],['the work over the beat is left as a share, not rounded to whole stations',Q(n,b)],['a spare station is added to the floor',Math.ceil(n/b)+1],['the work over the beat is rounded to the nearest',Math.round(n/b)]];
nl('42·inde5.floor',{cite:'the weight-behind technique',mk:()=>({b:pick([30,40,45,50,60,72,90])}),
  say:(p,x,nm)=>'the tasks of an assembly line add to '+nm+' seconds of work for each unit, and the beat is '+p.b+' seconds; give the floor of stations, the work over the beat rounded up',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<=p.b||n%p.b===0||n/p.b>40) return null; const r=Q(Math.ceil(n/p.b)); return W_r42inde5(r,L_r42inde5_floor(n,p.b)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42inde5(Q(Math.ceil(n/p.b)),L_r42inde5_floor(n,p.b)); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ '+p.b+'⌉ = '+r});
/* presentation: lanes of a flow rack, the rack's width over a lane's, whole lanes only */
const L_r42inde5_lanes=(n,w)=>[['a part lane at the end is counted as a whole one',Math.ceil(n/w)===Math.floor(n/w)?Math.floor(n/w)+1:Math.ceil(n/w)],['a lane is kept back for the empties, which ride on the shelf above',Math.floor(n/w)-1],['the width over the lane is left as a share',Q(n,w)],['the lanes are counted on both faces of the rack',2*Math.floor(n/w)]];
nl('42·inde5.lanes',{cite:'the presentation technique',mk:()=>({w:pick([20,25,30,40])}),
  say:(p,x,nm)=>'a sloped flow rack beside a station is '+nm+' centimetres wide and each lane of boxes takes '+p.w+' cm; give how many lanes it holds, one kind of part to a lane',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2*p.w||n/p.w>60) return null; const r=Q(Math.floor(n/p.w)); return W_r42inde5(r,L_r42inde5_lanes(n,p.w)).length===3?r:null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r42inde5(Q(Math.floor(n/p.w)),L_r42inde5_lanes(n,p.w)); },
  ln:(x,p,r)=>'whole lanes in '+qs(x)+' ÷ '+p.w+' = '+r});
sd('42·inde5.counts','42·inde5','seconds of work a unit and rack widths in centimetres',()=>pick([pick([100,130,150,190,220,250,280,310]),pick([150,200,240,270,300])]));
//@st
const OK_r42inde5=v=>!!v&&v.q>=1&&v.p>0&&Number.isFinite(v.p)&&(10*v.p)%v.q===0&&v.p>=v.q&&10*v.p<=9999*v.q;
const V_r42inde5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r42inde5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r42inde5=(a,b)=>qa(a,qm(b,Q(-1)));
/* weight-behind: the hours a line works to the beat in seconds, for n units in that time */
const L_r42inde5_beat=(x,n)=>[[qm(x,Q(60,n)),'the hours are turned into minutes, not seconds'],[qd(Q(n),x),'the units are put over the hours, a rate, not a beat'],[qm(x,Q(6000,n)),'an hour is taken as 100 minutes'],[qm(x,Q(3600,2*n)),'the units are counted twice, at both ends of the line']];
T('42·inde5.beat','42·inde5','hours','seconds','the weight-behind technique',
  q=>{ const n=pk([240,300,360,400,450,480,600,720,800,900,960].filter(n=>{ const r=qm(q.v,Q(3600,n)); return OK_r42inde5(r)&&qf(r)>=10&&V_r42inde5(r,L_r42inde5_beat(q.v,n)).length===3; })); return n?{n}:null; },
  p=>'that is the working time of an assembly line that must build '+p.n+' units in it, and the beat is the working time in seconds over the units: find the beat in seconds',
  (p,x)=>qm(x,Q(3600,p.n)),
  (p,x)=>V_r42inde5(qm(x,Q(3600,p.n)),L_r42inde5_beat(x,p.n)));
/* weight-behind: a task's own time to its weight behind, adding the times of every task reachable from it */
const C_r42inde5=[[200,90],[90,35],[70,15],[50,20],[55,25]];
const L_r42inde5_behind=(x,a,d)=>[[qa(x,Q(d)),'only the tasks that need it directly are counted'],[Q(a),'its own time is left out'],[x,'the task is ranked by its own time alone, as the longest-ready rule does'],[qa(x,Q(a+d)),'the tasks that need it directly are counted twice']];
T('42·inde5.behind','42·inde5','seconds','seconds','the weight-behind technique',
  (q,c)=>{ const k=pk(C_r42inde5.filter(([a,d])=>{ const r=qa(q.v,Q(a)); return OK_r42inde5(r)&&V_r42inde5(r,L_r42inde5_behind(q.v,a,d)).length===3; })); return k?{a:k[0],d:k[1]}:null; },
  p=>'that is the time of one task on an assembly line; the tasks reachable from it along the links of order take '+p.a+' seconds in all, '+p.d+' of them in the tasks that need it directly: find its weight behind in seconds',
  (p,x)=>qa(x,Q(p.a)),
  (p,x)=>V_r42inde5(qa(x,Q(p.a)),L_r42inde5_behind(x,p.a,p.d)),{par:1});
/* stack: an operator's bar, with a walk of waste in it, to the room left under the beat once the walk is removed */
const L_r42inde5_room=(x,b,w)=>[[D_r42inde5(x,Q(w)),'the new bar is given, not the room under the beat'],[D_r42inde5(Q(b),x),'the walk is left in the bar'],[Q(w),'the walk alone is taken as the room'],[D_r42inde5(Q(b-w),x),'the walk is taken off the beat instead of the bar']];
T('42·inde5.room','42·inde5','seconds','seconds','the stack technique',
  (q,c)=>{ const k=pk([[45,5],[50,8],[60,10],[60,5],[72,12],[90,15],[90,10],[50,5]].filter(([b,w])=>{ const r=qa(D_r42inde5(Q(b),q.v),Q(w)); return qf(q.v)>w&&OK_r42inde5(r)&&V_r42inde5(r,L_r42inde5_room(q.v,b,w)).length===3; })); return k?{b:k[0],w:k[1]}:null; },
  p=>'that is the height of one operator’s stacked bar, and '+p.w+' seconds of it is a walk to a rack, which is waste and is removed; the beat line stands at '+p.b+' seconds: find the room left under the beat, in seconds',
  (p,x)=>qa(D_r42inde5(Q(p.b),x),Q(p.w)),
  (p,x)=>V_r42inde5(qa(D_r42inde5(Q(p.b),x),Q(p.w)),L_r42inde5_room(x,p.b,p.w)),{par:1});
//@src
S('42·inde5.s_shift','42·inde5','hours','a line’s working day',()=>{ const n=pk([6,7,8,10,12,15,16]), w=pk(WHO); return {v:Q(n),story:w+' plans a final assembly line at '+AT()+' to work '+n+' hours a day.'}; });
S('42·inde5.s_task','42·inde5','seconds','a timed task',()=>{ const n=pk([15,20,25,30,35,40,45,50,55]), w=pk(WHO); return {v:Q(n),story:w+' times one task on an assembly line at '+AT()+' through many cycles: '+n+' seconds a unit.'}; });
