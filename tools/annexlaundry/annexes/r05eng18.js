/* 5·eng18 How Do Power and Signals Cross a Gap? (engineering, rung 5). Techniques: gap, turns, light-link, self-powered.
   Numbers only from the page: a stand coil of 400 turns and a brush coil of 100, 12 V to 3 V, 0.5 A in, 6 W, 2 A out at most;
   a light link passing 5 mA of 10, a half, 4 mA after ageing; a power burst of 10 ms and a gap of 2 ms, 2/12 = 1/6 for answering.
   Other turns, shares and times are stated cases. No link: the gap technique (choose a carrier that needs no contact) has nothing
   to count. */
//@nl
const ok_r05eng18=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
const W_r05eng18=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!ok_r05eng18(q)||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* self-powered: a burst of x ms then a gap of g ms; the tag answers in the gaps */
nl('5·eng18.answer',{cite:'the self-powered technique',mk:()=>({g:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a reader sends a power burst of '+nm+' milliseconds, then a gap of '+p.g+' millisecond'+(p.g===1?'':'s')+' in which a tag with no battery answers, over and over; give the share of the time the tag has to answer',
  f:(x,p)=>qpos(x)?ok_r05eng18(qd(Q(p.g),qa(x,Q(p.g)))):null,
  w:(x,p)=>W_r05eng18(qd(Q(p.g),qa(x,Q(p.g))),[['the gap is put over the burst, not over the whole cycle',qd(Q(p.g),x)],['the burst’s share is given, the time spent gathering power',qd(x,qa(x,Q(p.g)))],['one millisecond of the cycle is taken for the answer',qd(Q(1),qa(x,Q(p.g)))],['the whole cycle is given, not the gap’s share of it',qa(x,Q(p.g))]]),
  ln:(x,p,r)=>p.g+' ÷ ('+qs(x)+' + '+p.g+') = '+r});
/* light-link: the share a link passes after ageing, from its share when new less the points lost */
nl('5·eng18.aged',{cite:'the light-link technique',mk:()=>({d:pick([1,2,3])}),
  say:(p,x,nm)=>'a light link passes on '+nm+' tenths of its lamp’s current when new, and its lamp dims with age so that the share falls by '+p.d+' tenth'+(p.d===1?'':'s')+'; give the share, in tenths, to design for',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.d&&n<=10?Q(n-p.d):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05eng18(Q(n-p.d),[['the share when new is designed for',n],['the fall with age is added, not taken off',n+p.d],['the fall is taken off twice',n-2*p.d],['the share lost is given, not the share left',p.d]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.d+' = '+r});
sd('5·eng18.counts','5·eng18','burst times and shares in tenths',()=>pick([2,4,5,6,8,10]));
//@st
const V_r05eng18=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const TP_r05eng18=[[400,100],[200,100],[300,100],[500,100],[100,200],[100,400]];
/* turns: volts into one coil to volts in a coil that shares nearly all its field, by the ratio of turns */
T('5·eng18.volts','5·eng18','volts','volts','the turns technique',
  q=>{ if(qf(q.v)>5000) return null; const c=pk(TP_r05eng18.filter(([a,b])=>nice(qm(q.v,Q(b,a))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the changing voltage fed to a coil of '+p.a+' turns, and across a narrow gap a coil of '+p.b+' turns shares nearly all its field; the voltages go as the turns: find the voltage in the far coil, in volts',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r05eng18(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the ratio of turns is turned upside down'],[x,'the voltage is taken to cross unchanged'],[qm(x,Q(p.b*p.b,p.a*p.a)),'the ratio of turns is used twice']]));
/* turns: amps into one coil to the most amps in the far coil, stepping the opposite way to the voltage */
T('5·eng18.amps','5·eng18','amps','amps','the turns technique',
  q=>{ if(qf(q.v)>100) return null; const c=pk(TP_r05eng18.filter(([a,b])=>nice(qm(q.v,Q(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the current fed to a coil of '+p.a+' turns, and a coil of '+p.b+' turns shares nearly all its field; the voltage goes as the turns and the power in about equals the power out: find the most current in the far coil, in amps',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>V_r05eng18(qm(x,Q(p.a,p.b)),[[qm(x,Q(p.b,p.a)),'the current is stepped the same way as the voltage'],[x,'the current is taken to cross unchanged'],[qm(x,Q(p.a*p.a,p.b*p.b)),'the ratio of turns is used twice']]));
/* light-link: milliamps into the lamp to milliamps out on the far side, by the share the link passes */
T('5·eng18.light','5·eng18','milliamps','milliamps','the light-link technique',
  q=>{ if(qf(q.v)>1000) return null; const s=pk([Q(1,2),Q(2,5),Q(3,10),Q(3,5)].filter(s=>nice(qm(q.v,s)))); return s?{s}:null; },
  p=>'that is the current into the lamp of a light link, and the light cell across the clear gap lets through '+qs(p.s)+' as much on the far side, with no conductor crossing: find the current out, in milliamps',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r05eng18(qm(x,p.s),[[x,'the link is taken to pass all of its lamp’s current'],[qd(x,p.s),'the current in is divided by the share'],[qm(x,qa(Q(1),qn(p.s))),'the share lost is given, not the share passed']]));
//@src
S('5·eng18.s_stand','5·eng18','volts','a charging stand',()=>{ const n=pk([12,24,48,120,240]), w=pk(WHO); return {v:Q(n),story:w+' measures the changing voltage fed to the coil of a charging stand at '+AT()+': '+n+' volts.'}; });
S('5·eng18.s_lamp','5·eng18','milliamps','the lamp of a light link',()=>{ const n=pk([10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' measures the current into the tiny lamp of a light link at '+AT()+': '+n+' milliamps.'}; });
