/* 21·eng17 How Do Waves Act on Matter? (engineering, rung 21). Techniques: wave-energy, shaking, focused-beam, match.
   Numbers only from the page: the energy a wave carries goes as the square of its swing and of its beat (A to 2A: 4 times);
   a beam's energy left in each millimetre of line is its power over its speed (40 W at 10 mm/s: 4 J per mm, through 3 mm plywood;
   at 40 mm/s: 1 J per mm, a line 3/4 mm deep, so 3/4 mm of depth for each joule a millimetre); waves shut in a box stand in hot
   places half a wavelength apart (12 cm: 6 cm); each centimetre of soup takes the same share, say half, of what reaches it.
   Other powers, speeds and energies are made-up cases.
   No link: the shaking technique's speed 2πfA and push (2πf)²A, the spot's area πr² and the wavelength c/f carry π or are not exact. */
//@nl
const W3_r21eng17=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* match: each centimetre of an absorber takes half of what reaches it, so (1/2)ⁿ is left after n cm */
nl('21·eng17.left',{cite:'the match technique',mk:()=>({n:pick([2,3])}),
  say:(p,x,nm)=>'microwaves bring '+nm+' watts into a dish of soup, and each centimetre of soup takes in half of what reaches it; give the watts still left '+p.n+' cm in',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.n))):null,
  w:(x,p)=>W3_r21eng17(qd(x,Q(Math.pow(2,p.n))),[['the halves are multiplied into the bottom number, not raised',qd(x,Q(2*p.n))],['only the first centimetre is counted',qd(x,Q(2))],['the watts taken in are given, not the watts left',qm(x,Q(Math.pow(2,p.n)-1,Math.pow(2,p.n)))],['one centimetre too many is counted',qd(x,Q(Math.pow(2,p.n+1)))]]),
  ln:(x,p,r)=>qs(x)+' × (1/2)'+(p.n===2?'²':'³')+' = '+r});
sd('21·eng17.watts','21·eng17','watts reaching a dish',()=>pick([8,16,24,40,80,100,200]));
//@st
const OK_r21eng17=(v,raw)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)||!nice(v)) return false; const T=BigInt(10);
  if(raw){ const n=BigInt(v.p)*T, d=BigInt(v.q); return n%d===BigInt(0)&&qf(v)<=9999; }
  for(let E=-9;E<=9;E+=3){ let n=BigInt(v.p)*T, d=BigInt(v.q); if(E>=0) d*=T**BigInt(E); else n*=T**BigInt(-E); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r21eng17=(r,raw,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21eng17(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* wave-energy: the energy a wave carries goes as the square of its swing and the square of its beat */
T('21·eng17.energy','21·eng17','joules','joules','the wave-energy technique',
  q=>{ const C=pk([[2,1],[3,1],[1,2],[1,3],[2,2]].filter(([a,b])=>qf(q.v)<=2000&&OK_r21eng17(qm(q.v,Q(a*a*b*b)),true))); return C?{a:C[0],b:C[1]}:null; },
  p=>'that is the energy a wave on a rope carries past a point in one second; the rope is shaken again with '+(p.a===1?'the same swing':p.a+' times the swing')+' and '+(p.b===1?'the same beat':p.b+' times the beat')+', and the energy goes as the square of each: find the energy it now carries in a second, in joules',
  (p,x)=>qm(x,Q(p.a*p.a*p.b*p.b)),
  (p,x)=>V_r21eng17(qm(x,Q(p.a*p.a*p.b*p.b)),true,[[qm(x,Q(p.a*p.b)),'the changes are not squared'],[p.b===1?null:qm(x,Q(p.a*p.a)),'the change of beat is left out'],[p.a===1?null:qm(x,Q(p.b*p.b)),'the change of swing is left out'],[qm(x,Q(2*p.a*p.b)),'the changes are doubled, not squared'],[qm(x,Q(p.a*p.a*p.a*p.b*p.b*p.b)),'the changes are cubed']]));
/* focused-beam: the energy left in each millimetre of line is the power over the speed */
T('21·eng17.beam','21·eng17','watts','joules a millimetre','the focused-beam technique',
  q=>{ const v=pk([5,10,20,40,50].filter(v=>qf(q.v)>=5&&qf(q.v)<=500&&OK_r21eng17(qd(q.v,Q(v)),true))); return v?{v}:null; },
  p=>'that is the power of a laser beam gathered by a lens onto a small spot, moved along the work at '+p.v+' mm a second; the energy left in each millimetre of line is the power over the speed: find it, in joules a millimetre',
  (p,x)=>qd(x,Q(p.v)),
  (p,x)=>V_r21eng17(qd(x,Q(p.v)),true,[[qm(x,Q(p.v)),'the power is multiplied by the speed'],[qd(Q(p.v),x),'the speed is set over the power'],[qd(x,Q(10*p.v)),'the speed is taken in centimetres a second, so ten times too fast'],[qd(x,Q(p.v*p.v)),'the speed is squared']]));
/* focused-beam: in plywood each joule a millimetre burns a groove 3/4 mm deep, so 4 J per mm cuts 3 mm through */
T('21·eng17.depth','21·eng17','joules a millimetre','millimetres','the focused-beam technique',
  q=>qf(q.v)<=4&&OK_r21eng17(qm(q.v,Q(3,4)),false)?{}:null,
  ()=>'that is the energy a laser beam leaves in each millimetre of a line across plywood 3 mm thick, where 4 joules a millimetre cut right through and each joule a millimetre burns 3/4 mm deep: find how deep the groove is, in millimetres',
  (p,x)=>qm(x,Q(3,4)),
  (p,x)=>V_r21eng17(qm(x,Q(3,4)),false,[[qm(x,Q(4,3)),'the energy is divided by the depth a joule burns, not multiplied'],[x,'each joule a millimetre is taken to burn a millimetre deep'],[qm(x,Q(3,16)),'the depth for 4 joules is used for each joule'],[Q(3),'every line is taken to cut right through']]));
/* match: waves shut in a metal box stand in hot places half a wavelength apart */
T('21·eng17.hot','21·eng17','centimetres','centimetres','the match technique',
  q=>qf(q.v)<=200&&OK_r21eng17(qd(q.v,Q(2)),false)?{}:null,
  ()=>'that is the wavelength of waves shut in an oven’s metal box, which send them back and forth until they stand still in hot and cold places, the hot places half a wavelength apart: find how far apart the hot places are, in centimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r21eng17(qd(x,Q(2)),false,[[x,'the hot places are taken a whole wavelength apart'],[qd(x,Q(4)),'a hot place and the next cold one are taken as the gap between hot places'],[qm(x,Q(2)),'the wavelength is doubled, not halved']]));
//@src
S('21·eng17.s_laser','21·eng17','watts','a laser cutter',()=>{ const n=pk([20,30,40,60,80,100]), w=pk(WHO); return {v:Q(n),story:w+' sets the laser cutter at '+AT()+' to a beam of '+n+' watts.'}; });
S('21·eng17.s_rope','21·eng17','joules','a wave on a rope',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+' shakes a long rope at '+AT()+', and the wave carries '+n+' joule'+(n===1?'':'s')+' past a post each second.'}; });
S('21·eng17.s_oven','21·eng17','centimetres','waves in a microwave oven',()=>({v:Q(12),story:pk(WHO)+' reads at '+AT()+' that the waves in a microwave oven are about 12 centimetres long.'}));
