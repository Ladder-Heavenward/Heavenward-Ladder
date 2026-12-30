/* 33·inde2 How Does One Machine Make, Fill and Seal a Bag? (industrial engineering, rung 33). Techniques: bagger, two-jaw,
   window, one-side, web.
   Numbers only from the page: a bag 200 mm wide with 10 mm seams on 420 mm film; 0.3 m bags at 60 a minute, 18 m a minute;
   a 1000 m reel lasts about 55 minutes; film 80 µm, κ ≈ 1.5 × 10⁻⁷ m² a second, ℓ²/κ ≈ 0.043 s; 8 trays a cycle at 12 cycles
   a minute (a 5 s cycle), 96 a minute; 4 cards across and 2 along at 30 strokes, 240 a minute; a 10 mm band at 10 m a minute
   dwells 0.06 s. Other widths, seams, speeds and counts are cases.
   No link: the window technique (found by pulling strips on a tester, it gives no amount); the factor F of the two-jaw and
   one-side techniques comes from a log of the gap share, not exact, so only the time scale ℓ²/κ is linked. */
//@nl
const W_r33inde2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* one-side: trays a cycle × cycles a minute, the cycle given in seconds */
nl('33·inde2.trays',{cite:'the one-side technique',mk:()=>({s:pick([4,5,6,10,12])}),
  say:(p,x,nm)=>'a tray sealer’s tool closes on '+nm+' trays at once and runs a cycle of closing, drawing down, gassing, sealing, cutting and opening every '+p.s+' seconds; give the trays it lids a minute',
  f:(x,p)=>{ const n=wh(x); if(!(n>1)||n>40) return null; return Q(n*60/p.s); },
  w:(x,p)=>{ const n=wh(x); if(!(n>0)) return []; return W_r33inde2(Q(n*60/p.s),[['the cycle’s seconds are multiplied in, not divided',Q(n*p.s)],['one tray a cycle is counted',Q(60/p.s)],['the trays a second are given',Q(n,p.s)],['the trays are multiplied by 60 and the cycle left out',Q(n*60)]]); },
  ln:(x,p,r)=>qs(x)+' × 60 ÷ '+p.s+' = '+r});
/* web: cards across × cards along a stroke × strokes a minute */
nl('33·inde2.cards',{cite:'the web technique',mk:()=>({a:pick([1,2,3]),n:pick([20,24,30,40])}),
  say:(p,x,nm)=>'a blister machine forms, fills, seals and punches '+nm+' cards across the web and '+p.a+' along it at each stroke, at '+p.n+' strokes a minute; give the cards it makes a minute',
  f:(x,p)=>{ const c=wh(x); if(!(c>1)||c>12) return null; return Q(c*p.a*p.n); },
  w:(x,p)=>{ const c=wh(x); if(!(c>0)) return []; return W_r33inde2(Q(c*p.a*p.n),[['the cards along the web are left out',Q(c*p.n)],['the cards a stroke are added, not multiplied',Q((c+p.a)*p.n)],['the strokes are added, not multiplied',Q(c*p.a+p.n)]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.a+' × '+p.n+' = '+r});
sd('33·inde2.seed','33·inde2','trays and cards a stroke',()=>pick([2,3,4,6,8,10,12]));
//@st
const SI_r33inde2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!isFinite(v.p/v.q)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(!isFinite(n)||!isFinite(d)) continue; if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r33inde2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&v.p/v.q<=99999&&SI_r33inde2(v);
const V_r33inde2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r33inde2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r33inde2=a=>a.p/a.q;
/* bagger: a bag's width to the film's width, twice the bag plus a seam on each edge */
const FW_r33inde2=(x,s)=>{ const r=qm(Q(2),qa(x,Q(s))); return [r,V_r33inde2(r,[[qm(Q(2),x),'the seams are left out'],[qa(qm(Q(2),x),Q(s)),'the seam is added once, not on each edge'],[qa(x,Q(2*s)),'the bag’s width is not doubled for its two faces']])]; };
T('33·inde2.film','33·inde2','millimetres','millimetres','the bagger technique',
  (q,c)=>{ const w=F_r33inde2(q.v); if(w<50||w>400) return null; const s=pk([8,10,12,15].filter(s=>{ const [r,w2]=FW_r33inde2(q.v,s); return OKS_r33inde2(r)&&w2.length===3; })); return s?{s}:null; },
  p=>'that is the width of a bag made on an upright bagger, whose shoulder folds flat film into a tube with a back seam '+p.s+' mm wide on each edge: find the film’s width in millimetres',
  (p,x)=>FW_r33inde2(x,p.s)[0],
  (p,x)=>FW_r33inde2(x,p.s)[1],{par:1});
/* bagger: a bag's length in millimetres to the film's speed, length × bags a minute */
const SP_r33inde2=(x,n)=>{ const r=qm(x,Q(n,1000)); return [r,V_r33inde2(r,[[qm(x,Q(n)),'the millimetres are not turned into metres'],[qm(x,Q(n,60000)),'the speed is given a second, not a minute'],[qm(x,Q(2*n,1000)),'each bag is taken to pull film for its two faces'],[qm(x,Q(n,100)),'a metre is taken as 100 millimetres']])]; };
T('33·inde2.speed','33·inde2','millimetres','metres a minute','the bagger technique',
  q=>{ const l=F_r33inde2(q.v); if(l<20||l>1000) return null; const n=pk([30,40,50,60,80,100,120].filter(n=>{ const [r,w]=SP_r33inde2(q.v,n); return OKS_r33inde2(r)&&w.length===3; })); return n?{n}:null; },
  p=>'that is the length of one bag, and the bagger’s belts pull that much film down for each of its '+p.n+' bags a minute: find the film’s speed in metres a minute',
  (p,x)=>SP_r33inde2(x,p.n)[0],
  (p,x)=>SP_r33inde2(x,p.n)[1]);
/* bagger: metres of film on a reel to the minutes it lasts at the film's speed */
const RL_r33inde2=(x,v)=>{ const r=qd(x,Q(v)); return [r,V_r33inde2(r,[[qm(x,Q(v)),'the length is multiplied by the speed'],[qd(x,Q(60*v)),'the answer is taken as hours, the minutes divided again by 60'],[qd(x,Q(2*v)),'the film is taken to run double for its two faces'],[qd(qm(x,Q(60)),Q(v)),'the speed is taken a second and the minutes made into seconds'],[qd(x,Q(1000*v)),'the metres are put in as kilometres']])]; };
T('33·inde2.reel','33·inde2','metres','minutes','the bagger technique',
  q=>{ const m=F_r33inde2(q.v); if(m<10||m>20000) return null; const v=pk([5,6,8,10,12,15,18,20,24,25,30,40,50,60].filter(v=>{ const [r,w]=RL_r33inde2(q.v,v); return OKS_r33inde2(r)&&w.length===3; })); return v?{v}:null; },
  p=>'that is the film on one reel, run through a bagger at '+p.v+' metres a minute until a splice joins the next reel: find the minutes the reel lasts',
  (p,x)=>RL_r33inde2(x,p.v)[0],
  (p,x)=>RL_r33inde2(x,p.v)[1]);
/* two-jaw: one film's thickness in micrometres to the seal's time scale ℓ²/κ in milliseconds, κ = 1.5 × 10⁻⁷ */
T('33·inde2.scale','33·inde2','micrometres','milliseconds','the two-jaw technique',
  (q,c)=>{ const l=F_r33inde2(q.v); if(l<10||l>200) return null; const r=qd(qm(q.v,q.v),Q(150)); return OKS_r33inde2(r)&&V_r33inde2(r,[[qd(q.v,Q(150)),''],[qm(r,Q(4)),''],[qd(r,Q(1000)),''],[qd(r,Q(4)),'']]).length===3?{}:null; },
  ()=>'that is the thickness of each of two films pressed between hot jaws; no heat crosses the seal face where their sealing layers meet, so it is the middle of a slab whose half thickness is one film, film passing heat at κ = 1.5 × 10⁻⁷ square metres a second: find the time scale ℓ² ÷ κ in milliseconds',
  (p,x)=>qd(qm(x,x),Q(150)),
  (p,x)=>{ const r=qd(qm(x,x),Q(150)); return V_r33inde2(r,[[qd(x,Q(150)),'the thickness is not squared'],[qm(r,Q(4)),'both films are taken as the half thickness'],[qd(r,Q(1000)),'the answer is left in seconds'],[qd(r,Q(4)),'half a film is taken for the half thickness']]); });
/* web: a web's speed in metres a minute to a sealing roller's dwell on a band b mm long, in milliseconds */
const DW_r33inde2=(x,b)=>{ const r=qd(Q(60*b),x); return [r,V_r33inde2(r,[[qd(Q(b),x),'the speed a minute is used as if a second'],[qd(x,Q(60*b)),'the speed is divided by the band, not the band by the speed'],[qd(Q(60000*b),x),'the band is put in millimetres beside metres'],[qd(Q(30*b),x),'the band is taken as only half under the roller'],[qd(Q(120*b),x),'the roller is taken to touch the web twice']])]; };
T('33·inde2.dwell','33·inde2','metres a minute','milliseconds','the web technique',
  (q,c)=>{ const v=F_r33inde2(q.v); if(v<0.5||v>200) return null; const b=pk([5,6,8,10,12,15,20,25,30].filter(b=>{ const [r,w]=DW_r33inde2(q.v,b); return OKS_r33inde2(r)&&w.length===3; })); return b?{b}:null; },
  p=>'that is the speed of a blister web under a heated sealing roller that touches it along a band '+p.b+' mm long; the dwell is the band over the web’s speed: find the dwell in milliseconds',
  (p,x)=>DW_r33inde2(x,p.b)[0],
  (p,x)=>DW_r33inde2(x,p.b)[1]);
//@src
S('33·inde2.s_bag','33·inde2','millimetres','a bag’s size',()=>{ const n=pk([150,200,250,300,400]), w=pk(WHO); return {v:Q(n),story:w+' measures one edge of a flat bag of crisps at '+AT()+': '+n+' mm.'}; });
S('33·inde2.s_film','33·inde2','micrometres','a sealing film',()=>{ const n=pk([30,45,60,75,90,120]), w=pk(WHO); return {v:Q(n),story:w+' gauges a laminate film at '+AT()+': it is '+n+' micrometres thick.'}; });
S('33·inde2.s_web','33·inde2','metres a minute','a blister web',()=>{ const n=pk([4,5,6,8,10,12,15]), w=pk(WHO); return {v:Q(n),story:w+' times the web of a blister machine at '+AT()+': it runs '+n+' metres a minute.'}; });
S('33·inde2.s_lid','33·inde2','micrometres','a lid film',()=>{ const n=pk([30,45,50,60,75,90,150]), w=pk(WHO); return {v:Q(n),story:w+' gauges the lid film for a tray sealer at '+AT()+': it is '+n+' micrometres thick.'}; });
S('33·inde2.s_reel','33·inde2','metres','a reel of film',()=>{ const n=pk([500,600,900,1000,1200,1500,2000]), w=pk(WHO); return {v:Q(n),story:w+' loads a new reel of printed film onto a bagger at '+AT()+': '+n.toLocaleString('en-US')+' metres of it.'}; });
