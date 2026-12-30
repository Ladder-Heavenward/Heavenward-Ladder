/* 31·phys3 How Do You Space Colours So Equal Steps Look Equal? (light and optics, rung 31). Techniques: cell-response, rescaling,
   even-step, hue-drift, appearance-model. Numbers only from the page: white under the lamp (1.10, 0.98, 0.60), chip (0.55, 0.43, 0.12),
   each over white’s; reflected-light number Y over a perfect white’s times 100; lightness 116 × cube root − 16 (0.79 gives 76);
   fullness √(a² + b²); F_L ≈ 0.1 (5L_A)^(1/3); fullness seen as C F_L^(1/4), (2.15/0.46)^(1/4) ≈ 1.47. The looks k times as light
   or as full and the b-to-a shares (3/4, 5/12) are made-up cases.
   Number links only: the one amount with a unit, the adapting level in candelas a square metre, enters only through F_L = 0.1 ∛(5L_A),
   which is exact at a handful of levels (25, 200, 675) that a chain almost never hands in, so it has no link and no station; the cube
   and fourth-power links carry the same roots, worked from the look back to the light.
   No link: the cell-response grid’s fitted entries run to hundredths and give no exact card; the hue-drift technique names which way a
   hue moves and three fixed wavelengths, nothing to work out. */
//@nl
const W3_r31phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!sm(v)||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* rescaling: a cell's response to the sample over its response to white under the same light */
nl('31·phys3.rescale',{cite:'the rescaling technique',mk:()=>({w:pick([Q(11,10),Q(3,5),Q(6,5),Q(4,5),Q(1,2),Q(5,4)])}),
  say:(p,x,nm)=>'under a lamp one kind of colour cell gives '+nm+' for a paint chip and '+qs(p.w)+' for a white sheet beside it; give the chip’s rescaled response for that cell',
  f:(x,p)=>qpos(x)&&qlt(x,p.w)?qd(x,p.w):null,
  w:(x,p)=>W3_r31phys3(qd(x,p.w),[['the response is multiplied by white’s',qm(x,p.w)],['white’s is put over the chip’s',qd(p.w,x)],['white’s is taken away, not divided out',qsub(p.w,x)]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.w)+' = '+r});
/* cell-response: the reflected-light number, Y over a perfect white's Y, times 100 */
nl('31·phys3.number',{cite:'the cell-response technique',mk:()=>({w:pick([1,2,4,5,10,20])}),
  say:(p,x,nm)=>'a surface’s middle sum Y is '+nm+', and a perfect white’s under the same light is '+p.w+'; give the surface’s reflected-light number',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.w))?qm(qd(x,Q(p.w)),Q(100)):null,
  w:(x,p)=>W3_r31phys3(qm(qd(x,Q(p.w)),Q(100)),[['the share is not multiplied by 100',qd(x,Q(p.w))],['white’s is put over the surface’s',qm(qd(Q(p.w),x),Q(100))],['white’s Y is not divided out',qm(x,Q(100))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.w+' × 100 = '+r});
/* even-step: lightness goes as the cube root of the light, so a grey that looks k times as light sends back k³ times the light */
nl('31·phys3.cube',{cite:'the even-step technique',mk:()=>({}),
  say:(p,x,nm)=>'one grey card looks '+nm+' times as light as another under the same lamp, and lightness goes as the cube root of the light sent back; give how many times the light it sends back',
  f:x=>qpos(x)&&!qe(x,Q(1))&&qlt(x,Q(10))?qm(x,qm(x,x)):null,
  w:x=>W3_r31phys3(qm(x,qm(x,x)),[['twice as light is taken to mean twice the light',x],['the look is multiplied by 3, not cubed',qm(Q(3),x)],['the look is squared, not cubed',qm(x,x)],['the cube root is taken instead of the cube',null]]),
  ln:(x,p,r)=>qs(x)+'³ = '+r});
/* even-step: lightness out of 100 from the cube root of the share, 116 c − 16 */
nl('31·phys3.lstar',{cite:'the even-step technique',mk:()=>({}),
  say:(p,x,nm)=>'the cube root of the share of a white’s light that a surface sends back is '+nm+'; give its lightness out of 100, 116 times the cube root less 16',
  f:x=>qlt(Q(1,5),x)&&!qlt(Q(1),x)?qsub(qm(Q(116),x),Q(16)):null,
  w:x=>W3_r31phys3(qsub(qm(Q(116),x),Q(16)),[['the 16 is not taken off',qm(Q(116),x)],['the cube root is read as the lightness share, times 100',qm(Q(100),x)],['100 is used for 116 and the 16 taken off',qsub(qm(Q(100),x),Q(16))],['the 16 is added',qa(qm(Q(116),x),Q(16))]]),
  ln:(x,p,r)=>'116 × '+qs(x)+' − 16 = '+r});
/* even-step: fullness, the length of (a, b), with b a set share of a */
nl('31·phys3.full',{cite:'the even-step technique',mk:()=>pick([{k:Q(3,4),r:Q(5,4)},{k:Q(4,3),r:Q(5,3)},{k:Q(5,12),r:Q(13,12)},{k:Q(12,5),r:Q(13,5)}]),
  say:(p,x,nm)=>'a colour’s red-to-green number a is '+nm+' and its yellow-to-blue number b is '+qs(p.k)+' of a; give its fullness, the length of (a, b)',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W3_r31phys3(qm(x,p.r),[['a and b are added, not squared and rooted',qm(x,qa(Q(1),p.k))],['the squares are added but not rooted',qm(qm(x,x),qa(Q(1),qm(p.k,p.k)))],['the larger of the two is taken',qlt(Q(1),p.k)?qm(x,p.k):x],['one is taken from the other',qlt(Q(1),p.k)?qm(x,qsub(p.k,Q(1))):qm(x,qsub(Q(1),p.k))]]),
  ln:(x,p,r)=>'√(a² + b²) = '+qs(x)+' × √(1 + ('+qs(p.k)+')²) = '+qs(x)+' × '+qs(p.r)+' = '+r});
/* appearance-model: fullness seen goes as the fourth root of the level factor, so k times as full needs k⁴ times F_L */
nl('31·phys3.fuller',{cite:'the appearance-model technique',mk:()=>({}),
  say:(p,x,nm)=>'fullness seen goes as the chroma times the fourth root of the level factor F_L, and the same chroma looks '+nm+' times as full outdoors as in a dim hall; give how many times the hall’s F_L the outdoor F_L is',
  f:x=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(6))?qm(qm(x,x),qm(x,x)):null,
  w:x=>W3_r31phys3(qm(qm(x,x),qm(x,x)),[['fullness is taken to grow as F_L itself',x],['the look is squared, not taken to the fourth power',qm(x,x)],['the look is multiplied by 4',qm(Q(4),x)],['the look is cubed, as for lightness',qm(x,qm(x,x))]]),
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
sd('31·phys3.counts','31·phys3','responses, Y values and cube roots',()=>pick([pick([Q(1,2),Q(3,4),Q(2,5),Q(3,10),Q(9,10),Q(1,3)]),pick([Q(1,2),Q(3,4),Q(4,5),Q(2,3),1])]));
sd('31·phys3.levels','31·phys3','how many times as light or as full, and the numbers a',()=>pick([pick([2,3,4,Q(3,2),Q(4,3),Q(5,4)]),pick([4,8,12,20,Q(1,2),Q(3,4)])]));
