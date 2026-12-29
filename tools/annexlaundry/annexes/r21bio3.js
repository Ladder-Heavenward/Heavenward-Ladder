/* 21·bio3 How Does the Eye or Ear Get Fooled? (biology, rung 21). Techniques: sight-line, edge-motion, colour-depth,
   light-from-above, pitch-circle, flipped-eye, felt-tilt, fading-turn. Numbers only from the page: a point drawn at d·x/z across,
   (−50, 60, 100) slid to (−75, 90, 150), drawn 100/150 = 2/3 as tall; stripes dragged 3 cm/s right and 1 cm/s up, n = (0.6, 0.8),
   v · n = 2.6; eyes 6.4 cm apart, z = De/(e + δ) crossed, De/(e − δ) not; partials 55 · 2ᵏ up to 7040 Hz, twelve steps of 2^(1/12)
   double every partial, log₂ counts the turns; mirror on y = 0, eyes at (0, 1) and (2, 3), bounce at (0.5, 0); 3 m/s² against
   9.8 m/s², tan φ = a/g; a felt turn fading as e^(−t/T), halving every T ln 2. Other sizes, speeds, shifts, steps and points are cases.
   No link: the light-from-above technique (it reads which edge is bright, no amount); the felt tilt's angle (arctan is not exact). */
//@nl
const W3_r21bio3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!sm(v)||!(v.p>0)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const LG_r21bio3=n=>{ let k=0; while(n>1&&n%2===0){ n/=2; k++; } return n===1?k:null; };
/* edge-motion: upright stripes give the across part v₁; slanted stripes with n = (3/5, 4/5) give s; the up part is (s − 3v₁/5) ÷ 4/5 */
nl('21·bio3.edge',{cite:'the edge-motion technique',mk:()=>({s:pick([3,4,5,6,8,10,13])}),
  say:(p,x,nm)=>'through a small hole, upright stripes seem to move right at '+nm+' cm/s and slanted stripes, square to (3/5, 4/5), seem to move at '+p.s+' cm/s along that direction, both from one card; give the card’s upward speed, in cm/s',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qd(qsub(Q(p.s),qm(x,Q(3,5))),Q(4,5)); return qpos(r)?r:null; },
  w:(x,p)=>W3_r21bio3(qd(qsub(Q(p.s),qm(x,Q(3,5))),Q(4,5)),[['the slanted stripes’ speed is taken as the upward speed',Q(p.s)],['the parts 3/5 and 4/5 are swapped',qd(qsub(Q(p.s),qm(x,Q(4,5))),Q(3,5))],['the across part is not taken off',qd(Q(p.s),Q(4,5))],['the result is multiplied by 4/5, not divided',qm(qsub(Q(p.s),qm(x,Q(3,5))),Q(4,5))]]),
  ln:(x,p,r)=>'('+p.s+' − 3/5 × '+qs(x)+') ÷ 4/5 = '+r});
/* pitch-circle: a partial's frequency to its turns round the circle above 55 Hz, log₂(f/55) */
nl('21·bio3.turns',{cite:'the pitch-circle technique',mk:()=>({f0:pick([55,55,110,1,2,5,10,25])}),
  say:(p,x,nm)=>'a partial sounds at '+nm+' vibrations a second; on the pitch circle a note sits at log₂(f/f₀) turns from f₀ = '+p.f0+' a second, an octave a whole turn: give how many whole turns it has made',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2*p.f0||n%p.f0) return null; const k=LG_r21bio3(n/p.f0); return k?Q(k):null; },
  w:(x,p)=>{ const n=wh(x), k=n&&n%p.f0===0?LG_r21bio3(n/p.f0):null; return k?W3_r21bio3(Q(k),[['the frequency’s share of '+p.f0+' is given, not its log',Q(n/p.f0)],['each octave is taken as twelve turns, one a step',Q(12*k)],['the turns are counted from 0 as one',Q(k+1)],['the share is halved, not its log taken',Q(n/(2*p.f0))],['each turn is counted as six whole steps',Q(6*k)]]):[]; },
  ln:(x,p,r)=>'log₂('+qs(x)+' ÷ '+p.f0+') = '+r});
nl('21·bio3.mirror',{cite:'the flipped-eye technique',mk:()=>pick([{a:1,b:2},{a:2,b:3},{a:1,b:4},{a:3,b:4},{a:2,b:6}]),
  say:(p,x,nm)=>'a flat mirror lies along y = 0, one eye is at (0, '+p.a+') and another at ('+p.b+', '+nm+'); flip the second eye across the mirror and give the x where the straight line from the first eye to the flipped eye meets the mirror',
  f:(x,p)=>qpos(x)?qd(Q(p.a*p.b),qa(Q(p.a),x)):null,
  w:(x,p)=>W3_r21bio3(qd(Q(p.a*p.b),qa(Q(p.a),x)),[['only the second eye’s height is put below',qd(Q(p.a*p.b),x)],['the bounce is taken half-way across',Q(p.b,2)],['the heights are swapped',qd(qm(x,Q(p.b)),qa(Q(p.a),x))]]),
  ln:(x,p,r)=>p.a+' × '+p.b+' ÷ ('+p.a+' + '+qs(x)+') = '+r});
/* fading-turn: the felt rate halves every T ln 2; after k halvings it is a 2ᵏ-th */
nl('21·bio3.fade',{cite:'the fading-turn technique',mk:()=>({k:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a chair is set turning steadily and its turning is felt at first as '+nm+' degrees a second; the felt rate halves every T ln 2 seconds: give the felt rate after '+p.k+' such halving time'+(p.k===1?'':'s')+', in degrees a second',
  f:(x,p)=>qpos(x)?qd(x,Q(Math.pow(2,p.k))):null,
  w:(x,p)=>W3_r21bio3(qd(x,Q(Math.pow(2,p.k))),[['each halving time is taken to take off half of the first rate',p.k<2?null:qsub(x,qm(x,Q(p.k,2)))],['the rate is halved once only',qd(x,Q(2))],['the rate is divided by the number of halvings, not halved that many times',p.k>1?qd(x,Q(p.k)):null],['the rate is doubled each time, as if the feeling grew',qm(x,Q(Math.pow(2,p.k)))],['the halvings are taken one too many',qd(x,Q(Math.pow(2,p.k+1)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 2'+['','','²','³','⁴'][p.k]+' = '+r});
/* felt-tilt: tan φ = a/g with g = 9.8 */
nl('21·bio3.tilt',{cite:'the felt-tilt technique',mk:()=>({}),
  say:(p,x,nm)=>'a plane in cloud speeds up at '+nm+' m/s² in level flight; give the tangent of the felt tilt back, the push over gravity, with g = 9.8 m/s²',
  f:x=>qpos(x)?qd(x,Q(49,5)):null,
  w:x=>W3_r21bio3(qd(x,Q(49,5)),[['the tangent is turned over, gravity over the push',qd(Q(49,5),x)],['gravity is left out',x],['gravity is added to the push below',qd(x,qa(x,Q(49,5)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ 9.8 = '+r});
sd('21·bio3.counts','21·bio3','frequencies, speeds and felt rates',()=>pick([pick([110,220,440,880,1760,3520,7040]),pick([110,220,440,880,1760]),pick([1,2,3,4,5]),pick([Q(49,10),Q(147,10),Q(98,5),Q(147,20)]),pick([16,24,32,40,48])]));
//@st
const OK_r21bio3=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isInteger(v.p)) return false; const B={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
  const m=/^([a-z-]+)/.exec(String(u)), T=BigInt(10); if(m) for(const [w,e] of [['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]]){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(!B[b]) continue; const [lo,hi]=B[b];
    for(const E of [-9,-6,-3,0,3,6,9]){ if(E<lo||E>hi) continue; const k=e-E+1; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; }
  return v.q<=12&&v.p<=60000; };
const V_r21bio3=(r,u,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r21bio3(v,u)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const P_r21bio3=(q,cs,F,W,u)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>OK_r21bio3(F(p,q.v),u)&&W(p,q.v).length>=3); return ok.length?pk(ok):null; };
/* sight-line: a thing's height to its drawn height on an upright frame d from the eye, the thing at depth z: d/z */
const F_r21bio3_draw=(p,x)=>qm(x,Q(p.d,p.z)),
  W_r21bio3_draw=(p,x)=>V_r21bio3(F_r21bio3_draw(p,x),'centimetres',[[qm(x,Q(p.z,p.d)),'the depth is put over the frame’s distance'],[qm(x,Q(p.d,p.z-p.d)),'the depth is measured from the frame, not the eye'],[x,'the picture is taken to keep the thing’s own size'],[qm(x,Q(p.d,2*p.z)),'the frame’s distance is halved']]);
T('21·bio3.draw','21·bio3','centimetres','centimetres','the sight-line technique',
  q=>q&&q.v&&qf(q.v)>=5&&qf(q.v)<=500?P_r21bio3(q,[[50,100],[50,150],[40,120],[30,90],[60,150],[50,200],[40,100]].map(([d,z])=>({d,z})),F_r21bio3_draw,W_r21bio3_draw,'centimetres'):null,
  p=>'that is the height of a thing standing '+p.z+' cm from one eye point, drawn on an upright frame '+p.d+' cm from the eye where its sight lines cross the frame, at d·y/z up: find its height on the frame in centimetres',
  F_r21bio3_draw,W_r21bio3_draw);
/* edge-motion: a card's speed straight across to the speed seen through a hole on stripes square to n, v · n */
const F_r21bio3_seen=(p,x)=>qm(x,p.a),
  W_r21bio3_seen=(p,x)=>V_r21bio3(F_r21bio3_seen(p,x),'centimetres a second',[[x,'the stripes are taken to show the whole motion'],[qm(x,p.b),'the other part of n is used'],[qd(x,p.a),'the speed is divided by the part of n'],[qm(x,qa(p.a,p.b)),'both parts of n are added']]);
T('21·bio3.seen','21·bio3','centimetres a second','centimetres a second','the edge-motion technique',
  q=>q&&q.v&&qf(q.v)>=1/2&&qf(q.v)<=100?P_r21bio3(q,[[Q(3,5),Q(4,5)],[Q(4,5),Q(3,5)],[Q(5,13),Q(12,13)],[Q(12,13),Q(5,13)]].map(([a,b])=>({a,b})),F_r21bio3_seen,W_r21bio3_seen,'centimetres a second'):null,
  p=>'that is the speed of a striped card dragged straight to the right behind a small hole; the stripes are slanted so the direction of length 1 square to them is ('+qs(p.a)+', '+qs(p.b)+'), and the hole shows only the dot product v · n: find the speed the stripes seem to move at, in centimetres a second',
  F_r21bio3_seen,W_r21bio3_seen);
/* colour-depth: the page's distance D to where a colour seems to lie, De/(e + δ) crossed or De/(e − δ) uncrossed, in mm */
const F_r21bio3_depth=(p,x)=>qm(x,Q(p.e,p.e+p.c*p.s)),
  W_r21bio3_depth=(p,x)=>V_r21bio3(F_r21bio3_depth(p,x),'centimetres',[[qm(x,Q(p.e,p.e-p.c*p.s)),p.c>0?'the shift is taken as uncrossed, so the colour is put behind the page':'the shift is taken as crossed, so the colour is put in front of the page'],[x,'the colour is taken to lie on the page'],[qm(x,Q(p.s,p.e+p.c*p.s)),'the gap to the page is given, not the distance'],[qm(x,Q(p.e+p.c*p.s,p.e)),'the fraction is turned over']]);
SING['centimetres a second']=SING['centimetres a second']||'centimetre a second';
T('21·bio3.depth','21·bio3','centimetres','centimetres','the colour-depth technique',
  q=>q&&q.v&&qf(q.v)>=20&&qf(q.v)<=500?P_r21bio3(q,[[64,8,1],[64,16,1],[60,4,1],[64,8,-1],[60,12,-1],[66,6,-1],[60,12,1],[64,4,-1]].map(([e,s,c])=>({e,s,c})),F_r21bio3_depth,W_r21bio3_depth,'centimetres'):null,
  p=>'that is the distance of a flat poster from a viewer whose eyes are '+p.e+' mm apart; the two eyes see one colour shifted sideways by '+p.s+' mm in all, '+(p.c>0?'crossed, so the lines of sight meet in front of the page, at De over (e + δ)':'uncrossed, so the lines of sight meet beyond the page, at De over (e − δ)')+': find how far off the colour seems to lie, in centimetres',
  F_r21bio3_depth,W_r21bio3_depth);
/* pitch-circle: n steps of a twelfth of an octave multiply every partial by 2^(n/12); twelve steps double it */
const F_r21bio3_octave=(p,x)=>qm(x,Q(Math.pow(2,p.n/12))),
  W_r21bio3_octave=(p,x)=>V_r21bio3(F_r21bio3_octave(p,x),'hertz',[[x,'the tone is taken to come back, so the partial is left where it was'],[qm(x,Q(p.n)),'each step is taken to add one partial’s worth, not a twelfth of a turn'],[qd(x,Q(Math.pow(2,p.n/12))),'the steps are taken downward'],[qa(x,Q(p.n*55,12)),'each step is taken to add a twelfth of 55 a second']]);
T('21·bio3.octave','21·bio3','hertz','hertz','the pitch-circle technique',
  q=>q&&q.v&&qf(q.v)>=20&&qf(q.v)<=8000?P_r21bio3(q,[12,24,36].map(n=>({n})),F_r21bio3_octave,W_r21bio3_octave,'hertz'):null,
  p=>'that is the frequency of one partial of a tone built from partials an octave apart; it is raised '+p.n+' steps of a twelfth of an octave, each step multiplying it by 2 to the power 1/12: find its new frequency in hertz',
  F_r21bio3_octave,W_r21bio3_octave);
//@src
S('21·bio3.s_card','21·bio3','centimetres a second','stripes behind a hole',()=>{ const n=pk([3,5,6,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' drags a striped card behind a hole cut in paper at '+AT()+', straight to the right at '+n+' centimetres a second.'}; });
S('21·bio3.s_tone','21·bio3','hertz','a partial of a tone',()=>{ const n=pk([55,110,220,440,880]), w=pk(WHO); return {v:Q(n),story:w+' builds a tone on a computer at '+AT()+'; its lowest partial is '+n+' hertz.'}; });
S('21·bio3.s_poster','21·bio3','centimetres','a poster on a wall',()=>{ const n=pk([60,66,80,90,100,120]), w=pk(WHO); return {v:Q(n),story:w+' stands in front of a poster of red letters on blue at '+AT()+', '+n+' centimetres from it.'}; });
