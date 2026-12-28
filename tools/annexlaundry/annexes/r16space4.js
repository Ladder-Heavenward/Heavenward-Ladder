/* 16·space4 How Does a Station Shield Itself From Debris? (spacecraft, rung 16). Techniques: debris, facing, bumper, filled-gap,
   stepping-aside, readiness. Numbers only from the page: energy of motion ½ m v² (1.4 g at 10 km/s, about 70 kJ), per kilogram
   half of v² (5 × 10⁷ J, 50 MJ, at 10 km/s); expected holes = count a square metre a year × area × years, added over faces; the push on the
   wall per area goes as one over the gap squared; a bumper a tenth to a fifth of the largest grain's width; the chance of a hit is
   the station's area over the patch's (0.01 km² over 100 km²: one in ten thousand); a push of 0.5 m/s 1.5 hours ahead moves it
   0.5 × 5400 m; leaks found by halving, 16 parts in four closings. Other speeds, grains, faces, gaps, patches and pushes are made-up
   cases. No link: the filled-gap technique (spaced layers, stopping curves from tests) gives no rule worked on an amount beyond the
   bumper's gap squared, linked already. */
//@nl
const W_r16space4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* facing: expected holes through a face, area times years over the square-metre years a grain beyond its shield takes */
nl('16·space4.holes',{cite:'the facing technique',mk:()=>({k:pick([Q(1),Q(2),Q(5),Q(1,2)]),Y:pick([10,20,25,50,15])}),
  say:(p,x,nm)=>'a face of a station module is '+nm+' square metres, and each square metre of it meets '+qs(p.k)+' grain'+(qe(p.k,Q(1))?'':'s')+' its shield cannot stop in a thousand years; give the expected number of holes through it in '+p.Y+' years',
  f:(x,p)=>{ const n=wh(x); if(!n||n<1||n>400) return null; const r=qm(p.k,Q(n*p.Y,1000)); return r.q<=12&&r.p<=999?r:null; },
  w:(x,p)=>{ const n=wh(x), r=qm(p.k,Q(n*p.Y,1000)); return W_r16space4(r,[['the count is read as for a hundred years, not a thousand',qm(r,Q(10))],['the count is read as for ten thousand years',qd(r,Q(10))],['the face is counted twice, for the bumper and the wall',qm(r,Q(2))],['only half the face is counted, the half ahead',qd(r,Q(2))],['the years are left out',qm(p.k,Q(n,1000))]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' × '+p.Y+' ÷ 1000 = '+r});
nl('16·space4.spread',{cite:'the bumper technique',mk:()=>({}),
  say:(p,x,nm)=>'the gap between a station’s bumper and its wall is made '+nm+' times what it was, and the cloud from a broken grain keeps its cone’s angle as it spreads: give how many times the old push on each area of wall it becomes',
  f:x=>qpos(x)&&!qe(x,Q(1))&&!qlt(x,Q(1,3))&&!qlt(Q(3),x)?qd(Q(1),qm(x,x)):null,
  w:x=>W_r16space4(qd(Q(1),qm(x,x)),[['the push is taken to go as one over the gap',qd(Q(1),x)],['the push is taken to grow with the spot',qm(x,x)],['the change is given, not the new push',qlt(x,Q(1))?qsub(qd(Q(1),qm(x,x)),Q(1)):qsub(Q(1),qd(Q(1),qm(x,x)))],['the push is taken to fall as the cube of the gap',qd(Q(1),qm(x,qm(x,x)))]]),
  ln:(x,p,r)=>'push ∝ 1/S²: 1 ÷ '+qs(x)+'² = '+r});
/* stepping-aside: the chance of a hit, the station's 0.01 km² over the patch, as one in how many */
nl('16·space4.odds',{cite:'the stepping-aside technique',mk:()=>({a:pick([Q(1,100),Q(1,50)])}),
  say:(p,x,nm)=>'a tracked piece will pass within a patch of '+nm+' km², the chance spread evenly over it, and the station fills '+qs(p.a)+' km² of it; give the chance of a hit as one in how many',
  f:(x,p)=>qpos(x)&&qlt(x,Q(20))?qd(x,p.a):null,
  w:(x,p)=>W_r16space4(qd(x,p.a),[['the station’s area is taken ten times too large',qd(x,qm(p.a,Q(10)))],['the patch is multiplied by the station’s area',qm(x,p.a)],['the patch’s size is taken as the odds',x],['the station’s share is counted twice, as if two faces met it',qd(x,qm(p.a,Q(2)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.a)+' = '+r});
/* readiness: closings to find the leaking part among 2ᵏ, halving the suspects each time */
nl('16·space4.closings',{cite:'the readiness technique',mk:()=>({}),
  say:(p,x,nm)=>'a station that has sprung a leak has '+nm+' parts the crew can close off from each other, and each hatch closing halves the parts that may hold the leak; give how many closings find the leaking part',
  f:x=>{ const n=wh(x); if(!n||n<4||n>512||(n&(n-1))!==0) return null; return Q(Math.round(Math.log2(n))); },
  w:x=>{ const n=wh(x), k=Math.round(Math.log2(n)); return W_r16space4(Q(k),[['each part is closed off in turn, all but the last',n-1],['the parts are halved once and counted',n/2],['one more closing is counted to check the last part',k+1],['each part is closed once',n],['two hatches are counted for each halving',2*k]]); },
  ln:(x,p,r)=>{ let s=[], n=wh(x); while(n>1){ s.push(n); n/=2; } s.push(1); return s.join(' → ')+': '+r+' closings'; }});
sd('16·space4.counts','16·space4','face areas, patches and parts',()=>pick([pick([20,60,30,50,100]),pick([1,2,5,10]),pick([4,8,16,32])]));
//@st
const T0_r16space4=T;
const F_r16space4=a=>a.p/a.q;
const SI_r16space4=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r16space4=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r16space4(v);
const V_r16space4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r16space4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r16space4=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r16space4(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* debris: metres a second to megajoules a kilogram, half the speed squared (a new unit: energy for each kilogram at orbital speeds; left by the grain link) */
SING['megajoules a kilogram']='megajoule a kilogram';
T('16·space4.perkg','16·space4','metres a second','megajoules a kilogram','the debris technique',
  (q,c)=>{ if(F_r16space4(q.v)<100||F_r16space4(q.v)>20000) return null; const v=qd(qm(q.v,q.v),Q(2000000)); return OK_r16space4(v)?{}:null; },
  ()=>'that is the speed at which a grain meets a station; its energy of motion for each kilogram is half its speed squared, and a megajoule is a million joules: find it in megajoules a kilogram',
  (p,x)=>qd(qm(x,x),Q(2000000)),
  (p,x)=>V_r16space4(qd(qm(x,x),Q(2000000)),[[qd(qm(x,x),Q(1000000)),'the half is dropped'],[qd(x,Q(2000000)),'the speed is not squared'],[qd(qm(x,x),Q(4000000)),'the speed is halved before it is squared'],[qd(qm(x,x),Q(2000)),'the joules are turned into kilojoules, not megajoules']]));
/* debris: megajoules a kilogram to kilojoules in a grain of g grams */
T('16·space4.grain','16·space4','megajoules a kilogram','kilojoules','the debris technique',
  q=>{ if(F_r16space4(q.v)<0.001||F_r16space4(q.v)>500) return null; const g=pk([Q(7,5),Q(1),Q(2),Q(1,2),Q(1,10),Q(3,2)].filter(g=>OK_r16space4(qm(q.v,g)))); return g?{g}:null; },
  p=>'that is the energy of motion for each kilogram of a grain meeting a station, and the grain weighs '+D_r16space4(p.g)+' g, '+D_r16space4(qd(p.g,Q(1000)))+' kg: find its energy of motion in kilojoules',
  (p,x)=>qm(x,p.g),
  (p,x)=>V_r16space4(qm(x,p.g),[[qm(x,qm(p.g,Q(1000))),'the grams are taken as kilograms'],[qd(x,p.g),'the energy is divided by the mass'],[qm(x,qd(p.g,Q(2))),'the half is put in a second time'],[qm(x,qd(p.g,Q(1000))),'the answer is left in megajoules']]));
/* bumper: millimetres of the largest grain to stop to millimetres of bumper, a tenth to a fifth */
T('16·space4.bumper','16·space4','millimetres','millimetres','the bumper technique',
  q=>{ if(F_r16space4(q.v)<0.5||F_r16space4(q.v)>30) return null; const r=pk([[Q(1,10),'a tenth'],[Q(1,5),'a fifth']].filter(([r])=>OK_r16space4(qm(q.v,r)))); return r?{r:r[0],w:r[1]}:null; },
  p=>'that is the width of the largest grain a station’s bumper must break up; the bumper need only break it, and a common rule makes it '+p.w+' of that width: find the bumper’s thickness in millimetres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r16space4(qm(x,p.r),[[qd(x,p.r),'the width is divided by the rule’s share'],[x,'the bumper is made as thick as the grain'],[qm(x,qd(p.r,Q(2))),'the share is halved, as if the wall shared the job'],[qm(x,qe(p.r,Q(1,10))?Q(1,5):Q(1,10)),'the other end of the rule is used']]));
/* stepping-aside: metres a second of push to metres moved by the meeting, push times the hours ahead in seconds */
T('16·space4.aside','16·space4','metres a second','metres','the stepping-aside technique',
  q=>{ if(F_r16space4(q.v)<0.05||F_r16space4(q.v)>3) return null; const h=pk([Q(3,2),Q(1),Q(2),Q(3),Q(1,2)].filter(h=>OK_r16space4(qm(q.v,qm(h,Q(3600)))))); return h?{h}:null; },
  p=>'that is the small push a station is given to step aside from a tracked piece, '+D_r16space4(p.h)+' hour'+(qe(p.h,Q(1))?'':'s')+' before they would meet; it moves at least that speed times the time by the meeting: find how far, in metres',
  (p,x)=>qm(x,qm(p.h,Q(3600))),
  (p,x)=>V_r16space4(qm(x,qm(p.h,Q(3600))),[[qm(x,p.h),'the hours are not turned into seconds'],[qm(x,qm(p.h,Q(60))),'the hours are turned into minutes only'],[qm(x,qm(p.h,Q(1800))),'the distance is halved, as if the station sped up from rest'],[qd(x,qm(p.h,Q(3600))),'the speed is divided by the time']]));
}
//@src
S('16·space4.s_grain','16·space4','metres a second','a grain meeting a station',()=>{ const n=pk([10000,20000,7000,3000,15000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a debris chart at '+AT()+' that a scrap meets a station at '+n.toLocaleString('en-US')+' metres a second.'}; });
S('16·space4.s_perkg','16·space4','megajoules a kilogram','a scrap’s energy for each kilogram',()=>{ const n=pk([50,20,8,72,32]), w=pk(WHO); return {v:Q(n),story:w+' reads off a debris chart at '+AT()+' that a scrap meeting a station carries '+n+' megajoules of energy of motion for each kilogram.'}; });
S('16·space4.s_push','16·space4','metres a second','a push to step aside',()=>{ const n=pk([Q(1,2),Q(1,5),Q(3,10),Q(1)]), w=pk(WHO); return {v:n,story:w+' plans a small push to move a station out of a piece’s way at '+AT()+': '+(n.p/n.q)+' metre'+(qe(n,Q(1))?'':'s')+' a second.'}; });
