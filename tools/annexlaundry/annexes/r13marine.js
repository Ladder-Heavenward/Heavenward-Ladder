/* 13·marine How Does a Ship Trim When You Load It? (boats and ships, rung 13). Techniques: tipping-rate, tipping-centre, list,
   slack-tank, loading-plan, counter-list. Numbers only from the page: a ship 120 m between marks at 12,000 t, long steadying height
   150 m, tipping rate 150 t m a cm; 100 t in a hold 30 m forward, tipping centre 2 m aft (57 m and 63 m from the marks); 30 t swung
   8 m out; swing point 7.6 m, balance point 6.8 m; a wall down a tank cuts the loss to 1/n²; plan at 11,800 t, swing point 7.4 m,
   slack 0.10 m, after tank 56 m aft; rail ferry 15,000 t, steadying height 2 m, 90 t at 7.5 m, tanks 20 m apart, a wagon every
   two minutes. Other ships, loads, distances and rates are made-up cases of the same rules.
   No new units (tonne metres is already in the web).
   Every technique linked; the slack-tank stiffness (length × width³ ÷ 12) is not, as the page's own case (1667) is past what a number
   link may give; its n² rule is linked instead. */
//@nl
const D_r13marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!qpos(q)||!sm(q)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r13marine=v=>v&&qpos(v)&&v.p<=999&&v.q<=12?v:null;
/* tipping-rate: the tipping rate from the ship's weight, length and long steadying height, W × H ÷ (100 × L) */
nl('13·marine.mctc',{cite:'the tipping-rate technique',mk:()=>pick([{L:120,H:150},{L:100,H:120},{L:150,H:150},{L:200,H:240},{L:120,H:144}]),
  say:(p,x,nm)=>'a ship '+p.L+' m long between her marks floats at '+nm+' thousand tonnes, and her book gives her long steadying height as '+p.H+' m; the turning effect for one centimetre of trim is the weight times that height over a hundred times the length: give it, in tonne metres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=60?R_r13marine(Q(n*1000*p.H,100*p.L)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13marine(Q(n*1000*p.H,100*p.L),[['the hundred is left out, so the rate is for a metre of trim',Q(n*1000*p.H,p.L)],['height and length are swapped',Q(n*1000*p.L,100*p.H)],['the weight is left in thousands of tonnes',Q(n*p.H,100*p.L)],['the length is multiplied, not divided',Q(n*10*p.H*p.L,1)]]); },
  ln:(x,p,r)=>qs(x)+' 000 × '+p.H+' ÷ (100 × '+p.L+') = '+r});
/* slack-tank: walls lengthwise make n tanks each 1/n as wide, so the loss falls by n² */
nl('13·marine.walls',{cite:'the slack-tank technique',mk:()=>({n:pick([2,3,4])}),
  say:(p,x,nm)=>'a part-full tank costs a ship '+nm+' millimetres of steadying height; walls running lengthwise split it into '+p.n+' tanks of equal width, each still part full; the loss goes as the width cubed: give the loss now, in millimetres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=4?R_r13marine(Q(n,p.n*p.n)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13marine(Q(n,p.n*p.n),[['the loss is divided by the number of tanks, not its square',Q(n,p.n)],['the walls are taken to change nothing, the liquid being the same',x],['each tank’s loss is cut by the cube but the tanks are not added up',Q(n,p.n*p.n*p.n)]]); },
  ln:(x,p,r)=>p.n+' tanks, each 1/'+p.n+' as wide: '+qs(x)+' × '+p.n+' × (1/'+p.n+')³ = '+qs(x)+' ÷ '+(p.n*p.n)+' = '+r});
/* counter-list: water to move for each wagon, pumped before the next wagon arrives */
nl('13·marine.pump',{cite:'the counter-list technique',mk:()=>({k:pick([2,3,4,5])}),
  say:(p,x,nm)=>'each wagon rolling onto a rail ferry needs '+nm+' tonnes of water moved between her side tanks, and a wagon comes aboard every '+p.k+' minutes: give the tonnes a minute the pumps must move',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=400?R_r13marine(Q(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return D_r13marine(Q(n,p.k),[['the water is multiplied by the minutes',Q(n*p.k)],['the whole of one wagon’s water is taken as a minute’s work',x],['the water is taken to move both ways, so it is doubled',Q(2*n,p.k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
sd('13·marine.counts','13·marine','tonnes, millimetres and thousands of tonnes',()=>pick([pick([8,10,12,15,20]),pick([24,36,40,48,60,72,100,125]),pick([20,30,34,40,45,60])]));
//@st
const F_r13marine=a=>a.p/a.q, SB_r13marine=(a,b)=>qa(a,qn(b)), DS_r13marine=a=>String(+(a.p/a.q).toFixed(4));
const OK_r13marine=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isSafeInteger(v.p)||!Number.isSafeInteger(v.q)) return false; const B={metres:[-9,3],grams:[-6,3],seconds:[-9,0],hertz:[0,9],ohms:[-3,9],volts:[-9,9],amps:[-9,9],pascals:[-3,9],litres:[-3,0],watts:[-9,9]};
  const w0=String(u).split(' ')[0], T=BigInt(10);
  for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['milli',-3],['micro',-6],['nano',-9],['',0]]){ if(!w0.startsWith(w)) continue; const b=w0.slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r13marine=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r13marine(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const G_r13marine=(r,u,c)=>OK_r13marine(r,u)&&V_r13marine(r,u,c).length>=2;
const W_r13marine=(id,inU,outU,cite,cases,gate,say,R,W,two,extra)=>T(id,'13·marine',inU,outU,cite,
  two?(q,c)=>{ if(!gate(F_r13marine(q.v))) return null; const k=pk(cases.filter(p=>G_r13marine(R(p,q.v),outU,W(p,q.v)))); return k||null; }
     :q=>{ if(!gate(F_r13marine(q.v))) return null; const k=pk(cases.filter(p=>G_r13marine(R(p,q.v),outU,W(p,q.v)))); return k||null; },
  say,(p,x)=>R(p,x),(p,x)=>V_r13marine(R(p,x),outU,W(p,x)),extra);
/* tipping-centre: a load to its turning effect about the tipping centre, load × (distance forward of the middle + centre aft of it) */
W_r13marine('13·marine.moment','tonnes','tonne metres','the tipping-centre technique',
  [{d:30,c:2},{d:20,c:2},{d:35,c:2},{d:40,c:3},{d:25,c:1},{d:10,c:2},{d:45,c:3}],v=>v>=1&&v<=3000,
  p=>'that is a load set in a hold '+p.d+' m forward of the middle of a ship whose tipping centre, the balance point of her waterline’s area, lies '+p.c+' m aft of the middle; she tips about that point: find the turning effect that tips her, in tonne metres',
  (p,x)=>qm(x,Q(p.d+p.c)),
  (p,x)=>[[qm(x,Q(p.d)),'the distance is taken from the middle, as if the ship tipped about it'],[qm(x,Q(p.d-p.c)),'the tipping centre is taken to lie forward of the middle'],[qd(x,Q(p.d+p.c)),'the load is divided by the distance']]);
/* tipping-rate: a turning effect along the ship to the change of trim, over the tipping rate */
W_r13marine('13·marine.trim','tonne metres','centimetres','the tipping-rate technique',
  [{r:150},{r:100},{r:120},{r:200},{r:250},{r:180}],v=>v>=10&&v<=60000,
  p=>'that is a turning effect that tips a ship along her length, and her book gives, at the draught she floats at, a tipping rate of '+p.r+' tonne metres for each centimetre of trim: find the change of trim, in centimetres',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>[[qm(x,Q(p.r)),'the turning effect is multiplied by the rate'],[qd(x,Q(2*p.r)),'only half the change is taken, the share at one end'],[qd(x,Q(100*p.r)),'the rate is read as for a metre of trim, and the metres are not turned into centimetres']]);
/* tipping-centre: a change of trim to the change at one end, by that end's distance from the tipping centre over the length */
W_r13marine('13·marine.ends','centimetres','centimetres','the tipping-centre technique',
  [{a:63,b:57,e:'bow'},{a:63,b:57,e:'stern'},{a:62,b:58,e:'bow'},{a:62,b:58,e:'stern'},{a:55,b:45,e:'bow'},{a:65,b:55,e:'stern'},{a:52,b:48,e:'bow'}],v=>v>=1&&v<=1000,
  p=>'that is a change of trim, the bow going down and the stern up, of a ship '+(p.a+p.b)+' m between her marks whose tipping centre lies '+p.a+' m from the bow mark and '+p.b+' m from the stern mark; each end moves in the share of its distance from that centre: find how far the '+p.e+' moves, in centimetres',
  (p,x)=>qm(x,Q(p.e==='bow'?p.a:p.b,p.a+p.b)),
  (p,x)=>[[qd(x,Q(2)),'the change is shared half and half, as if the ship tipped about her middle'],[qm(x,Q(p.e==='bow'?p.b:p.a,p.a+p.b)),'the other end’s distance is used'],[x,'the whole change is put on one end']]);
/* list: a load swung out to its turning effect across the ship, load × distance out */
W_r13marine('13·marine.crane','tonnes','tonne metres','the list technique',
  [{o:8},{o:6},{o:5},{o:10},{o:12},{o:4},{o:15}],v=>v>=1&&v<=500,
  p=>'that is a load lifted by a ship’s own crane and swung '+p.o+' m out from her centreline; it acts from the head of the crane’s arm the moment it leaves the deck: find its turning effect across the ship, in tonne metres',
  (p,x)=>qm(x,Q(p.o)),
  (p,x)=>[[x,'the distance out is left out'],[qd(x,Q(p.o)),'the load is divided by the distance'],[qm(x,Q(2*p.o)),'the distance is counted from the far side of the ship, taken as twice as far']]);
/* list: a turning effect across the ship to the drop of one deck edge, effect ÷ (weight × steadying height) × width */
W_r13marine('13·marine.list','tonne metres','centimetres','the list technique',
  [{W:12000,g:Q(4,5),B:20},{W:15000,g:Q(2),B:20},{W:10000,g:Q(1),B:20},{W:12000,g:Q(1),B:24},{W:8000,g:Q(1,2),B:16},{W:15000,g:Q(3,2),B:25},{W:6000,g:Q(3,5),B:15}],v=>v>=10&&v<=60000,
  p=>'that is a turning effect across a ship weighing '+p.W.toLocaleString('en-US')+' t with a steadying height of '+DS_r13marine(p.g)+' m; for a small list the deck’s slope is the shift of her balance point, the turning effect over her weight, over the steadying height: find how far one deck edge sits below the other, '+p.B+' m across, in centimetres',
  (p,x)=>qm(qd(qd(x,Q(p.W)),p.g),Q(100*p.B)),
  (p,x)=>[[qm(qd(x,Q(p.W)),Q(100*p.B)),'the steadying height is left out, the shift taken as the slope'],[qm(qd(qd(x,Q(p.W)),p.g),Q(50*p.B)),'only half the deck’s width is used'],[qm(qd(qd(x,Q(p.W)),p.g),Q(p.B)),'the drop is left in metres'],[qm(qd(qm(Q(p.W),p.g),x),Q(100*p.B)),'the slope is turned upside down, steadying height over shift']]);
/* loading-plan: the balance point's height to the steadying height, swing point less that height less slack-tank losses */
W_r13marine('13·marine.gm','metres','metres','the loading-plan technique',
  [{K:Q(37,5),s:Q(1,10)},{K:Q(38,5),s:Q(1,5)},{K:Q(8),s:Q(1,10)},{K:Q(7),s:Q(1,4)},{K:Q(9),s:Q(3,10)},{K:Q(15,2),s:Q(1,5)}],v=>v>=2&&v<=8,
  p=>'that is the height of a loaded ship’s balance point above her keel; her book puts the swing point '+DS_r13marine(p.K)+' m above the keel, and her part-full tanks cost '+DS_r13marine(p.s)+' m: find her steadying height, in metres',
  (p,x)=>SB_r13marine(SB_r13marine(p.K,x),p.s),
  (p,x)=>[[SB_r13marine(p.K,x),'the slack-tank loss is forgotten'],[qa(SB_r13marine(p.K,x),p.s),'the slack-tank loss is added'],[SB_r13marine(x,p.s),'the balance point’s height is taken as the steadying height']],1,{par:1});
/* loading-plan: the turning effect needed to ballast, over the tank's distance from the tipping centre */
W_r13marine('13·marine.ballast','tonne metres','tonnes','the loading-plan technique',
  [{a:56,c:2},{a:50,c:2},{a:44,c:4},{a:62,c:2},{a:40,c:0},{a:33,c:3}],v=>v>=50&&v<=60000,
  p=>'that is the turning effect needed to bring a ship to the trim wanted; her after end tank lies '+p.a+' m aft of the middle'+(p.c?' and her tipping centre '+p.c+' m aft of it':', where her tipping centre also is')+', and the tank is pressed full so it adds no slack-tank loss: find the ballast, in tonnes',
  (p,x)=>qd(x,Q(p.a-p.c)),
  (p,x)=>[[qd(x,Q(p.a)),'the distance is taken from the middle'],[qd(x,Q(p.a+p.c)),'the tipping centre’s distance is added, not taken off'],[qd(x,Q(2*(p.a-p.c))),'the ballast is halved, as if shared by bow and stern']]);
/* counter-list: a wagon's turning effect to the water moved across, over the distance between the side tanks */
W_r13marine('13·marine.water','tonne metres','tonnes','the counter-list technique',
  [{d:20},{d:16},{d:24},{d:25},{d:30},{d:15},{d:18}],v=>v>=10&&v<=20000,
  p=>'that is the turning effect off the centreline of a wagon rolled onto a rail ferry; water moved from a tank on one side to a tank on the other, '+p.d+' m apart, cancels it: find the water to move, in tonnes',
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>[[qd(x,Q(p.d/2)),'the distance is taken from the centreline to one tank only'],[qd(x,Q(2*p.d)),'the water is split, half from each tank'],[qm(x,Q(p.d)),'the turning effect is multiplied by the distance']]);
//@src
S('13·marine.s_load','13·marine','tonnes','a load put aboard',()=>{ const n=pk([30,40,50,90,100,150,200,250]), w=pk(WHO); return {v:Q(n),story:w+' plans a load to go aboard a cargo ship at '+AT()+': '+n+' tonnes.'}; });
S('13·marine.s_turn','13·marine','tonne metres','a planned load’s turning effect',()=>{ const n=pk([675,1500,2400,3000,3200,4500,6000,10500]), w=pk(WHO); return {v:Q(n),story:w+' works through a loading plan at '+AT()+': one item’s turning effect comes to '+n.toLocaleString('en-US')+' tonne metres.'}; });
S('13·marine.s_trim','13·marine','tonne metres','a turning effect from a book',()=>{ const n=pk([1200,1800,3000,4500,7500]), w=pk(WHO); return {v:Q(n),story:w+' checks a ship’s loading computer at '+AT()+': the cargo moved forward tips her with '+n.toLocaleString('en-US')+' tonne metres.'}; });
S('13·marine.s_box','13·marine','tonnes','a container for the ship’s crane',()=>{ const n=pk([10,15,20,25,30,40]), w=pk(WHO); return {v:Q(n),story:w+' weighs a container waiting for a ship’s own crane at '+AT()+': '+n+' tonnes.'}; });
S('13·marine.s_kg','13·marine','metres','a loaded ship’s balance point',()=>{ const n=pk([Q(59,10),Q(6),Q(11,2),Q(34,5),Q(31,5),Q(5)]), w=pk(WHO); return {v:n,story:w+' adds up a loading plan at '+AT()+': the balance point lies '+String(+(n.p/n.q))+' m above the keel.'}; });
