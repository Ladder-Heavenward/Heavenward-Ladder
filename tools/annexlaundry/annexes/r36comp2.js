/* 36·comp2 How Does a Camera Catch Colour? (computing, rung 36). Techniques: mosaic, right-edge, ray-wavelength, painting, box-cut,
   tile-matching, one-reading.
   The page’s amounts are counts, levels, bytes, chart lengths and readings with no unit a walk could carry (absorbance and the colour
   number have none), so number links only.
   Numbers only from the page: a red place’s green the average of its four green neighbours ((255 + 0 + 0 + 0)/4); twelve bits, the
   brightest stop holding half the levels (2048 of 4096), each stop down half again; purity |WC|/|WP| = 0.12/0.16; 2⁸ = 256 boxes in
   eight rounds; distance √(100 + 25 + 100) = 15 in the cube; a 1 in 10 dilution multiplied back. Other bit depths, readings and
   distances are cases; bit depths stay at ten or below so the levels stay under a thousand.
   No link: the painting technique maps readings to colours by a stated grid and a scale of rising lightness, a choice, not an amount;
   the one-reading factor 12.7 never gives an exact small answer, so its link is the dilution multiplied back. */
//@nl
const W_r36comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r36comp2=n=>{ if(!(n>=2)||(n&(n-1))!==0) return null; let k=0; while((1<<k)<n) k++; return k; };
/* mosaic: a red place’s green is the average of its four green neighbours */
nl('36·comp2.fill',{cite:'the mosaic technique',mk:()=>{ const v=[0,64,128,192,255,100,200]; return {a:pick(v),b:pick(v),c:pick(v)}; },
  say:(p,x,nm)=>'a red place of a two-by-two mosaic has four green neighbours beside it, reading '+nm+', '+p.a+', '+p.b+' and '+p.c+': give the green it is filled in with, the average of the four',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=255?Q(n+p.a+p.b+p.c,4):null; },
  w:(x,p)=>{ const n=wh(x); return W_r36comp2(Q(n+p.a+p.b+p.c,4),[['the four are added but not divided',n+p.a+p.b+p.c],['the sum is divided by three',Q(n+p.a+p.b+p.c,3)],['only the two neighbours in the same row are averaged',Q(n+p.a,2)],['the first neighbour alone is taken',n]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.a+' + '+p.b+' + '+p.c+') ÷ 4 = '+r});
/* right-edge: a count of b bits; the brightest stop holds half of all 2^b levels */
nl('36·comp2.levels',{cite:'the right-edge technique',mk:()=>({}),
  say:(p,x,nm)=>'a camera keeps each well’s count in '+nm+' bits, in proportion to the light; give how many levels the brightest stop holds',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=10?Q(Math.pow(2,n-1)):null; },
  w:x=>{ const n=wh(x); return W_r36comp2(Q(Math.pow(2,n-1)),[['all the levels are counted, not the brightest stop',Math.pow(2,n)],['the largest count is given',Math.pow(2,n)-1],['the bits are halved',Q(n,2)],['the stop below the brightest is taken',Math.pow(2,n-2)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' ÷ 2 = '+r});
/* right-edge: each stop down holds half the levels of the stop above */
nl('36·comp2.stops',{cite:'the right-edge technique',mk:()=>({n:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'the brightest stop of a camera’s counts holds '+nm+' levels; give how many levels the stop '+p.n+' stop'+(p.n===1?'':'s')+' down holds',
  f:(x,p)=>{ const m=wh(x), d=Math.pow(2,p.n); return m&&m>0&&m%d===0?Q(m/d):null; },
  w:(x,p)=>{ const m=wh(x), d=Math.pow(2,p.n); return W_r36comp2(Q(m/d),[['one level is taken off for each stop',m-p.n],['the levels are divided by twice the stops',Q(m,2*p.n)],['the levels are doubled for each stop',m*d],['one stop too many is halved',Q(m,2*d)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2'+(p.n>1?'^'+p.n:'')+' = '+r});
/* ray-wavelength: purity = distance from white ÷ the edge’s distance from white along the same ray */
nl('36·comp2.purity',{cite:'the ray-wavelength technique',mk:()=>({d:pick([16,20,24,25,12,10,8])}),
  say:(p,x,nm)=>'on the colour chart a colour sits '+nm+' hundredths from the white point along its ray, and the curve of spikes is '+p.d+' hundredths from white along the same ray: give the colour’s purity',
  f:(x,p)=>x&&x.p>0&&qlt(x,Q(p.d))?qd(x,Q(p.d)):null,
  w:(x,p)=>W_r36comp2(qd(x,Q(p.d)),[['the ratio is turned over',qd(Q(p.d),x)],['the share of the way still to go is given',qd(qsub(Q(p.d),x),Q(p.d))],['the distance itself is given as a share of the whole chart',qd(x,Q(100))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.d+' = '+r});
/* box-cut: k colours, a power of two, take log₂ k rounds of cutting every box in two */
nl('36·comp2.rounds',{cite:'the box-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'a palette of '+nm+' colours is chosen by cutting every box at the middle value of its colours, once a round: give the rounds it takes',
  f:x=>{ const k=wh(x), r=k?LG_r36comp2(k):null; return r?Q(r):null; },
  w:x=>{ const k=wh(x), r=LG_r36comp2(k); return W_r36comp2(Q(r),[['the cuts are counted, not the rounds',k-1],['the colours are halved',Q(k,2)],['the first box is counted as a round',r+1],['one cut is taken to make one more box each round',k]]); },
  ln:(x,p,r)=>'2^'+r+' = '+qs(x)+', so '+r+' rounds'});
/* box-cut: r rounds make 2^r boxes */
nl('36·comp2.boxes',{cite:'the box-cut technique',mk:()=>({}),
  say:(p,x,nm)=>'every box of colours is cut in two at its middle value, '+nm+' rounds in all; give the colours in the palette, one for each box',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return W_r36comp2(Q(Math.pow(2,n)),[['each round is taken to add two boxes',2*n],['the rounds are squared',n*n],['the first round is not counted',Math.pow(2,n-1)],['each round is taken to add one box',n+1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
/* tile-matching: distance in the cube, √(a² + b² + c²), the three differences in a stated pattern */
const NP_r36comp2=[{d:'by that in two of the amounts and by half of it in the third',k:Q(3,2),s:Q(5,2),m:Q(1),q:Q(9,4)},
  {d:'by that in one amount and by twice that in each of the other two',k:Q(3),s:Q(5),m:Q(2),q:Q(9)},
  {d:'by that in one amount, by four times that in another and by eight times that in the third',k:Q(9),s:Q(13),m:Q(8),q:Q(81)}];
nl('36·comp2.near',{cite:'the tile-matching technique',mk:()=>pick(NP_r36comp2),
  say:(p,x,nm)=>'a cell’s average colour and a library photo’s average differ by '+nm+', '+p.d+': give their distance in the cube',
  f:(x,p)=>x&&x.p>0?qm(x,p.k):null,
  w:(x,p)=>W_r36comp2(qm(x,p.k),[['the differences are added, not squared',qm(x,p.s)],['only the largest difference is taken',qm(x,p.m)],['the square root is not taken',qm(qm(x,x),p.q)]]),
  ln:(x,p,r)=>'√('+qs(x)+'² × '+qs(p.q)+') = '+qs(p.k)+' × '+qs(x)+' = '+r});
/* one-reading: a diluted sample’s reading times the dilution */
nl('36·comp2.dilute',{cite:'the one-reading technique',mk:()=>({n:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a dark syrup is diluted 1 in '+p.n+' with clear water so that its reading can be trusted, and the diluted sample’s colour number is '+nm+': give the colour number of the syrup itself',
  f:(x,p)=>x&&x.p>0?qm(x,Q(p.n)):null,
  w:(x,p)=>W_r36comp2(qm(x,Q(p.n)),[['the reading is divided by the dilution',qd(x,Q(p.n))],['the dilution is added',qa(x,Q(p.n))],['the dilution is forgotten',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.n+' = '+r});
sd('36·comp2.counts','36·comp2','bits, levels, colours, readings and differences',()=>pick([pick([6,7,8,9,10]),pick([128,256,512,64]),pick([4,8,16,32,64,256]),pick([2,3,5,6,7,8,9,10,12,20]),pick([Q(79,10),12,8,Q(17,2)])]));
