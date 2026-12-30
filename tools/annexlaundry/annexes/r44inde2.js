/* 44·inde2 How Can One Product Family Be Built in a Thousand Versions? (industrial engineering, rung 44). Techniques: platform,
   late-finish, mixed-model, spacing.
   Numbers only from the page: chairs with 3 × 2 × 2 × 2 × 4 × 12 = 1152 versions, 6 frame builds of 192; weekly orders with a
   spread of 200 drills in each of 4 markets, two spreads of safety stock: 1600 apart, 2 × 200 × √4 = 800 pooled; six petrol mowers
   to every four battery, a beat of 60 s, mixed total 192 s and ⌈192 ÷ 60⌉ = 4 stations; sunroof 80 s, plain 50 s, one car every 60 s,
   drift +20 or −10. Other option counts, task times, beats and markets are made-up cases.
   Stations: late-finish (items of spread to items of pooled safety stock), spacing (seconds of a heavy job to seconds into the
   station when the second heavy car in a row finishes). */
//@nl
const W_r44inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PR_r44inde2=a=>a.reduce((s,v)=>s*v,1), SU_r44inde2=a=>a.reduce((s,v)=>s+v,0);
/* platform: versions are the product of the option counts */
nl('44·inde2.versions',{cite:'the platform technique',mk:()=>({c:pick([[3,2,2,2,4],[3,2,2,2],[2,2,4],[3,2,4],[2,2,2,3],[4,3,2]])}),
  say:(p,x,nm)=>'a product family has options of '+p.c.join(', ')+' kinds, and a last option of '+nm+' kinds, every one fitting the same fixed points; give how many versions a buyer can choose from',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*PR_r44inde2(p.c)<=999?Q(n*PR_r44inde2(p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r44inde2(Q(n*PR_r44inde2(p.c)),[['the option counts are added, not multiplied',n+SU_r44inde2(p.c)],['the last option is taken to add only its own kinds',n+PR_r44inde2(p.c)],['the last option is left out',PR_r44inde2(p.c)]]); },
  ln:(x,p,r)=>p.c.join(' × ')+' × '+qs(x)+' = '+r});
/* platform: the family's versions, each early build carrying the same count of versions */
nl('44·inde2.platform',{cite:'the platform technique',mk:()=>pick([{e:[3,2]},{e:[2,2]},{e:[3,4]},{e:[2,3]},{e:[4,2]}]),
  say:(p,x,nm)=>'a family is built on frames that fix '+p.e[0]+' kinds of mechanism and '+p.e[1]+' kinds of back early, the other options all fitted late, and each frame build carries '+nm+' versions; give how many versions the family has',
  f:(x,p)=>{ const n=wh(x), e=p.e[0]*p.e[1]; return n!==null&&n>=2&&n*e<=999?Q(n*e):null; },
  w:(x,p)=>{ const n=wh(x), e=p.e[0]*p.e[1]; return W_r44inde2(Q(n*e),[['the early counts are added, not multiplied',n*(p.e[0]+p.e[1])],['only the mechanisms are taken as early',n*p.e[0]],['the frame builds are added, not multiplied',n+e]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.e[0]+' × '+p.e[1]+' = '+r});
/* late-finish: n independent markets pooled at one generic stock need 1/√n of the stock held apart */
nl('44·inde2.pool',{cite:'the late-finish technique',mk:()=>({}),
  say:(p,x,nm)=>nm+' markets with independent weekly orders of one spread each are served from one generic stock, finished late; give the pooled safety stock as a share of the stock held apart',
  f:x=>{ const n=wh(x); if(n===null||n<2) return null; const s=Math.round(Math.sqrt(n)); return s*s===n&&s<=12?Q(1,s):null; },
  w:x=>{ const n=wh(x), s=Math.round(Math.sqrt(n)); return W_r44inde2(Q(1,s),[['the spreads are taken to fall as the count, not its root',Q(1,n)],['pooling is taken to save nothing',Q(1)],['the saving is given, not the stock kept',Q(s-1,s)]]); },
  ln:(x,p,r)=>'√'+qs(x)+' ÷ '+qs(x)+' = 1 ÷ √'+qs(x)+' = '+r});
/* mixed-model: a task's time weighted by the mix, six petrol to every four battery */
nl('44·inde2.mix',{cite:'the mixed-model technique',mk:()=>pick([{b:0},{b:10},{b:25},{b:30},{b:40},{b:50}]),
  say:(p,x,nm)=>'a line builds six petrol mowers to every four battery ones; a task takes '+nm+' s on a petrol mower and '+(p.b?p.b+' s on a battery one':'is not done on a battery one')+'; give its time weighted by the mix, in seconds',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>=5&&t<=200?Q(6*t+4*p.b,10):null; },
  w:(x,p)=>{ const t=wh(x); return W_r44inde2(Q(6*t+4*p.b,10),[['the two times are averaged as if the models came equally',Q(t+p.b,2)],['the shares are swapped',Q(4*t+6*p.b,10)],['the petrol time is used for every mower',t]]); },
  ln:(x,p,r)=>'(6 × '+qs(x)+' + 4 × '+p.b+') ÷ 10 = '+r});
/* mixed-model: the fewest stations, the mixed total over the beat, rounded up */
nl('44·inde2.stations',{cite:'the mixed-model technique',mk:()=>({c:pick([40,45,50,60])}),
  say:(p,x,nm)=>'a mixed-model line’s tasks, weighted by the mix, add to '+nm+' s, and it makes one product every '+p.c+' s; give the fewest stations it can be balanced on',
  f:(x,p)=>{ const t=wh(x); return t!==null&&t>p.c&&t<=40*p.c?Q(Math.ceil(t/p.c)):null; },
  w:(x,p)=>{ const t=wh(x), r=Math.ceil(t/p.c); return W_r44inde2(Q(r),[['the count is rounded down, leaving work with no station',Math.floor(t/p.c)],['the stations are taken as a fraction',t%p.c?Q(t,p.c):null],['a station is added for the second model',r+1]]); },
  ln:(x,p,r)=>'⌈'+qs(x)+' ÷ '+p.c+'⌉ = '+r});
/* spacing: k heavy cars in a row push the drift by the overrun each; the last finishes (k − 1)(h − c) + h into the station */
nl('44·inde2.drift',{cite:'the spacing technique',mk:()=>pick([{h:80,c:60},{h:75,c:60},{h:90,c:60},{h:70,c:50},{h:60,c:45}]),
  say:(p,x,nm)=>'a line moves one car every '+p.c+' s, a heavy car takes '+p.h+' s of work at one station, and '+nm+' heavy cars come in a row, the first starting at the station’s start; give how many seconds into the station the last of them finishes',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=2&&k<=10?Q((k-1)*(p.h-p.c)+p.h):null; },
  w:(x,p)=>{ const k=wh(x); return W_r44inde2(Q((k-1)*(p.h-p.c)+p.h),[['the overrun is counted for the last car too',k*(p.h-p.c)+p.h],['only the first heavy car is looked at',p.h],['the whole job, not its overrun, is added for each car before',(k-1)*p.h+p.h]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) × ('+p.h+' − '+p.c+') + '+p.h+' = '+r});
sd('44·inde2.counts','44·inde2','option counts, markets and cars in a row',()=>pick([pick([2,3,4,5,6,8,10,12]),pick([4,9,16,25,36]),pick([96,192,288,48,24])]));
//@st
const ok_r44inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r44inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r44inde2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* late-finish: the spread of one market's weekly orders to the safety stock pooled at one generic object, 2 × spread × √n */
T('44·inde2.safety','44·inde2','items','items','the late-finish technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1||q.v.p>20000) return null; const n=pk([4,9,16].filter(n=>{ const r=qm(q.v,Q(2*Math.sqrt(n))); return nice(r)&&ok_r44inde2(r); })); return n?{n,s:Math.sqrt(n)}:null; },
  p=>'that is the spread of one market’s weekly orders; '+p.n+' markets with such spreads, independent of each other, are served from one generic stock finished late, holding two spreads of safety stock, and spreads add in squares: find the pooled safety stock in items',
  (p,x)=>qm(x,Q(2*p.s)),
  (p,x)=>V_r44inde2(qm(x,Q(2*p.s)),[[qm(x,Q(2*p.n)),'the stocks are held apart and summed'],[qm(x,Q(p.s)),'one spread of safety stock is held, not two'],[qm(x,Q(2,p.s)),'the pooled stock is taken to fall with the root of the markets']]));
/* spacing: seconds of a heavy job, on a line moving one car every c s, to how far into the station the second heavy car in a row finishes */
T('44·inde2.second','44·inde2','seconds','seconds','the spacing technique',
  (q,z)=>{ if(!(q.v.p>0)||q.v.q>2) return null; const c=pk([45,50,60].filter(c=>qf(q.v)>c&&qf(q.v)<2*c)); return c?{c}:null; },
  p=>'that is how long a heavy car’s work takes at one station of a line that moves one car every '+p.c+' s; two heavy cars come in a row, the first starting at the station’s start, so the second starts late by the first one’s overrun: find how many seconds into the station the second finishes',
  (p,x)=>qa(qm(x,Q(2)),Q(-p.c)),
  (p,x)=>V_r44inde2(qa(qm(x,Q(2)),Q(-p.c)),[[x,'only the first heavy car is looked at'],[qm(x,Q(2)),'the second car is taken to start after the whole first job'],[qa(x,Q(-p.c)),'only the overrun is given, not the finish']]),{par:1});
//@src
S('44·inde2.s_spread','44·inde2','items','the spread of a market’s orders',()=>{ const n=pk([50,100,150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' studies a year of weekly orders for power drills in one market at '+AT()+': they spread by '+n+' drills about their mean.'}; });
S('44·inde2.s_heavy','44·inde2','seconds','a heavy option’s work',()=>{ const n=pk([70,75,80,90]), w=pk(WHO); return {v:Q(n),story:w+' times the fitting of a sunroof at one station of a trim line at '+AT()+': '+n+' seconds.'}; });
