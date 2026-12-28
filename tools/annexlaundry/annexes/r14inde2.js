/* 14·inde2 What Cutting Speed Makes a Part Cheapest? (industrial engineering, rung 14). Techniques: tool-life, cheapest-speed, batch-time,
   drilling-jig. Numbers only from the page: v T^(1/4) = 400, twice the speed a sixteenth of the life; wear power about an eighth for
   high-speed steel, a quarter for carbide, a half for ceramic; a cutting path of 300 m, cutting minutes 300 over the speed; machine 1.5 a
   minute, 2 minutes to turn an insert, 6 a corner, so the price is 4 machine minutes and the cheapest life 3 × (2 + 4) = 18 minutes;
   40 bodies, 12 tools, 6 minutes cutting, 4 minutes clamping, tool changes by hand a minute or by magazine 3 seconds, pallet swap
   15 seconds; a drill's twist of about 10 N m taken by a side stop 40 mm out. Other speeds, prices, batches and distances are made-up cases.
   No link: the jig's worst-case error sum is hundredths of a millimetre added in a list, with nothing to carry on (its locator push is linked). */
//@nl
const W_r14inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* batch-time: the batch time is the sum over bodies of cutting, tool changes and every loading minute not hidden beside the cutting */
nl('14·inde2.batch',{cite:'the batch-time technique',mk:()=>{ const c=pick([{c:6,k:12,L:4},{c:5,k:10,L:3},{c:8,k:20,L:2},{c:4,k:8,L:3},{c:6,k:20,L:5}]); return Object.assign({pal:pick([0,1])},c); },
  say:(p,x,nm)=>'a batch of '+nm+' bodies is cut on a machining centre whose magazine changes a tool in 3 seconds; each body takes '+p.c+' minutes of cutting, '+p.k+' tool changes and '+p.L+' minutes to clamp and unclamp'+(p.pal?', and a pallet changer clamps the next body while this one is cut and swaps in 15 seconds, so only the first clamp and the last unclamp stand alone':' on a single table')+': give the batch time in minutes',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>90) return null; const t=Q(p.k,20); return p.pal?qa(Q(p.L),qm(x,qa(qa(Q(p.c),t),Q(1,4)))):qm(x,qa(qa(Q(p.c),t),Q(p.L))); },
  w:(x,p)=>{ const t=Q(p.k,20), cut=qa(Q(p.c),t); return p.pal?W_r14inde2(qa(Q(p.L),qm(x,qa(cut,Q(1,4)))),[['the loading is not hidden, as on one table',qm(x,qa(cut,Q(p.L)))],['the first clamp and the last unclamp are left out',qm(x,qa(cut,Q(1,4)))],['the swaps are left out',qa(Q(p.L),qm(x,cut))],['each tool change is taken as a minute, as by hand',qa(Q(p.L),qm(x,qa(Q(p.c+p.k),Q(1,4))))]])
    :W_r14inde2(qm(x,qa(cut,Q(p.L))),[['each tool change is taken as a minute, as by hand',qm(x,Q(p.c+p.k+p.L))],['the loading is left out, as if hidden',qm(x,cut)],['the changes and loading are counted once for the batch',qa(qm(x,Q(p.c)),qa(t,Q(p.L)))]]); },
  ln:(x,p,r)=>p.pal?p.L+' + '+qs(x)+' × ('+p.c+' + '+p.k+' × 3 s + 15 s) = '+r:qs(x)+' × ('+p.c+' + '+p.k+' × 3 s + '+p.L+') = '+r});
sd('14·inde2.batches','14·inde2','batch sizes',()=>pick([10,20,30,40,50,60,80]));
//@st
const F_r14inde2=a=>a.p/a.q;
const SI_r14inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14inde2=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||(si?!SI_r14inde2(v):(v.q>12||v.p>60000))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PW_r14inde2=(a,n)=>{ let r=Q(1); for(let i=0;i<n;i++) r=qm(r,a); return r; };
/* tool-life: minutes of edge life at one speed to the life at k times the speed, life going as one over speed to the power 1/n */
T('14·inde2.life','14·inde2','minutes','minutes','the tool-life technique',
  q=>{ if(!(q.v.p>0)||F_r14inde2(q.v)>240) return null; const c=pk([[Q(2),4,'carbide, wear power a quarter'],[Q(1,2),4,'carbide, wear power a quarter'],[Q(2),2,'ceramic, wear power a half'],[Q(3),2,'ceramic, wear power a half'],[Q(1,2),2,'ceramic, wear power a half'],[Q(3,2),2,'ceramic, wear power a half']].filter(c=>nice(qm(q.v,PW_r14inde2(qd(Q(1),c[0]),c[1]))))); return c?{k:c[0],m:c[1],s:c[2]}:null; },
  p=>'that is the life of a cutting edge at one speed, cutting minutes until its wear land reaches the set width; the edge is '+p.s+', so the speed times the life to that power stays one number: find its life at '+(qe(p.k,Q(1,2))?'half':qs(p.k)+' times')+' the speed, in minutes',
  (p,x)=>qm(x,PW_r14inde2(qd(Q(1),p.k),p.m)),
  (p,x)=>V_r14inde2(qm(x,PW_r14inde2(qd(Q(1),p.k),p.m)),[[qd(x,p.k),'the life is taken to fall in step with the speed'],[qm(x,PW_r14inde2(p.k,p.m)),'the power is turned the wrong way, so a faster edge lasts longer'],[qd(x,qm(p.k,Q(p.m))),'the speed’s ratio is multiplied by one over n, not raised to it'],[qm(x,PW_r14inde2(qd(Q(1),p.k),p.m===4?2:4)),'the wear power of the other tool material is used']]));
/* cheapest-speed: dollars of an edge's price to machine minutes, the price over the machine's rate a minute */
T('14·inde2.price','14·inde2','dollars','minutes','the cheapest-speed technique',
  q=>{ if(!(q.v.p>0)||F_r14inde2(q.v)>300) return null; const r=pk([Q(3,2),Q(2),Q(1),Q(3),Q(5,2)].filter(r=>nice(qd(q.v,r)))); return r?{r}:null; },
  p=>'that is the price of one cutting edge, a corner of an insert, and the lathe with its operator costs '+qs(p.r)+(qe(p.r,Q(1))?' dollar':' dollars')+' a minute; the cheapest-speed sheet counts the price as machine minutes: find the price in machine minutes',
  (p,x)=>qd(x,p.r),
  (p,x)=>V_r14inde2(qd(x,p.r),[[qm(x,p.r),'the price is multiplied by the machine’s rate'],[qd(p.r,x),'the rate is divided by the price'],[x,'the dollars are taken as minutes'],[qd(x,qm(p.r,Q(4))),'the price is shared over the insert’s four corners again']]));
/* cheapest-speed: minutes to change an edge to the cheapest life, (1/n − 1) times the change minutes plus the price minutes */
T('14·inde2.best','14·inde2','minutes','minutes','the cheapest-speed technique',
  q=>{ if(!(q.v.p>0)||F_r14inde2(q.v)>20) return null; const c=pk([[4,3,'a quarter'],[2,3,'a quarter'],[6,3,'a quarter'],[4,1,'a half'],[3,1,'a half'],[2,7,'an eighth']].filter(c=>nice(qm(qa(q.v,Q(c[0])),Q(c[1]))))); return c?{pm:c[0],k:c[1],n:c[2]}:null; },
  p=>'that is the time to turn an insert to a fresh corner, during which the machine stands; the edge’s price is worth '+p.pm+' machine minutes and its wear power is '+p.n+', and the cheapest life is one over n less one, times the change minutes plus the price minutes: find the cheapest edge life in minutes',
  (p,x)=>qm(qa(x,Q(p.pm)),Q(p.k)),
  (p,x)=>V_r14inde2(qm(qa(x,Q(p.pm)),Q(p.k)),[[qm(x,Q(p.k)),'the price is left out, which gives the life for the most parts an hour'],[qm(qa(x,Q(p.pm)),Q(p.k+1)),'one over n is used without taking one off'],[qa(qm(x,Q(p.k)),Q(p.pm)),'the price minutes are added after the factor'],[qa(x,Q(p.pm)),'the factor is left out']]),{par:1});
/* cheapest-speed: metres of cutting path to cutting minutes, the path over the speed */
T('14·inde2.cut','14·inde2','metres','minutes','the cheapest-speed technique',
  q=>{ if(!(q.v.p>0)||F_r14inde2(q.v)<10||F_r14inde2(q.v)>6000) return null; const v=pk([150,200,250,300,400,120].filter(v=>nice(qd(q.v,Q(v))))); return v?{v}:null; },
  p=>'that is the cutting path along a shaft, the turns times the feed each turn, and the lathe cuts at '+p.v+' metres a minute, the speed the work’s surface runs past the edge: find the cutting minutes',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r14inde2(qd(x,Q(p.v)),[[qd(Q(p.v),x),'the speed is divided by the path'],[qd(x,Q(p.v,60)),'the speed is taken a second'],[qd(qm(x,Q(2)),Q(p.v)),'the path is counted there and back'],[qm(x,Q(p.v)),'the path is multiplied by the speed']]));
/* drilling-jig: the drill's twist to the push on the side stop that takes it, twist over the stop's distance from the bore */
T('14·inde2.stop','14·inde2','newton metres of turning push','newtons','the drilling-jig technique',
  q=>{ if(!(q.v.p>0)||F_r14inde2(q.v)>500) return null; const d=pk([40,50,25,80,20,100].filter(d=>nice(qm(q.v,Q(1000,d))))); return d?{d}:null; },
  p=>'that is the twist a drill puts on a part held in a jig; the twist should land on the side stop, not on friction under the clamp, and the stop is '+p.d+' mm out from the bore: find the push on the stop in newtons',
  (p,x)=>qm(x,Q(1000,p.d)),
  (p,x)=>V_r14inde2(qm(x,Q(1000,p.d)),[[qd(x,Q(p.d)),'the distance is kept in millimetres'],[qm(x,Q(p.d,1000)),'the twist is multiplied by the distance'],[qm(x,Q(500,p.d)),'the push is shared with the pin in the bore'],[x,'the twist is taken as the push']],1));
//@src
S('14·inde2.s_path','14·inde2','metres','a shaft’s cutting path',()=>{ const n=pk([150,200,300,400,600]), w=pk(WHO); return {v:Q(n),story:w+' works out the cutting path for a steel shaft on a lathe at '+AT()+': '+n+' metres.'}; });
S('14·inde2.s_edge','14·inde2','dollars','an insert corner’s price',()=>{ const n=pk([3,4,6,8,9,12]), w=pk(WHO); return {v:Q(n),story:w+' prices one corner of a carbide insert at '+AT()+': '+n+' dollars.'}; });
