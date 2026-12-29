/* 27·nav2 What Can a Satellite Picture Measure? (navigation, rung 27). Techniques: haze, green-index, turned-band, sharpening,
   two-date, depth, two-channel, echo-curve, two-pass.
   Numbers from the page: a field (0.12, 0.10, 0.08, 0.40) less the lake's haze (0.07, 0.04, 0.02, 0.00); the green index
   (N − R)/(N + R), crop 0.45 and 0.05 giving 0.80; the turning rows (0.6, 0.8) and (−0.8, 0.6), dry soil (0.18, 0.24) giving b = 0.30;
   sharpening by fine grey over coarse grey, 0.14 over 0.10; the depth line m₁ = (8 − 2) ÷ (1.30 − 1.10) = 30; T₁₁ + c(T₁₁ − T₁₂) with
   c = 2.5 (295.0 and 293.8 K giving 298.0 K); looks at 0°, 45°, 90° giving A + p = 1.10, A − p = 0.90, A = 1.00; one band of radar
   change is λ/2 = 2.8 cm, four bands 11.2 cm. Readings are written in hundredths of the sunlight. Other readings and gaps are cases.
   No link: the two-date technique's change and blend give differences that may be of either sign and a weight with no count to
   carry; the depth technique's logs of readings are not exact; the echo-curve direction, half the angle of (p, q), is not exact. */
//@nl
const W_r27nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r27nav2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* haze: the dark-cell haze comes off each band's reading */
nl('27·nav2.haze',{cite:'the haze technique',mk:()=>({h:pick([2,4,5,7])}),
  say:(p,x,nm)=>'a cell reads '+nm+' hundredths of the sunlight in one band, and the darkest cells of the scene read '+p.h+' hundredths in that band, the air’s own glow; give what the ground sends, in hundredths',
  f:(x,p)=>qlt(Q(p.h),x)?G_r27nav2(qsub(x,Q(p.h))):null,
  w:(x,p)=>W_r27nav2(qsub(x,Q(p.h)),[['the haze is added, not taken off',qa(x,Q(p.h))],['the haze is left on',x],['the reading is divided by the haze',qd(x,Q(p.h))],['the haze is taken off twice, once for each way through the air',qlt(Q(2*p.h),x)?qsub(x,Q(2*p.h)):null]]),
  ln:(x,p,r)=>qs(x)+' − '+p.h+' = '+r});
/* green-index: with near infrared k times the red, (N − R)/(N + R) = (k − 1)/(k + 1) */
nl('27·nav2.green',{cite:'the green-index technique',mk:()=>({}),
  say:(p,x,nm)=>'after the haze is off, a cell reads '+nm+' times as much in the near infrared as in the red; give its green index, the difference of near infrared and red over their sum',
  f:x=>qpos(x)&&qlt(Q(1),x)?G_r27nav2(qd(qsub(x,Q(1)),qa(x,Q(1)))):null,
  w:x=>W_r27nav2(qd(qsub(x,Q(1)),qa(x,Q(1))),[['the sum is put over the difference',qd(qa(x,Q(1)),qsub(x,Q(1)))],['the difference is put over the near infrared alone',qd(qsub(x,Q(1)),x)],['the difference is not divided at all',qsub(x,Q(1))],['the ratio itself is taken as the index',x]]),
  ln:(x,p,r)=>'('+qs(x)+' − 1) ÷ ('+qs(x)+' + 1) = '+r});
/* turned-band: a soil on the soil line has N = 4R/3, so its brightness 0.6R + 0.8N is 5R/3 */
nl('27·nav2.soil',{cite:'the turned-band technique',mk:()=>({}),
  say:(p,x,nm)=>'a bare soil cell reads '+nm+' hundredths in the red and four thirds of that in the near infrared, on the soil line; give its brightness 0.6 R + 0.8 N, in hundredths',
  f:x=>qpos(x)?G_r27nav2(qm(x,Q(5,3))):null,
  w:x=>W_r27nav2(qm(x,Q(5,3)),[['the near infrared is taken equal to the red',qm(x,Q(7,5))],['the near infrared reading is given',qm(x,Q(4,3))],['the readings are added, not weighted by the row',qm(x,Q(7,3))],['the weights are swapped, 0.8 R + 0.6 N',qm(x,Q(8,5))]]),
  ln:(x,p,r)=>'0.6 × '+qs(x)+' + 0.8 × 4/3 × '+qs(x)+' = '+r});
/* sharpening: each colour band times the fine grey over the coarse grey */
nl('27·nav2.sharp',{cite:'the sharpening technique',mk:()=>pick([{g:14,c:10},{g:12,c:10},{g:8,c:10},{g:6,c:10},{g:9,c:12},{g:15,c:12}]),
  say:(p,x,nm)=>'a coarse cell reads '+nm+' hundredths in one colour band and '+p.c+' hundredths as a grey made from its colours; one fine grey cell inside it reads '+p.g+' hundredths: give that fine cell’s reading in the colour band, in hundredths',
  f:(x,p)=>qpos(x)?G_r27nav2(qm(x,Q(p.g,p.c))):null,
  w:(x,p)=>W_r27nav2(qm(x,Q(p.g,p.c)),[['the grey ratio is turned upside down',qm(x,Q(p.c,p.g))],['the grey difference is added, not the ratio multiplied',qa(x,qsub(Q(p.g),Q(p.c)).p>0?qsub(Q(p.g),Q(p.c)):Q(0))],['the fine grey reading is given',Q(p.g)],['the coarse colour is kept unchanged',x]]),
  ln:(x,p,r)=>qs(x)+' × '+p.g+'/'+p.c+' = '+r});
/* depth: two soundings fix the line of depth against log ratio, its slope m₁ = depth gap ÷ ratio gap */
nl('27·nav2.slope',{cite:'the depth technique',mk:()=>({d:pick([Q(1,5),Q(1,10),Q(1,4),Q(1,2)])}),
  say:(p,x,nm)=>'two soundings from a boat in a clear bay differ in depth by '+nm+' m, and their cells’ log ratios differ by '+qs(p.d)+'; give the slope m₁ of the line from log ratio to depth, in metres for each unit of log ratio',
  f:(x,p)=>qpos(x)?G_r27nav2(qd(x,p.d)):null,
  w:(x,p)=>W_r27nav2(qd(x,p.d),[['the depth gap is multiplied by the ratio gap',qm(x,p.d)],['the ratio gap is left out',x],['the line is turned round, ratio over depth',qd(p.d,x)],['the depth gap is halved, as for there and back',qd(qd(x,p.d),Q(2))]]),
  ln:(x,p,r)=>'m₁ = '+qs(x)+' ÷ '+qs(p.d)+' = '+r});
/* echo-curve: looks along θ = 0 and across at 90° read A + p and A − p, so A is their mean */
nl('27·nav2.echo',{cite:'the echo-curve technique',mk:()=>({d:pick([10,20,30,40])}),
  say:(p,x,nm)=>'a satellite radar reads a patch of sea at '+nm+' hundredths looking at θ = 0 and '+p.d+' hundredths less looking at θ = 90°; the echo is A + p cos 2θ + q sin 2θ: give A, in hundredths',
  f:(x,p)=>qlt(Q(p.d),x)?G_r27nav2(qsub(x,Q(p.d,2))):null,
  w:(x,p)=>W_r27nav2(qsub(x,Q(p.d,2)),[['the look across is taken as A',qsub(x,Q(p.d))],['the look along is taken as A',x],['the two looks are added and not halved',qsub(qm(x,Q(2)),Q(p.d))],['the gap is taken as A',Q(p.d)]]),
  ln:(x,p,r)=>'A = ('+qs(x)+' + '+qs(qsub(x,Q(p.d)))+') ÷ 2 = '+r});
sd('27·nav2.counts','27·nav2','readings in hundredths, ratios and gaps',()=>pick([pick([12,20,24,30,40,45,60]),pick([2,3,4,5,9]),pick([1,2,3,4,6,8])]));
//@st
const SI_r27nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r27nav2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r27nav2(v)&&qf(v)<=99999;
const V_r27nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r27nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* two-pass: a radar's wavelength in centimetres to the ground's motion along the line of sight, n bands each λ/2 */
T('27·nav2.bands','27·nav2','centimetres','centimetres','the two-pass technique',
  q=>{ const n=pk([1,2,3,4,5,6].filter(n=>qf(q.v)<=40&&OK_r27nav2(qd(qm(q.v,Q(n)),Q(2))))); return n?{n}:null; },
  p=>'that is the wavelength of a satellite radar that passes over a hillside twice; counted outward from still ground the picture shows '+p.n+' band'+(p.n===1?'':'s')+' of equal change of the echo’s turn, and the echo goes there and back: find the ground’s motion along the line of sight in centimetres',
  (p,x)=>qd(qm(x,Q(p.n)),Q(2)),
  (p,x)=>V_r27nav2(qd(qm(x,Q(p.n)),Q(2)),[[qm(x,Q(p.n)),'each band is taken as a whole wavelength, forgetting there and back'],[qd(x,Q(2)),'one band is read, not all of them'],[qd(qm(x,Q(p.n)),Q(4)),'the there and back is halved twice'],[qd(qm(x,Q(p.n+1)),Q(2)),'the still ground is counted as a band']]));
/* two-channel: the 11-micrometre channel's kelvin to the sea's warmth, adding c times the gap to the 12-micrometre channel */
T('27·nav2.sea','27·nav2','kelvin','kelvin','the two-channel technique',
  q=>{ if(qf(q.v)<250||qf(q.v)>330) return null; const g=pk([Q(2,5),Q(4,5),Q(6,5),Q(8,5),Q(2)].filter(g=>OK_r27nav2(qa(q.v,qm(g,Q(5,2)))))); return g?{g}:null; },
  p=>'that is the sea’s warmth as read in a satellite channel near 11 micrometres; the neighbouring channel near 12 micrometres reads '+qs(p.g)+' K colder, since water vapour dims it more, and the fitted multiple is 2.5: find the corrected warmth of the sea in kelvin',
  (p,x)=>qa(x,qm(p.g,Q(5,2))),
  (p,x)=>V_r27nav2(qa(x,qm(p.g,Q(5,2))),[[x,'the 11-micrometre reading is taken as the sea’s warmth'],[qa(x,p.g),'the gap is added without its multiple'],[qa(x,qn(qm(p.g,Q(5,2)))),'the correction is taken off, as if vapour warmed the reading'],[qa(x,qm(p.g,Q(5))),'the multiple is doubled']]),{par:1});
//@src
S('27·nav2.s_radar','27·nav2','centimetres','a radar’s wavelength',()=>{ const w=pk(WHO); return {v:Q(28,5),story:w+' reads the sheet of a satellite radar used over a hillside near '+AT()+': its wavelength is 5.6 centimetres.'}; });
S('27·nav2.s_sea','27·nav2','kelvin','a channel reading of the sea',()=>{ const n=pk([290,292,293,295,296,298,300]), w=pk(WHO); return {v:Q(n),story:w+' reads a cloud-free cell of sea off '+AT()+' in the channel near 11 micrometres: '+n+' kelvin.'}; });
