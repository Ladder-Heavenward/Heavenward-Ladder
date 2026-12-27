/* 9·bio4 How Do You Separate Cells and Molecules? (biology, rung 9). Techniques: cushion, pull, settling, fall, thickness, charge,
   purification, letter-share, light. Numbers only from the page: pull goes as distance × turns squared (10 cm to 15 cm gives 3/2);
   a stack of 8 cells falls 4 times as fast (cube root, then square); upper fall in mm: a man's age over 2, a woman's age plus 10
   over 2; each rise of 0.1 in packed share multiplies thickness by 1.5; no charge at the mean of the two ends of the 0 stretch
   (aspartate 1.9 and 3.7, lysine 9.0 and 10.5); purity = units ÷ mg of protein (crude 1000 mg); A = T and G = C;
   melting 2 degrees each A or T and 4 each G or C for 14 to 20 letters; reading 1 = 50 µg a mL double-stranded DNA, 33 single,
   40 RNA, thinned 1 in 10 (a µg a mL is a milligram a litre). The other spins and thinnings are made-up cases.
   No link: the cushion technique compares densities and gives an order, not an amount; the settling technique needs numbers of
   10⁻¹³ seconds and drag beyond the rung, and its point, that the parts' numbers do not add, has no step to take. */
//@nl
const W3_r09bio4=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r09bio4=r=>r&&r.p>0&&r.p<=999&&r.q<=12?r:null;
/* pull: the pull on a spun tube goes as the distance times the turns squared */
nl('9·bio4.pull',{cite:'the pull technique',mk:()=>pick([{s:'the turns a minute are doubled',k:Q(4),a:Q(2),b:Q(1,4)},{s:'the turns a minute are tripled',k:Q(9),a:Q(3),b:Q(1,9)},{s:'the turns a minute are halved',k:Q(1,4),a:Q(1,2),b:Q(4)},{s:'the tube is moved from 10 cm to 15 cm out, at the same turns',k:Q(3,2),a:Q(9,4),b:Q(2,3)},{s:'the tube is moved from 15 cm to 10 cm out, at the same turns',k:Q(2,3),a:Q(4,9),b:Q(3,2)}]),
  say:(p,x,nm)=>'a spun tube feels a pull of '+nm+' times gravity, and '+p.s+'; give the new pull in times gravity',
  f:(x,p)=>qpos(x)?OK_r09bio4(qm(x,p.k)):null,
  w:(x,p)=>W3_r09bio4(qm(x,p.k),[[qe(p.k,Q(3,2))||qe(p.k,Q(2,3))?'the distance is squared like the turns':'the pull is taken to go as the turns, not their square',qm(x,p.a)],['the change is turned the wrong way round',qm(x,p.b)],['the pull is taken to stay the same',x]]),
  ln:(x,p,r)=>qs(x)+' × '+qs(p.k)+' = '+r});
/* fall: a stack of n cells has n times the volume, the cube root of n times the radius, and falls as radius squared */
nl('9·bio4.stack',{cite:'the fall technique',mk:()=>({}),
  say:(p,x,nm)=>'red cells stick in stacks of '+nm+' cubed cells, and a stack falls like a sphere of the same volume, at a speed that grows as its radius squared; give how many times as fast a stack falls as one cell',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=6?Q(c*c):null; },
  w:x=>{ const c=wh(x); return W3_r09bio4(Q(c*c),[['the speed is taken to grow as the volume',Q(c*c*c)],['the speed is taken to grow as the radius',Q(c)],['the volume is squared, not the radius',Q(c*c*c*c*c*c)],['the radius is doubled, not squared',Q(2*c)]]); },
  ln:(x,p,r)=>{ const c=wh(x); return 'volume × '+c+'³, so radius × ∛'+(c*c*c)+' = '+c+', speed × '+c+'² = '+r; }});
/* fall: the rough upper limit of the hour's fall, in millimetres, from age */
nl('9·bio4.limit',{cite:'the fall technique',mk:()=>pick([{s:'a man',m:1},{s:'a woman',m:0}]),
  say:(p,x,nm)=>'a healthy '+p.s.slice(2)+' is '+nm+' years old, and a rough upper limit of the red column’s fall in an hour is, for a man, his age over 2 and, for a woman, her age plus 10 over 2; give that limit for '+p.s+', in millimetres',
  f:(x,p)=>{ const n=wh(x); return n&&n>=18&&n<=95?Q(p.m?n:n+10,2):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09bio4(Q(p.m?n:n+10,2),[[p.m?'the woman’s rule is used':'the man’s rule is used',Q(p.m?n+10:n,2)],['the sum is not halved',Q(p.m?n:n+10)],['the 10 is added after halving',Q(n+20,2)]]); },
  ln:(x,p,r)=>(p.m?qs(x)+' ÷ 2':'('+qs(x)+' + 10) ÷ 2')+' = '+r});
/* thickness: each rise of 0.1 in packed share multiplies thickness by 1.5, steps that multiply */
nl('9·bio4.thick',{cite:'the thickness technique',mk:()=>({}),
  say:(p,x,nm)=>'the packed share of red cells rises by '+nm+' steps of 0.1, and each step multiplies the blood’s thickness by 1.5; give how many times as thick it becomes',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=3?qpow(Q(3,2),n):null; },
  w:x=>{ const n=wh(x); return W3_r09bio4(qpow(Q(3,2),n),[['the steps are added, a half for each',Q(2+n,2)],['the 1.5 is multiplied by the steps',Q(3*n,2)],['one step too many is taken',qpow(Q(3,2),n+1)],['the steps are counted as halves of the thickness',Q(n,2)]]); },
  ln:(x,p,r)=>'1.5^'+qs(x)+' = '+r});
/* charge: no charge at the mean of the two ends of the stretch where the charge is 0 */
nl('9·bio4.zero',{cite:'the charge technique',mk:()=>pick([{b:Q(37,10),s:'3.7'},{b:Q(21,2),s:'10.5'},{b:Q(48,5),s:'9.6'}]),
  say:(p,x,nm)=>'a molecule carries no charge on the stretch of acidity readings from '+nm+' up to '+p.s+', its two hand-off points; give the reading where it carries no charge',
  f:(x,p)=>qpos(x)&&qlt(x,p.b)?OK_r09bio4(qd(qa(x,p.b),Q(2))):null,
  w:(x,p)=>W3_r09bio4(qd(qa(x,p.b),Q(2)),[['the two points are added and not halved',qa(x,p.b)],['the width of the stretch is given',qsub(p.b,x)],['half the width is given, not the middle',qd(qsub(p.b,x),Q(2))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.b)+') ÷ 2 = '+r});
/* purification: units over milligrams of protein is the purity */
nl('9·bio4.purity',{cite:'the purification technique',mk:()=>({P:pick([4,5,20,40,200])}),
  say:(p,x,nm)=>'a step of a purification keeps '+nm+' units of enzyme in '+p.P+' mg of protein; give its purity in units per mg',
  f:(x,p)=>qpos(x)?OK_r09bio4(qd(x,Q(p.P))):null,
  w:(x,p)=>W3_r09bio4(qd(x,Q(p.P)),[['the crude extract’s 1000 mg is used',qd(x,Q(1000))],['the protein is put over the units',qd(Q(p.P),x)],['the protein is taken away, not divided',qsub(x,Q(p.P))],['the times purer is given, over a crude purity of 5',qd(x,Q(5*p.P))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.P+' = '+r});
/* letter-share: A = T and G = C, so G is half of what A and T leave */
nl('9·bio4.letters',{cite:'the letter-share technique',mk:()=>({}),
  say:(p,x,nm)=>'in a sample of double-stranded DNA, '+nm+' percent of the letters are A; give the share of G, in percent',
  f:x=>{ const n=wh(x); return n&&n<50?Q(50-n):null; },
  w:x=>{ const n=wh(x); return W3_r09bio4(Q(50-n),[['A is taken to leave the rest to G',Q(100-n)],['the GC share is given, not G alone',Q(100-2*n)],['G is taken to equal A',x]]); },
  ln:(x,p,r)=>'(100 − 2 × '+qs(x)+') ÷ 2 = '+r});
/* letter-share: melting heat of a short strand, 2 degrees each A or T, 4 each G or C */
nl('9·bio4.melt',{cite:'the letter-share technique',mk:()=>({k:pick([4,5,6,7,8,9,10])}),
  say:(p,x,nm)=>'a short strand has '+nm+' letters that are A or T and '+p.k+' that are G or C; by the counting rule give its melting heat in degrees',
  f:(x,p)=>{ const n=wh(x); return n&&n+p.k>=14&&n+p.k<=20?Q(2*n+4*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09bio4(Q(2*n+4*p.k),[['the 2 and the 4 are swapped',Q(4*n+2*p.k)],['every letter is counted at 2',Q(2*(n+p.k))],['every letter is counted at 4',Q(4*(n+p.k))]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' + 4 × '+p.k+' = '+r});
sd('9·bio4.counts','9·bio4','counts, ages and readings',()=>pick([pick([2,3,4,5]),pick([20,30,40,50,60,70]),pick([1,2,3]),pick([1,2,3]),pick([Q(19,10),Q(9),Q(12,5)]),pick([1000,2000,3000,4000]),pick([10,12,15,20,25,30]),pick([500,1000,2000])]));
//@st
const V3_r09bio4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* light: a meter reading at 260 to the amount, times the amount that reads 1, times the thinning */
T('9·bio4.light','9·bio4','absorbance units','milligrams a litre','the light technique',
  q=>{ if(qf(q.v)>2) return null; const c=pk([['double-stranded DNA',50,33],['single-stranded DNA',33,50],['RNA',40,50]]), d=pk([1,10,20]); return nice(qm(q.v,Q(c[1]*d)))?{s:c[0],k:c[1],o:c[2],d}:null; },
  p=>'that is how much ultraviolet light of 260 billionths of a metre a sample of '+p.s+' soaks up, read in a cell 1 cm wide'+(p.d===1?'':' after thinning 1 in '+p.d)+'; a reading of 1 means '+p.k+' micrograms a millilitre, which is '+p.k+' milligrams a litre: find the amount in the '+(p.d===1?'sample':'sample before thinning')+', in milligrams a litre',
  (p,x)=>qm(x,Q(p.k*p.d)),
  (p,x)=>V3_r09bio4(qm(x,Q(p.k*p.d)),p.d===1?[[qm(x,Q(p.o)),'the figure for '+(p.k===50?'single strands':'double strands')+' is used'],[qd(x,Q(p.k)),'the reading is divided by the figure'],[Q(p.k),'the figure for a reading of 1 is given as it stands']]
    :[[qm(x,Q(p.k)),'the thinning is not undone'],[qd(qm(x,Q(p.k)),Q(p.d)),'the thinning is divided, not multiplied'],[qm(x,Q(p.o*p.d)),'the figure for '+(p.k===50?'single strands':'double strands')+' is used']]));
//@src
S('9·bio4.s_meter','9·bio4','absorbance units','a reading at 260',()=>{ const c=pk([['0.5',Q(1,2)],['0.25',Q(1,4)],['0.75',Q(3,4)],['0.2',Q(1,5)],['1',Q(1)]]), w=pk(WHO); return {v:c[1],story:w+' reads a DNA sample at 260 billionths of a metre at '+AT()+': '+c[0]+'.'}; });
