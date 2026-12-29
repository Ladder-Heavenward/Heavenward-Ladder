/* 21·stat How Can a Shadow or a Scrap of Evidence Tell What Happened? (statistics, rung 21). Techniques: print, track, shadow-date,
   moon-age, lost-stream. Numbers only from the page: a 30.0 cm boot leaves a 31.2 cm print, stretch 1.04; 1 in 20 and 1 in 4 wear marks
   give 1 in 80; wheelbase = root(front arc² − back arc²); a 4.0 m post with a 3.0 m shadow, tan h = 4/3; the sun 15° an hour; lit share
   (1 − cos e)/2; the moon gains a turn in about 29.5 days; wage 30,000, chance 0.98, money 5%, 30,000 × 0.98 ÷ 1.05 = 28,000, one ratio
   for the years. Other boots, arcs, posts, slants, chances, rates and ratios are made-up cases; trig only at 3-4-5, 5-12-13, 7-24-25
   and exact cosines (60°, 90°, 120°, 180°).
   No link: the track width and the tyre once round only rule machines out (and the across is the round over π, never exact); the
   sun's overhead latitude from sin δ = cos 40°·N + sin 40°·U is not exact at 40°. */
//@nl
const W_r21stat=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* print: two wear marks carried by 1 in n and 1 in k boots of the kind, the one not changing the other's chance: 1 in n·k carry both */
nl('21·stat.marks',{cite:'the print technique',mk:()=>({k:pick([2,3,4,5,10])}),
  say:(p,x,nm)=>'among boots of one make and size, 1 in '+nm+' carries one wear mark and 1 in '+p.k+' another, and the one mark does not change the other’s chance; give the n of “1 in n” boots that carry both',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W_r21stat(Q(n*p.k),[['the chances are added, not multiplied',Q(n+p.k)],['only the rarer mark is counted',Q(Math.max(n,p.k))],['the “1 in” numbers are divided',n%p.k===0?Q(n/p.k):null],['the second chance is counted twice',Q(n*p.k*p.k)]]); },
  ln:(x,p,r)=>'1/'+qs(x)+' × 1/'+p.k+' = 1/'+r+', so 1 in '+r});
/* moon-age: the lit share of the moon's face, (1 − cos e)/2, at an angle from the sun with an exact cosine */
nl('21·stat.lit',{cite:'the moon-age technique',mk:()=>({}),
  say:(p,x,nm)=>'the moon stands '+nm+' degrees round the sky from the sun, counted from new moon; give the share of its face that is lit, (1 − cos e)/2',
  f:x=>{ const c={60:Q(1,2),90:Q(0),120:Q(-1,2),180:Q(-1),240:Q(-1,2),270:Q(0),300:Q(1,2)}[wh(x)]; return c?qm(qsub(Q(1),c),Q(1,2)):null; },
  w:x=>{ const n=wh(x), c={60:Q(1,2),90:Q(0),120:Q(-1,2),180:Q(-1),240:Q(-1,2),270:Q(0),300:Q(1,2)}[n], r=qm(qsub(Q(1),c),Q(1,2)); return W_r21stat(r,[['the dark share, (1 + cos e)/2, is given',qm(qa(Q(1),c),Q(1,2))],['the angle’s share of a whole turn is taken as the lit share',Q(n,360)],['the angle’s share of half a turn is taken, as if lit grew evenly from new to full',n<=180?Q(n,180):Q(360-n,180)],['the halving is forgotten',qsub(Q(1),c)]]); },
  ln:(x,p,r)=>{ const c={60:'1/2',90:'0',120:'−1/2',180:'−1',240:'−1/2',270:'0',300:'1/2'}[wh(x)]; return '(1 − cos '+qs(x)+'°) ÷ 2 = (1 − ('+c+')) ÷ 2 = '+r; }});
sd('21·stat.counts','21·stat','“1 in” counts and moon angles',()=>pick([pick([4,5,8,10,20,25]),pick([60,90,120,180,240,270,300])]));
//@st
const D_r21stat=v=>{ let m=v.p/v.q; if(!(m>0)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const V_r21stat=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!D_r21stat(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const ok_r21stat=v=>nice(v)&&D_r21stat(v)&&v.p/v.q<=99999;
/* print: centimetres of boot to centimetres of print, by the stretch read off a known boot in the same ground */
T('21·stat.stretch','21·stat','centimetres','centimetres','the print technique',
  q=>{ const c=pk([[30,'30.0','31.2',Q(26,25),Q(6,5)],[25,'25.0','26.0',Q(26,25),Q(1)],[20,'20.0','21.0',Q(21,20),Q(1)],[24,'24.0','25.0',Q(25,24),Q(1)],[30,'30.0','31.5',Q(21,20),Q(3,2)],[30,'30.0','33.0',Q(11,10),Q(3)],[20,'20.0','22.0',Q(11,10),Q(2)],[25,'25.0','27.5',Q(11,10),Q(5,2)]].filter(c=>qf(q.v)>=2&&qf(q.v)<=200&&ok_r21stat(qm(q.v,c[3])))); return c?{a:c[1],b:c[2],k:c[3],d:c[4]}:null; },
  p=>'that is the length of a boot’s sole; a known boot '+p.a+' cm long, pressed into the same ground the same day, left a print '+p.b+' cm long, and the ground stretches every print by that same ratio: find the print this boot is expected to leave, in centimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21stat(qm(x,p.k),[[x,'the print is taken to be as long as the boot'],[qd(x,p.k),'the stretch is turned over, known boot over its print'],[qa(x,p.d),'the slump is added as a fixed length, not as a ratio'],[qm(x,qm(p.k,p.k)),'the stretch is used twice']]));
/* track: metres of the front wheel's arc radius in a turn to metres of wheelbase, root of front² − back², on an exact right triangle */
T('21·stat.base','21·stat','metres','metres','the track technique',
  (q,c)=>{ const o=[[4,3,5],[12,5,13],[24,7,25],[15,8,17]].filter(([a,b,h])=>ok_r21stat(qm(q.v,Q(a,h)))&&ok_r21stat(qm(q.v,Q(b,h)))&&qf(q.v)<=60); const t=pk(o); return t?{back:qm(q.v,Q(t[0],t[2])),wb:qm(q.v,Q(t[1],t[2]))}:null; },
  p=>'that is the radius of the arc a front wheel ran on where a machine turned; the back wheel on the same side ran on an arc of '+String(Number(qf(p.back).toFixed(6)))+' m, and front wheel, back wheel and the turn’s centre make a right angle at the back wheel (18a4): find the wheelbase in metres',
  (p,x)=>p.wb,
  (p,x)=>V_r21stat(p.wb,[[qa(x,qm(p.back,Q(-1))),'the radii are taken away, not their squares'],[qa(qm(x,x),qm(qm(p.back,p.back),Q(-1))),'the root is forgotten'],[p.back,'the back arc’s radius is taken as the wheelbase'],[qm(qa(x,p.back),Q(1,2)),'the two radii are averaged']]));
/* shadow-date: metres of upright post to metres of shadow on level ground, shadow = height ÷ tan h */
T('21·stat.shadow','21·stat','metres','metres','the shadow-date technique',
  q=>{ const c=pk([[4,3,5],[3,4,5],[12,5,13],[5,12,13],[24,7,25]].filter(([a,b,h])=>qf(q.v)<=200&&ok_r21stat(qm(q.v,Q(b,a))))); return c?{a:c[0],b:c[1],h:c[2]}:null; },
  p=>'that is the height of an upright post on level ground, and the sun stands so high that its height’s tangent is '+p.a+'/'+p.b+', rise over run (21m2): find the length of the post’s shadow in metres',
  (p,x)=>qm(x,Q(p.b,p.a)),
  (p,x)=>V_r21stat(qm(x,Q(p.b,p.a)),[[qm(x,Q(p.a,p.b)),'the tangent is turned over, the height multiplied by it'],[qm(x,Q(p.h,p.a)),'the sun’s ray from the post’s top to the shadow’s tip is found, not the shadow'],[x,'the shadow is taken as long as the post'],[qm(x,Q(p.b,p.h)),'the cosine is used in place of the tangent']]));
/* shadow-date: degrees of the sun's hour turn to minutes from the sun's noon, 15° an hour */
T('21·stat.hour','21·stat','degrees of angle','minutes','the shadow-date technique',
  q=>qf(q.v)>0&&qf(q.v)<=90&&ok_r21stat(qm(q.v,Q(4)))?{}:null,
  ()=>'that is how far the sun’s hour turn stands from its noon, read from the east part of its arrow, and the sun turns 15° an hour: find how many minutes from the sun’s noon the picture was taken',
  (p,x)=>qm(x,Q(4)),
  (p,x)=>V_r21stat(qm(x,Q(4)),[[qd(x,Q(15)),'the hours are found and given as minutes'],[qm(x,Q(15)),'the degrees are multiplied by 15, not divided'],[qm(x,Q(60)),'each degree is taken as an hour, sixty minutes']]));
/* moon-age: degrees the moon has gained on the sun to hours since new moon, a turn in 29.5 days = 708 hours */
T('21·stat.moon','21·stat','degrees of angle','hours','the moon-age technique',
  q=>qf(q.v)>0&&qf(q.v)<360&&ok_r21stat(qm(q.v,Q(59,30)))?{}:null,
  ()=>'that is how far the moon has gained on the sun round the sky since new moon, and it gains a whole turn of 360° in about 29.5 days, which is 708 hours: find the hours since new moon',
  (p,x)=>qm(x,Q(59,30)),
  (p,x)=>V_r21stat(qm(x,Q(59,30)),[[qm(x,Q(2)),'the cycle is taken as 30 days, 12° a day'],[qm(x,Q(59,15)),'the 29.5 days are taken for half a turn, new moon to full'],[qm(qa(Q(360),qm(x,Q(-1))),Q(59,30)),'the angle is counted the other way round, as if to the next new moon'],[qm(x,Q(30,59)),'the rate is turned over']]));
/* lost-stream: dollars of one year's wage to dollars counted now, times the chance it would be earned, over 1 + the rate */
T('21·stat.now','21·stat','dollars','dollars','the lost-stream technique',
  q=>{ const c=pk([['0.98','5%',Q(49,50),Q(21,20)],['0.96','20%',Q(24,25),Q(6,5)],['0.9','20%',Q(9,10),Q(6,5)],['0.99','10%',Q(99,100),Q(11,10)],['0.84','5%',Q(21,25),Q(21,20)]].filter(c=>qf(q.v)>=100&&ok_r21stat(qd(qm(q.v,c[2]),c[3])))); return c?{ps:c[0],rs:c[1],p:c[2],r:c[3]}:null; },
  p=>'that is a wage that would have been paid at the end of the coming year; the chance it would have been earned is '+p.ps+', and money earns '+p.rs+' a year, so a sum a year away is counted now by dividing by one plus the rate: find what it is worth now, in dollars',
  (p,x)=>qd(qm(x,p.p),p.r),
  (p,x)=>V_r21stat(qd(qm(x,p.p),p.r),[[qm(x,p.p),'the waiting is not counted'],[qd(x,p.r),'the chance is left out'],[qm(qm(x,p.p),p.r),'the rate multiplies instead of dividing'],[x,'the wage is added up plainly, as it stands']]));
/* lost-stream: dollars of the first year counted now to dollars for n years, a ratio sum a(1 − qⁿ)/(1 − q) */
T('21·stat.stream','21·stat','dollars','dollars','the lost-stream technique',
  (q,c)=>{ const o=[]; [[Q(1,2),'1/2'],[Q(3,4),'3/4'],[Q(4,5),'4/5'],[Q(9,10),'9/10'],[Q(2,3),'2/3']].forEach(([r,rs])=>[2,3].forEach(n=>{ let s=Q(0),t=Q(1); for(let i=0;i<n;i++){ s=qa(s,t); t=qm(t,r); } const v=qm(q.v,s); if(qf(q.v)>=100&&ok_r21stat(v)) o.push({r,rs,n,s,t}); })); return o.length?pk(o):null; },
  p=>'that is the first year’s lost wage counted now; growth, chance and waiting together make each later year’s worth now '+p.rs+' of the year before, so the years form one ratio sum: find the whole sum now for '+p.n+' years, in dollars',
  (p,x)=>qm(x,p.s),
  (p,x)=>V_r21stat(qm(x,p.s),[[qm(x,Q(p.n)),'the years are added up plainly, each at the first year’s worth'],[qd(x,qa(Q(1),qm(p.r,Q(-1)))),'the sum is run on for ever, not for '+p.n+' years'],[qm(x,qa(p.s,p.t)),'one year too many is counted'],[qm(x,qa(Q(1),qm(p.t,Q(-1)))),'the division by one less the ratio is forgotten']]));
//@src
S('21·stat.s_boot','21·stat','centimetres','a boot’s sole',()=>{ const n=pk([20,24,25,26,28,30]), w=pk(WHO); return {v:Q(n),story:w+' measures the sole of a missing walker’s spare boot at '+AT()+': it is '+n+' cm long.'}; });
S('21·stat.s_post','21·stat','metres','an upright post',()=>{ const n=pk([3,4,5,6,8,12]), w=pk(WHO); return {v:Q(n),story:w+' finds on a plan, at '+AT()+', that a lamp post seen in an old photograph is '+n+' m tall.'}; });
S('21·stat.s_wage','21·stat','dollars','a lost wage',()=>{ const n=pk([20000,24000,30000,36000,40000]), w=pk(WHO); return {v:Q(n),story:w+' looks over a ferry pilot’s pay at '+AT()+': the wage was '+n.toLocaleString('en-US')+' dollars a year.'}; });
