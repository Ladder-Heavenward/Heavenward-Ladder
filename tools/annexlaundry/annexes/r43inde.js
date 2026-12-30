/* 43·inde Why Must Some Conveyors Let Boxes Queue? (industrial engineering, rung 43). Techniques: zone, loop, free-track,
   rolling-lane, loop-sorter.
   Numbers only from the page: zones 750 mm on 30 m of conveyor, 40 zones, a feed of 15 a minute, release at 0.5 m/s one by one
   (a zone's gap behind each, 20 a minute) or all at once (40 a minute); 420 hooks round a loop, kits of 6 and 8 (shift 4, two
   kinds reach a hook); pushers every 8 m on a chain at 12 m a minute, 480 m of chain, 60 pushers, 40 s between them, wait (8 − d)/12
   minutes; lanes ten deep, a fall of 4 cm a metre less a drag of 0.015 of the weight, g 9.8, 800 kg giving about 200 N, 9 pallets
   behind the front one; 400 trays at 0.6 m pitch, 240 m round at 2 m/s, induction 210 to chute 130 is 320 trays.
   Other zone lengths, feed rates, spacings, lane depths and loop speeds are made-up cases, said as such.
   Stations: zone (metres of conveyor to minutes of stop held), free-track (metres a minute of chain to seconds between pushers),
   loop-sorter (metres round the loop to seconds a lap), rolling-lane (kilograms of pallet to newtons of push, and newtons of one
   pallet's push to newtons on the front pallet).
   Every technique has a link. */
//@nl
const W_r43inde=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const g_r43inde=(a,b)=>b?g_r43inde(b,a%b):a;
/* loop: a kit of p kinds hung hook after hook on 420 hooks shifts by 420 on the clock of p each lap */
nl('43·inde.shift',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop has 420 hooks, and a repeating kit of '+nm+' kinds of bracket is hung one per hook; give how many places the kit shifts each lap, read on the clock of the kit’s length',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>60) return null; const s=420%n; return s>0?Q(s):null; },
  w:x=>{ const n=wh(x); return W_r43inde(Q(420%n),[['the kit’s length is taken off the remainder, giving the shift the other way',n-420%n],['the whole laps of the kit are counted instead of what is left',Math.floor(420/n)],['the kit is taken to shift by its own length each lap',n],['the shift is read as the common factor',g_r43inde(420,n)]]); },
  ln:(x,p,r)=>'420 = '+Math.floor(420/wh(x))+' · '+qs(x)+' + '+r+', so the shift is '+r});
/* loop: a hook meets only the kinds that differ from its own by multiples of gcd(420, p): p ÷ gcd(420, p) of them */
nl('43·inde.kinds',{cite:'the loop technique',mk:()=>({}),
  say:(p,x,nm)=>'a loop has 420 hooks and a repeating kit of '+nm+' kinds of bracket is hung one per hook, lap after lap; give how many of the kinds ever come round to one hook',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=99?Q(n/g_r43inde(420,n)):null; },
  w:x=>{ const n=wh(x), d=g_r43inde(420,n); return W_r43inde(Q(n/d),[['the common factor itself is given, not the kit over it',d],['every kind is taken to come round',n],['the shift each lap is given',420%n||null],['only the hook’s own kind is taken to come',1]]); },
  ln:(x,p,r)=>'gcd(420, '+qs(x)+') = '+g_r43inde(420,wh(x))+', so '+qs(x)+' ÷ '+g_r43inde(420,wh(x))+' = '+r});
/* loop-sorter: from an induction at place i to a chute at place c is c − i trays on the clock of 400 */
nl('43·inde.chute',{cite:'the loop-sorter technique',mk:()=>({i:pick([50,130,210,300,350])}),
  say:(p,x,nm)=>'a sorter loop has 400 trays counted from a mark, always running forward; an induction stands at place '+p.i+' and a chute at place '+nm+'; give how many trays on from the induction the chute lies',
  f:(x,p)=>{ const c=wh(x); if(c===null||c<1||c>=400||c===p.i) return null; return Q(((c-p.i)%400+400)%400); },
  w:(x,p)=>{ const c=wh(x), r=((c-p.i)%400+400)%400; return W_r43inde(Q(r),[['the distance is taken the other way round the loop',400-r],['the plain difference is taken, sign dropped',Math.abs(c-p.i)],['the chute’s place is taken as the distance',c],['a whole lap is added on',r+400]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.i+' on the clock of 400 = '+r});
/* rolling-lane: a lane of n slots is a ring; after k pallets in, the next goes to slot k on the clock of n */
nl('43·inde.slot',{cite:'the rolling-lane technique',mk:()=>({n:pick([10,10,8,12])}),
  say:(p,x,nm)=>'a rolling lane '+p.n+' deep is tracked as a ring of '+p.n+' slots numbered from 0, and '+nm+' pallets have gone in since the count began; give the slot the next pallet in goes to',
  f:(x,p)=>{ const k=wh(x); if(k===null||k<1||k>999) return null; const s=k%p.n; return s>0?Q(s):null; },
  w:(x,p)=>{ const k=wh(x), s=k%p.n; return W_r43inde(Q(s),[['the slots are counted from 1, so one is added',s+1],['the whole rounds of the ring are counted',Math.floor(k/p.n)],['the lane is taken to hold every pallet ever put in',k],['the slot is counted back from the front',p.n-s]]); },
  ln:(x,p,r)=>qs(x)+' on the clock of '+p.n+' = '+r});
/* free-track: d metres travelled since the last pusher leaves a wait of (spacing − d) ÷ speed */
nl('43·inde.wait',{cite:'the free-track technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain runs at 12 m a minute with a pusher every 8 m, and when a carrier is released the chain has gone '+nm+' m since the last pusher passed; give in seconds how long the carrier waits for the next',
  f:x=>!(x.p>0)||x.p>=8*x.q?null:qm(qa(Q(8),qn(x)),Q(5)),
  w:x=>W_r43inde(qm(qa(Q(8),qn(x)),Q(5)),[['the distance gone is used, not the distance left',qm(x,Q(5))],['the minutes are not turned into seconds',qd(qa(Q(8),qn(x)),Q(12))],['the whole spacing is waited for',Q(40)],['the minutes are turned into seconds by 100',qd(qm(qa(Q(8),qn(x)),Q(100)),Q(12))]]),
  ln:(x,p,r)=>'(8 − '+qs(x)+') ÷ 12 min × 60 = '+r+' s'});
/* free-track: a loop of chain holds its length over the spacing in pushers, which must be whole */
nl('43·inde.pushers',{cite:'the free-track technique',mk:()=>({s:pick([8,8,4,6,2,3,5])}),
  say:(p,x,nm)=>'a closed chain '+nm+' m long carries pushers '+p.s+' m apart; give how many pushers it carries',
  f:(x,p)=>{ const L=wh(x); return L!==null&&L>0&&L%p.s===0&&L/p.s>=2?Q(L/p.s):null; },
  w:(x,p)=>{ const L=wh(x); return W_r43inde(Q(L/p.s),[['one more is counted for the far end, as on a straight run',L/p.s+1],['the spacing is multiplied in',L*p.s],['the loop is taken as half its length, there and back',L/p.s/2]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* zone: released one by one, each carton leaves a zone's gap behind it, so the pitch is two zones */
nl('43·inde.release',{cite:'the zone technique',mk:()=>({v:pick([Q(1,2),Q(1,2),Q(1)])}),
  say:(p,x,nm)=>'a zoned conveyor runs at '+qs(p.v)+' m a second with zones '+nm+' m long, and its cartons are released one by one, each leaving a zone’s gap behind it; give how many cartons a minute leave',
  f:(x,p)=>x.p>0&&x.p<=3*x.q?qm(qd(p.v,qm(x,Q(2))),Q(60)):null,
  w:(x,p)=>W_r43inde(qm(qd(p.v,qm(x,Q(2))),Q(60)),[['they are taken as released all at once, one a zone',qm(qd(p.v,x),Q(60))],['the seconds are not turned into minutes',qd(p.v,qm(x,Q(2)))],['the gap is counted twice, three zones a carton',qm(qd(p.v,qm(x,Q(3))),Q(60))]]),
  ln:(x,p,r)=>qs(p.v)+' ÷ (2 · '+qs(x)+') × 60 = '+r});
sd('43·inde.counts','43·inde','kit sizes, places, pallets, lengths and zone lengths',()=>pick([pick([5,6,8,9,11,12,16,25]),pick([20,130,250,370,399]),pick([7,13,23,42,57]),pick([Q(3,4),Q(1,2),Q(3,2),Q(5,2),Q(6)]),pick([240,480,96,120])]));
//@st
const ok_r43inde=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r43inde=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r43inde(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* zone: metres of zoned conveyor to minutes of stop it can hold: (length ÷ zone) zones, one carton each, at a feed of r a minute */
T('43·inde.store','43·inde','metres','minutes','the zone technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)<5||qf(q.v)>300) return null; const cs=[[Q(3,4),15],[Q(3,4),10],[Q(3,4),20],[Q(1,2),10],[Q(1),12],[Q(1),20]].filter(([z,r])=>{ const n=qd(q.v,z); if(n.q!==1) return false; const m=qd(n,Q(r)); return nice(m)&&ok_r43inde(m); }); const k=pk(cs); return k?{z:k[0],r:k[1]}:null; },
  p=>'that is the length of a roller conveyor cut into zones '+qs(p.z)+' m long, each with its own drive and its own eye and holding one carton at most, fed at '+p.r+' cartons a minute; while the machine it feeds stops, the zones fill: find in minutes the stop it can hold',
  (p,x)=>qd(qd(x,p.z),Q(p.r)),
  (p,x)=>V_r43inde(qd(qd(x,p.z),Q(p.r)),[[qd(x,Q(p.r)),'each metre is taken to hold one carton'],[qm(qd(x,p.z),Q(p.r)),'the zones are multiplied by the feed'],[qd(qd(x,p.z),Q(2*p.r)),'the cartons are taken to need a zone’s gap, as on release'],[qm(qd(qd(x,p.z),Q(p.r)),Q(60)),'the minutes are turned into seconds']]));
/* free-track: metres a minute of chain to seconds between pushers s metres apart */
T('43·inde.gap','43·inde','metres a minute','seconds','the free-track technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk([8,8,4,6,10].filter(s=>{ const r=qd(Q(60*s),q.v); return nice(r)&&ok_r43inde(r)&&qf(r)>=2&&qf(r)<=600; })); return s?{s}:null; },
  p=>'that is the speed of an endless chain with a pusher every '+p.s+' m, running above a free track of carriers; a carrier released from a stop sets off only on a pusher: find in seconds the time between pushers, the longest it can wait',
  (p,x)=>qd(Q(60*p.s),x),
  (p,x)=>V_r43inde(qd(Q(60*p.s),x),[[qd(x,Q(p.s)),'the speed is divided by the spacing'],[qd(Q(30*p.s),x),'the average wait, half the gap, is given as the longest'],[qd(Q(p.s),x),'the minutes are not turned into seconds'],[qm(x,Q(p.s)),'the spacing is multiplied by the speed']]));
/* loop-sorter: metres round a sorter loop to seconds a lap, after which a parcel whose chute was full is offered again */
T('43·inde.lap','43·inde','metres','seconds','the loop-sorter technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<10||qf(q.v)>2000) return null; const v=pk([Q(2),Q(2),Q(3,2),Q(5,2)].filter(v=>{ const r=qd(q.v,v); return nice(r)&&ok_r43inde(r); })); return v?{v}:null; },
  p=>'that is the length round a closed sorter loop of tilting trays running at '+qs(p.v)+' m a second; a parcel whose chute is full rides round and is offered again one lap later: find in seconds how long until it comes back',
  (p,x)=>qd(x,p.v),
  (p,x)=>V_r43inde(qd(x,p.v),[[qm(x,p.v),'the length is multiplied by the speed'],[qd(x,qm(p.v,Q(2))),'half a lap is taken'],[qd(qd(x,p.v),Q(60)),'the seconds are turned into minutes'],[qm(qd(x,p.v),Q(2)),'two laps are counted']]));
/* rolling-lane: kilograms of pallet to newtons of push along a lane falling 4 cm a metre, less a drag of 0.015 of its weight */
T('43·inde.push','43·inde','kilograms','newtons','the rolling-lane technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)<50||qf(q.v)>2000) return null; const r=qm(q.v,Q(49,200)); return nice(r)&&ok_r43inde(r)?{}:null; },
  ()=>'that is the mass of a heavy pallet on a rolling lane that falls 4 cm in each metre, whose rollers drag 0.015 of its weight; taking g as 9.8 newtons a kilogram, the down-slope pull less the drag is its push along the lane: find that push in newtons',
  (p,x)=>qm(x,Q(49,200)),
  (p,x)=>V_r43inde(qm(x,Q(49,200)),[[qm(x,Q(49,125)),'the drag is left out'],[qm(x,Q(539,1000)),'the drag is added to the slope'],[qm(x,Q(1,40)),'the mass is taken as a weight, g left out'],[qm(x,Q(49,20)),'4 cm a metre is read as 0.4']]));
/* rolling-lane: newtons of one pallet's push to newtons on the front pallet of a lane n deep, with no separator */
T('43·inde.front','43·inde','newtons','newtons','the rolling-lane technique',
  q=>{ if(!(q.v.p>0)) return null; const n=pk([10,10,6,8].filter(n=>{ const r=qm(q.v,Q(n-1)); return nice(r)&&ok_r43inde(r); })); return n?{n}:null; },
  p=>'that is the push along a rolling lane of each pallet in it; the lane is '+p.n+' deep and full, and with no separator the front pallet carries the push of all those behind it: find that push in newtons',
  (p,x)=>qm(x,Q(p.n-1)),
  (p,x)=>V_r43inde(qm(x,Q(p.n-1)),[[qm(x,Q(p.n)),'the front pallet’s own push is counted too'],[x,'the front pallet is taken to feel one push'],[qm(x,Q(p.n-2)),'the pallet just behind is left out as well']]));
//@src
S('43·inde.s_conv','43·inde','metres','a run of zoned conveyor',()=>{ const n=pk([15,24,30,30,45,60]), w=pk(WHO); return {v:Q(n),story:w+' paces out a run of roller conveyor at '+AT()+': '+n+' metres.'}; });
S('43·inde.s_chain','43·inde','metres a minute','an overhead chain’s speed',()=>{ const n=pk([6,8,12,12,15,16]), w=pk(WHO); return {v:Q(n),story:w+' times the chain of an overhead conveyor at '+AT()+': it runs '+n+' metres a minute.'}; });
S('43·inde.s_pallet','43·inde','kilograms','a pallet for a flow lane',()=>{ const n=pk([400,600,800,800,1000,1200]), w=pk(WHO); return {v:Q(n),story:w+' weighs a loaded pallet for a rolling lane at '+AT()+': '+n.toLocaleString('en-US')+' kilograms.'}; });
