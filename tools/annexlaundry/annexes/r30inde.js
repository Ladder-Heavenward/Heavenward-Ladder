/* 30·inde How Much Does a Buffer Between Two Unreliable Machines Gain? (industrial engineering, rung 30). Techniques: bounds, cover,
   recovery, pace-setter, side-by-side. Numbers only from the page: filler 300 bottles a minute, labeller 360 (and 420); filler stops every
   50 running minutes for 5, labeller every 40 for 4: 5/50 + 4/40 = 0.2 stopped per running minute, tied 1/(1 + 0.2); table room 1500
   bottles over 300 a minute = 5 minutes; 1200 bottles cleared at 360 − 300 = 60 a minute in 20 minutes; a 150 s test at a 60 s beat:
   ⌈150/60⌉ = 3 testers, each fed every 3 × 60 = 180 s. Other filler speeds, beats and counts are made-up cases.
   No link: the cover's loss D e^(−T/D) is not exact; the pace-setter technique reads arrows from blocked and starved shares, a choice
   of machine, not an amount. */
//@nl
const W3_r30inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* bounds: one machine's stopped minutes per running minute, D ÷ U */
nl('30·inde.stops',{cite:'the bounds technique',mk:()=>({d:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a machine runs on average '+nm+' minutes between stops, and a stop lasts '+p.d+' minutes on average; a standing machine does not jam, so give the minutes it stands for each minute it runs',
  f:(x,p)=>qpos(x)?qd(Q(p.d),x):null,
  w:(x,p)=>W3_r30inde(qd(Q(p.d),x),[['the running time is put over the stop',qd(x,Q(p.d))],['the share of all time stopped is given, not per running minute',qd(Q(p.d),qa(x,Q(p.d)))],['the stop is multiplied by the running time',qm(x,Q(p.d))],['the running time is taken as the stops',x]]),
  ln:(x,p,r)=>'D ÷ U = '+p.d+' ÷ '+qs(x)+' = '+r});
/* bounds: tied with no buffer, the line runs a share 1 ÷ (1 + the stopped minutes per running minute) */
nl('30·inde.tied',{cite:'the bounds technique',mk:()=>({}),
  say:(p,x,nm)=>'two machines tied with no buffer bring '+nm+' minutes standing, both counted, for each minute the line runs; give the share of the time the line runs',
  f:x=>qpos(x)&&qlt(x,Q(10))?qi(qa(Q(1),x)):null,
  w:x=>W3_r30inde(qi(qa(Q(1),x)),[['the standing minutes are taken straight off the whole',qsub(Q(1),x)],['the standing share is given',qd(x,qa(Q(1),x))],['the 1 is left out',qi(x)],['the standing minutes are halved between the two machines',qi(qa(Q(1),qd(x,Q(2))))]]),
  ln:(x,p,r)=>'1 ÷ (1 + '+qs(x)+') = '+r});
/* side-by-side: a task of t seconds that cannot be split, on a beat of c seconds, needs ⌈t ÷ c⌉ stations */
nl('30·inde.testers',{cite:'the side-by-side technique',mk:()=>({c:pick([20,30,40,45,60])}),
  say:(p,x,nm)=>'every unit on a line with a beat of '+p.c+' seconds needs a test of '+nm+' seconds that cannot be split; give how many stations side by side keep the beat',
  f:(x,p)=>{ const t=wh(x); return t&&t>p.c&&t<=900?Q(Math.ceil(t/p.c)):null; },
  w:(x,p)=>{ const t=x.p, r=Math.ceil(t/p.c); return W3_r30inde(Q(r),[['the share is rounded down',Q(Math.floor(t/p.c))],['a spare station is counted in',Q(r+1)],['the test time over the beat is left as a fraction',Q(t,p.c)],['one station is taken to be enough',Q(1)],['the beat is added to the test before dividing',Q(Math.ceil((t+p.c)/p.c))]]); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ '+p.c+'⌉ = '+r});
/* side-by-side: n stations fed in turn each get one unit every n beats */
nl('30·inde.feed',{cite:'the side-by-side technique',mk:()=>({c:pick([30,40,45,60,90])}),
  say:(p,x,nm)=>'a diverter sends units in turn to '+nm+' stations side by side on a line with a beat of '+p.c+' seconds; give how many seconds each station has for one unit',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=12?Q(n*p.c):null; },
  w:(x,p)=>{ const n=x.p; return W3_r30inde(Q(n*p.c),[['the beat is shared out among the stations',Q(p.c,n)],['each station is taken to keep the beat alone',Q(p.c)],['the stations are added to the beat',Q(n+p.c)],['one station is left out as a spare',Q((n-1)*p.c)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.c+' = '+r});
sd('30·inde.counts','30·inde','running minutes, test seconds and stations',()=>pick([Q(1,5),Q(1,10),Q(1,4),40,50,100,150,200,2,3,4]));
//@st
const EQ_r30inde=(a,b)=>a.p*b.q===b.p*a.q;
const OK_r30inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r30inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r30inde(v)||EQ_r30inde(v,r)||o.some(z=>EQ_r30inde(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cover: room on a buffer, in bottles, to the minutes of a stop it hides, filled at the earlier machine's speed */
const W_r30inde_cover=(p,x)=>V3_r30inde(qd(x,Q(p.v)),[[qd(x,Q(p.l)),'the later machine’s speed is used, though it is the one stopped'],[qd(x,Q(p.l-p.v)),'the difference in speed is used, as in emptying the table'],[qd(x,Q(p.v+p.l)),'the two speeds are added'],[qd(x,Q(2*p.v)),'the table is taken to fill from both ends']]);
T('30·inde.cover','30·inde','items','minutes','the cover technique',
  q=>{ const c=pk([[300,360],[300,420],[200,240],[240,300],[400,480]].filter(([v,l])=>{ const r=qd(q.v,Q(v)); return nice(r)&&OK_r30inde(r)&&qf(r)>=1&&qf(r)<=120&&W_r30inde_cover({v,l},q.v).length===3; })); return c?{v:c[0],l:c[1]}:null; },
  p=>'that is the room on an accumulation table, in bottles, between a filler running '+p.v+' bottles a minute and a labeller that runs '+p.l+' a minute; when the labeller stops the filler fills onto the table, so the stop the table hides is the room over the filler’s speed: find it in minutes',
  (p,x)=>qd(x,Q(p.v)),W_r30inde_cover);
/* recovery: bottles left on a table after a stop to the minutes the later machine takes to clear them, at the difference in speed */
const W_r30inde_rec=(p,x)=>V3_r30inde(qd(x,Q(p.l-p.v)),[[qd(x,Q(p.l)),'the labeller’s full speed is used, as if nothing more arrived'],[qd(x,Q(p.v)),'the filler’s speed is used'],[qd(x,Q(p.l+p.v)),'the two speeds are added'],[qm(x,Q(p.l-p.v)),'the bottles are multiplied by the difference']]);
T('30·inde.recover','30·inde','items','minutes','the recovery technique',
  q=>{ const c=pk([[300,360],[300,420],[240,300],[400,480],[200,240]].filter(([v,l])=>{ const r=qd(q.v,Q(l-v)); return nice(r)&&OK_r30inde(r)&&qf(r)>=1&&qf(r)<=240&&W_r30inde_rec({v,l},q.v).length===3; })); return c?{v:c[0],l:c[1]}:null; },
  p=>'that is how many bottles stand on an accumulation table after a labeller stop; the labeller clears them at '+p.l+' a minute while the filler still sends '+p.v+' a minute onto it, so they go at the difference in speed: find in minutes how long the table takes to empty',
  (p,x)=>qd(x,Q(p.l-p.v)),W_r30inde_rec);
//@src
S('30·inde.s_table','30·inde','items','room on an accumulation table',()=>{ const n=pk([600,900,1200,1500,1800,2400,3000]), w=pk(WHO); return {v:Q(n),story:w+' looks over the accumulation table on a bottling line at '+AT()+': it has room for '+n.toLocaleString('en-US')+' bottles.'}; });
S('30·inde.s_left','30·inde','items','bottles left after a stop',()=>{ const n=pk([300,600,900,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' counts the bottles standing on an accumulation table at '+AT()+' just as the labeller restarts: '+n.toLocaleString('en-US')+'.'}; });
