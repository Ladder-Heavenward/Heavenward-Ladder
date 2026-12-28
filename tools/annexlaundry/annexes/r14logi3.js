/* 14·logi3 What Speed Moves the Most? (logistics, rung 14). Techniques: stream, gap, ripple, block, wave, sea-speed.
   Numbers only from the page: walkers 84 metres a minute free, packed at 5 a square metre, top flow 105 at 2.5; a car 7.5 m, braking
   5 m/s², best speed the root of twice the braking times the fixed length; a dip of 10 km/h passed on at 1.25 or 0.8; trains 400 m with
   a 100 m margin braking at 0.5, headway v + 500/v; lights every 300 m, cycle 60 s, 15 m/s, offsets 20, 40, 0, 20; fuel a third of the
   900 000 left after port costs at the best speed, which falls by the root of the fuel price's rise. Other lengths, rates and prices are cases.
   All techniques linked. */
//@nl
const W_r14logi3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stream: speed falls in a line with crowding, so the top flow comes at half the packed crowding and half the free speed */
nl('14·logi3.top',{cite:'the stream technique',mk:()=>({k:pick([4,5,6])}),
  say:(p,x,nm)=>'walkers in a corridor go '+nm+' metres a minute when it is empty and stand still when it is packed at '+p.k+' people a square metre, slowing in a straight line between; give the most people a minute that cross each metre of its width',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qm(x,Q(p.k,4)):null,
  w:(x,p)=>W_r14logi3(qm(x,Q(p.k,4)),[['the packed crowding is taken at the free speed',qm(x,Q(p.k))],['only one of the two halves is taken',qm(x,Q(p.k,2))],['the crowding is left out',qd(x,Q(4))]]),
  ln:(x,p,r)=>(p.k)+'/2 × '+qs(x)+'/2 = '+r});
/* ripple: a dip in speed passed down a line, each follower's dip the ripple factor times the one ahead's */
nl('14·logi3.ripple',{cite:'the ripple technique',mk:()=>({r:pick([Q(5,4),Q(4,5),Q(3,2),Q(1,2),Q(2),Q(2,3)]),n:pick([2,3])}),
  say:(p,x,nm)=>'the first car in a line dips '+nm+' km/h in speed, and each follower, reacting late or gently, dips '+qs(p.r)+' times the one ahead; give the dip of the '+(p.n===2?'third':'fourth')+' car, in km/h',
  f:(x,p)=>qpos(x)&&qlt(x,Q(100))?qm(x,qpow(p.r,p.n)):null,
  w:(x,p)=>W_r14logi3(qm(x,qpow(p.r,p.n)),[['one car too many is counted',qm(x,qpow(p.r,p.n+1))],['one car too few is counted',qm(x,qpow(p.r,p.n-1))],['the factor is multiplied by the cars, not raised',qm(x,qm(p.r,Q(p.n)))],['the dip is taken to pass on unchanged',x]]),
  ln:(x,p,r)=>qs(x)+' × ('+qs(p.r)+')'+(p.n===2?'²':'³')+' = '+r});
/* wave: a light's offset is its distance over the speed, less whole cycles */
nl('14·logi3.offset',{cite:'the wave technique',mk:()=>pick([{v:15,C:60},{v:10,C:60},{v:20,C:90},{v:12,C:40},{v:15,C:90},{v:10,C:40}]),
  say:(p,x,nm)=>'a light on an avenue stands '+nm+' metres past the first, every light has a cycle of '+p.C+' seconds, and the wave is set for '+p.v+' metres a second; give its offset in seconds, after whole cycles are taken off',
  f:(x,p)=>{ const n=wh(x); if(!n||n<50||n>3000) return null; const t=qd(x,Q(p.v)), k=Math.floor(t.p/(t.q*p.C)); const o=qsub(t,Q(k*p.C)); return k>=1&&qpos(o)?o:null; },
  w:(x,p)=>{ const t=qd(x,Q(p.v)), k=Math.floor(t.p/(t.q*p.C)), o=qsub(t,Q(k*p.C)); return W_r14logi3(o,[['whole cycles are not taken off',t],['the offset is taken from the cycle’s end',qsub(Q(p.C),o)],['one cycle too few is taken off',qa(o,Q(p.C))],['half cycles are taken off',qsub(t,Q(Math.floor(2*t.p/(t.q*p.C))*p.C/2))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.v+' = '+qs(qd(x,Q(p.v)))+' s, less whole cycles of '+p.C+' = '+r});
sd('14·logi3.counts','14·logi3','speeds, dips and distances',()=>pick([pick([84,60,72,90]),pick([8,10,12,16,20]),pick([300,600,900,1200,1500])]));
//@st
const F_r14logi3=a=>a.p/a.q;
const D_r14logi3=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const RT_r14logi3=v=>{ if(!v||!(v.p>0)) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
const SI_r14logi3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14logi3=(r,c,si)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||(si?!SI_r14logi3(v):(v.q>12||v.p>60000))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* gap: metres of fixed length (car and standing room) to the speed that carries most, the root of twice the braking times it */
T('14·logi3.best','14·logi3','metres','metres a second','the gap technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14logi3(q.v)>200) return null; const b=pk([5,4,2,8,6,3,Q(9,2)].map(b=>typeof b==='number'?Q(b):b).filter(b=>{ const v=RT_r14logi3(qm(Q(2),qm(b,q.v))); return v&&nice(v); })); return b?{b}:null; },
  p=>'that is the fixed length each car takes with its standing room; drivers also leave a reaction gap and room to stop, braking at '+D_r14logi3(p.b)+' metres a second each second, so the headway has a part that falls with speed and a part that rises: find the speed that carries most, in metres a second',
  (p,x)=>RT_r14logi3(qm(Q(2),qm(p.b,x))),
  (p,x)=>{ const v=RT_r14logi3(qm(Q(2),qm(p.b,x))); return V_r14logi3(v,[[qm(Q(2),qm(p.b,x)),'the root is not taken'],[RT_r14logi3(qm(p.b,x)),'the 2 is left out'],[qm(v,Q(2)),'both parts of the headway are counted in the speed'],[qd(v,Q(2)),'the root is halved'],[RT_r14logi3(qd(x,qm(Q(2),p.b))),'the length is divided by twice the braking']],1); });
/* block: metres of train length and margin to the least headway with a moving block, twice the root of that length over twice the braking */
T('14·logi3.head','14·logi3','metres','seconds','the block technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r14logi3(q.v)<50||F_r14logi3(q.v)>5000) return null; const b=pk([Q(1,2),Q(1),Q(2,5),Q(5,8),Q(9,10)].filter(b=>{ const h=RT_r14logi3(qd(q.v,qm(Q(2),b))); return h&&nice(qm(h,Q(2))); })); return b?{b}:null; },
  p=>'that is a train’s length plus the margin kept behind it; on a moving block each train keeps its braking distance, braking at '+D_r14logi3(p.b)+' metres a second each second, plus that length, so its headway is the gap over the speed: find the least headway, at the best speed, in seconds',
  (p,x)=>qm(RT_r14logi3(qd(x,qm(Q(2),p.b))),Q(2)),
  (p,x)=>{ const h=RT_r14logi3(qd(x,qm(Q(2),p.b))); return V_r14logi3(qm(h,Q(2)),[[h,'only one of the two equal parts is counted'],[qd(x,qm(Q(2),p.b)),'the root is not taken'],[RT_r14logi3(qm(x,qm(Q(2),p.b))),'the best speed is given as the headway'],[qm(h,Q(4)),'a fixed block’s two whole lengths are counted']],1); });
/* sea-speed: knots of best speed to the best speed when fuel's price changes, falling by the root of the price's rise */
T('14·logi3.slow','14·logi3','knots','knots','the sea-speed technique',
  q=>{ if(!(q.v.p>0)||F_r14logi3(q.v)>40) return null; const c=pk([[Q(4),Q(1,2),'four times'],[Q(9,4),Q(2,3),'two and a quarter times'],[Q(16,9),Q(3,4),'sixteen ninths of'],[Q(1,4),Q(2),'a quarter of'],[Q(4,9),Q(3,2),'four ninths of']].filter(c=>nice(qm(q.v,c[1])))); return c?{k:c[0],r:c[1],t:c[2]}:null; },
  p=>'that is the speed that earns most a day for a ship whose fuel burn a day goes as the cube of its speed; the price of fuel becomes '+p.t+' what it was: find the new best speed, in knots',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r14logi3(qm(x,p.r),[[qd(x,p.k),'the speed is taken to fall in step with the price'],[qd(x,p.r),'the root is turned the wrong way'],[x,'the price is taken not to move the best speed'],[qm(x,qm(p.r,p.r)),'the speed is divided by the price’s rise squared, not its root']]));
/* sea-speed: dollars left after port costs to the fuel bill at the best speed, a third of it */
T('14·logi3.fuel','14·logi3','dollars','dollars','the sea-speed technique',
  q=>q.v.p>0&&F_r14logi3(q.v)>=30&&nice(qd(q.v,Q(3)))?{}:null,
  ()=>'that is the freight a voyage pays less its port charges, for a ship whose fuel burn a day goes as the cube of its speed; at the speed that earns most a day the voyage’s fuel takes one share of it in three: find the fuel bill at that speed, in dollars',
  (p,x)=>qd(x,Q(3)),
  (p,x)=>V_r14logi3(qd(x,Q(3)),[[qd(x,Q(2)),'fuel is taken as half, as in equal parts'],[qm(x,Q(2,3)),'what is left after fuel is given'],[x,'all of it is taken for fuel'],[qd(x,Q(4)),'fuel is taken as a quarter']]));
//@src
S('14·logi3.s_car','14·logi3','metres','a car with its standing room',()=>{ const n=pk([Q(8),Q(9),Q(10),Q(25,2),Q(9,2),Q(15,2)]), w=pk(WHO); return {v:n,story:w+' measures the road one car takes with its standing room in a queue at '+AT()+': '+D_r14logi3(n)+' metres.'}; });
S('14·logi3.s_train','14·logi3','metres','a train and its margin',()=>{ const n=pk([200,400,500,800,900]), w=pk(WHO); return {v:Q(n),story:w+' adds a train’s length to the margin kept behind it at '+AT()+': '+n+' metres.'}; });
