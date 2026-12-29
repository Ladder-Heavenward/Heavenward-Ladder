/* 27·comp3 How Does a Screen Shade a Scene? (computing, rung 27). Techniques: band, cool-warm, light-later, four-number, nine-number.
   Numbers from the page: the light term max(0, n · l), a band cut at 0.5; t = (1 + n · l)/2 between C = (0.2, 0.3, 0.8) and
   W = (0.9, 0.8, 0.3); two hundred lamps, each pixel drawn about three times, each lamp on a twentieth of the screen; 16 bytes a
   pixel in the pixel store; a sky with glow a = 1 and lean 0.5 straight up gathers πa + (2π/3) d · n, so the roof gets twice the floor.
   Screen sizes in the store link and the channels in the mix link are made-up cases.
   No link: the outward vector divides by a length that is a root (√2); the nine-number technique's weights mix π with π/4 and π/3
   so its roof, wall and floor (3.87, 3.30, 1.78) are not exact. */
//@nl
const W_r27comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r27comp3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* cool-warm: the blend weight t = (1 + n · l)/2 */
nl('27·comp3.weight',{cite:'the cool-warm technique',mk:()=>({}),
  say:(p,x,nm)=>'a spot’s outward vector and the vector to the light, both of length 1, have dot '+nm+'; the cool-warm blend weights the warm colour by t = (1 + n · l)/2: give t',
  f:x=>x.p>0&&x.p<=x.q?G_r27comp3(qd(qa(Q(1),x),Q(2))):null,
  w:x=>W_r27comp3(qd(qa(Q(1),x),Q(2)),[['the dot is used as the weight itself',x],['the 1 is added but not halved',qa(Q(1),x)],['the dot is halved and the 1 forgotten',qd(x,Q(2))],['the dot is taken from 1, sending the lit side to the cool end',qd(qsub(Q(1),x),Q(2))]]),
  ln:(x,p,r)=>'t = (1 + '+qs(x)+') ÷ 2 = '+r});
/* cool-warm: one channel moves along a straight line from the cool colour to the warm one, C + t(W − C) */
nl('27·comp3.mix',{cite:'the cool-warm technique',mk:()=>pick([{t:Q(1,2),w:Q(1)},{t:Q(1,3),w:Q(1)},{t:Q(2,3),w:Q(1)},{t:Q(1,2),w:Q(1,2)},{t:Q(1,4),w:Q(1)},{t:Q(3,4),w:Q(1)}]),
  say:(p,x,nm)=>'one channel of a cool colour is '+nm+' and the same channel of the warm colour is '+qs(p.w)+', each from 0 to 1, and colours mix as vectors; a spot’s blend weight toward the warm colour is '+qs(p.t)+': give the spot’s channel',
  f:(x,p)=>x.p>0&&x.p<=x.q&&!qe(x,p.w)?G_r27comp3(qa(x,qm(p.t,qsub(p.w,x)))):null,
  w:(x,p)=>W_r27comp3(qa(x,qm(p.t,qsub(p.w,x))),[['the weight is put on the warm colour alone, the cool one dropped',qm(p.t,p.w)],['the cool colour is added to the weighted warm one',qa(x,qm(p.t,p.w))],['the weight is put on the cool end, the ends swapped',qa(p.w,qm(p.t,qsub(x,p.w)))],['the two colours are averaged whatever the weight',qd(qa(x,p.w),Q(2))],['the weight is given as the channel',p.t]]),
  ln:(x,p,r)=>qs(x)+' + '+qs(p.t)+' × ('+qs(p.w)+' − '+qs(x)+') = '+r});
/* band: the light term is cut at chosen values into flat bands, counted from the darkest */
nl('27·comp3.band',{cite:'the band technique',mk:()=>pick([{c:[Q(1,2)]},{c:[Q(1,3),Q(2,3)]},{c:[Q(1,4),Q(1,2),Q(3,4)]}]),
  say:(p,x,nm)=>'a cartoon cuts a dull surface’s light term max(0, n · l) into flat bands at '+p.c.map(qs).join(' and ')+', the darkest band numbered 1 and a value on a cut going to the band above; the light term is '+nm+': give its band',
  f:(x,p)=>x.p>0&&x.p<=x.q?Q(1+p.c.filter(c=>!qlt(x,c)).length):null,
  w:(x,p)=>{ const b=1+p.c.filter(c=>!qlt(x,c)).length, n=p.c.length+1; return W_r27comp3(Q(b),[['the bands are counted from the brightest',Q(n+1-b)],['the cuts passed are counted, not the bands',Q(b-1)],['one band too high is read',b<n?Q(b+1):null],['the top band is given to every lit spot',Q(n)],['one band too low is read',Q(b-1)]]); },
  ln:(x,p,r)=>qs(x)+' is at or past '+p.c.filter(c=>!qlt(x,c)).length+' of the cuts, so band '+r});
/* light-later: each lamp touches only the pixels it reaches, so the light sums a pixel are the lamps times the share each reaches */
nl('27·comp3.later',{cite:'the light-later technique',mk:()=>({k:pick([20,10,4,5])}),
  say:(p,x,nm)=>'a night scene has '+nm+' lamps, each reaching 1/'+p.k+' of the screen, and drawn the plain way each pixel is drawn about three times; lit later from the pixel store, give the light sums a pixel takes on average',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r27comp3(Q(n,p.k)):null; },
  w:(x,p)=>{ const n=wh(x); return W_r27comp3(Q(n,p.k),[['every lamp is summed at every pixel, as if each reached the whole screen',Q(n)],['the plain way is counted, every lamp at each of three draws',Q(3*n)],['the three draws are kept after lighting later',Q(3*n,p.k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r});
/* four-number: a sky of glow a = 1 and lean d straight up gives the roof π(1 + 2d/3) and the floor π(1 − 2d/3) */
nl('27·comp3.roof',{cite:'the four-number technique',mk:()=>({}),
  say:(p,x,nm)=>'a sky has an even glow a = 1 and a lean d = '+nm+' straight up, and a dull surface with outward vector n gathers πa + (2π/3) d · n; give how many times what the floor gathers the roof gathers',
  f:x=>x.p>0&&x.p*2<x.q*3?G_r27comp3(qd(qa(Q(1),qm(x,Q(2,3))),qsub(Q(1),qm(x,Q(2,3))))):null,
  w:x=>W_r27comp3(qd(qa(Q(1),qm(x,Q(2,3))),qsub(Q(1),qm(x,Q(2,3)))),[['the light arriving from straight up and straight down is compared, not what is gathered',x.p<x.q?qd(qa(Q(1),x),qsub(Q(1),x)):null],['the roof alone is given, in units of π',qa(Q(1),qm(x,Q(2,3)))],['the roof less the floor is given',qm(x,Q(4,3))],['the 2/3 is dropped on the floor only',x.p<x.q?qd(qa(Q(1),qm(x,Q(2,3))),qsub(Q(1),x)):null]]),
  ln:(x,p,r)=>'(1 + 2/3 · '+qs(x)+') ÷ (1 − 2/3 · '+qs(x)+') = '+r});
sd('27·comp3.dots','27·comp3','dots, weights, leans and lamps',()=>pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4),Q(1,5),Q(4,5),Q(1),Q(200),Q(40),Q(60),Q(100)]));
//@st
SING['megabytes']='megabyte';
const SI_r27comp3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27comp3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27comp3(v);
const V_r27comp3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27comp3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* light-later: bytes kept a pixel to the pixel store's size, times the screen's pixels in millions */
const SC_r27comp3=[['1,000 by 1,000',Q(1)],['2,000 by 1,000',Q(2)],['2,000 by 2,000',Q(4)],['1,000 by 500',Q(1,2)],['4,000 by 2,000',Q(8)]];
const WS_r27comp3=(x,c)=>V_r27comp3(qm(x,c[1]),[[qm(x,qm(c[1],Q(8))),'the bytes are counted as bits'],[qm(x,qm(c[1],Q(1000))),'a million pixels is taken as a thousand million'],[qd(x,c[1]),'the bytes are divided by the pixels'],[qm(x,qm(c[1],Q(3))),'the store is taken three times over, once for each draw']]);
T('27·comp3.store','27·comp3','bytes','megabytes','the light-later technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>64) return null; const s=pk(SC_r27comp3.filter(s=>OK_r27comp3(qm(q.v,s[1]))&&WS_r27comp3(q.v,s).length===3)); return s?{s}:null; },
  p=>'that is what a pixel store keeps for each pixel, the nearest surface’s depth, outward vector and colour, on a screen of '+p.s[0]+' pixels: find the size of the store in megabytes',
  (p,x)=>qm(x,p.s[1]),
  (p,x)=>WS_r27comp3(x,p.s));
//@src
S('27·comp3.s_store','27·comp3','bytes','a pixel store',()=>{ const n=pk([8,12,16,20,24,32]), w=pk(WHO); return {v:Q(n),story:w+' lays out a pixel store for a game at '+AT()+': '+n+' bytes for each pixel.'}; });
