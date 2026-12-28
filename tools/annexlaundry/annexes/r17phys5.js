/* 17·phys5 How Bright Is a Star, Really? (astronomy, rung 17). Techniques: magnitude, distance, limit, hop, shell, count, pair, ladder,
   beacon. Numbers only from the page: five magnitudes are a factor of 100, a difference is −2.5 log₁₀ of the light ratio; m − M =
   5 log₁₀(d/10), d in parsecs; the limit gains 5 log₁₀(D/7) with a 7 mm pupil, naked-eye limits 4 to 7.6, 6.5 from a dark field;
   hops ≥ chart distance over field width (7.5 degrees, a 5 degree field); stars in a shell grow as r²; counts brighter than S go as
   S^(−3/2); N points make N(N − 1)/2 pairs, the pair excess is real over random less 1; ranges in magnitudes add (±0.05 + ±0.05);
   light as the fourth power of spin speed. Logs only where exact: ratios that are powers of ten, distances 100 or 1000 parsecs,
   telescopes 70 or 700 mm. Magnitudes and parsecs have no unit in the web, so all links are number links.
   No link: the shell technique's bright sky is an endless sum with no amount out (its r² step is linked); the yardstick's seen size
   is an angle, rung 21's. */
//@nl
const W3_r17phys5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys5=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
const L10_r17phys5=n=>{ if(!Number.isInteger(n)||n<10) return null; let k=0; while(n%10===0){ n/=10; k++; } return n===1?k:null; };
/* magnitude: a light ratio 10ᵏ is a difference of 2.5k magnitudes */
NL_r17phys5('17·phys5.mag',{cite:'the magnitude technique',mk:()=>({}),
  say:(p,x,nm)=>'one star sends '+nm+' times the light of another; give the difference of their magnitudes, the fainter’s less the brighter’s',
  f:x=>{ const k=x.q===1?L10_r17phys5(x.p):null; return k&&k<=8?Q(5*k,2):null; },
  w:x=>{ const k=L10_r17phys5(x.p); return W3_r17phys5(Q(5*k,2),[['the magnitudes are taken as the log itself',k],['five magnitudes are taken for each tenfold',5*k],['one magnitude is taken for each doubling',null],['ten times the log is taken, as for decibels',10*k],['the factor 2.5 is put below the log',Q(2*k,5)]]); },
  ln:(x,p,r)=>'2.5 × log₁₀ '+qs(x)+' = 2.5 × '+L10_r17phys5(x.p)+' = '+r});
/* distance: m − M = 5 log₁₀(d/10), d a power of ten parsecs */
NL_r17phys5('17·phys5.dist',{cite:'the distance technique',mk:()=>({}),
  say:(p,x,nm)=>'a star is '+nm+' parsecs away; give its seen magnitude less its true magnitude, the true one being as seen from 10 parsecs',
  f:x=>{ const k=x.q===1?L10_r17phys5(x.p):null; return k&&k>=2&&k<=6?Q(5*(k-1)):null; },
  w:x=>{ const k=L10_r17phys5(x.p); return W3_r17phys5(Q(5*(k-1)),[['the 10 parsecs is left out of the log',5*k],['2.5 is taken, as if the light fell as one over the distance',Q(5*(k-1),2)],['the light is taken to fall as the cube',Q(15*(k-1),2)],['the log is left out, magnitudes going as the distance over 10',x.p/10<=999?x.p/10:null]]); },
  ln:(x,p,r)=>'5 log₁₀ ('+qs(x)+' ÷ 10) = 5 × '+(L10_r17phys5(x.p)-1)+' = '+r});
/* limit: a telescope 10ᵏ pupils wide adds 5k magnitudes to the sky's naked-eye limit */
NL_r17phys5('17·phys5.limit',{cite:'the limit technique',mk:()=>pick([{D:70,k:1},{D:700,k:2}]),
  say:(p,x,nm)=>'a sky’s naked-eye limit is magnitude '+nm+' for a pupil 7 mm across; a telescope '+p.D+' mm across is used there; give the faintest magnitude it shows',
  f:(x,p)=>qpos(x)&&qlt(x,Q(9))&&!qlt(x,Q(3))?qa(x,Q(5*p.k)):null,
  w:(x,p)=>W3_r17phys5(qa(x,Q(5*p.k)),[['2.5 times the log is taken, the area forgotten',qa(x,Q(5*p.k,2))],['the gain is taken off, as if larger meant brighter',qa(x,Q(-5*p.k))],['the width ratio is added, not its log',p.k===1?qa(x,Q(10)):null],['ten times the log is taken',qa(x,Q(10*p.k))],['the sky’s limit is left out',Q(5*p.k)]]),
  ln:(x,p,r)=>qs(x)+' + 5 log₁₀ ('+p.D+' ÷ 7) = '+qs(x)+' + '+(5*p.k)+' = '+r});
/* hop: hops are at least the chart distance over the field width, rounded up */
NL_r17phys5('17·phys5.hops',{cite:'the hop technique',mk:()=>({w:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a target lies '+nm+' degrees on the chart from a bright star, and a finder shows a circle of sky '+p.w+' degrees wide; give the fewest hops that reach it, each inside one field',
  f:(x,p)=>{ const d=x.p/x.q; return d>p.w&&d<=60&&x.q<=2?Q(Math.ceil(d/p.w)):null; },
  w:(x,p)=>{ const d=x.p/x.q, r=Math.ceil(d/p.w); return W3_r17phys5(Q(r),[['the hops are rounded down',Math.floor(d/p.w)],['the field width is multiplied by the distance',x.q===1?x.p*p.w:null],['a hop is taken as half a field',Math.ceil(2*d/p.w)],['the stepping stars are counted, one more than the hops',r+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.w+', rounded up = '+r});
/* shell: stars in a thin shell grow as r² */
NL_r17phys5('17·phys5.shell',{cite:'the shell technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'in an even scatter, a thin shell round the Earth holds '+nm+' stars; give how many a shell of the same thickness '+p.k+' times as far out holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=100?Q(n*p.k*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys5(Q(n*p.k*p.k),[['the count is taken to grow as the distance',n*p.k],['the count is taken to grow as the volume, the cube',n*p.k*p.k*p.k],['the far shell is taken to hold fewer, as its stars are fainter',n%(p.k*p.k)===0?n/(p.k*p.k):null],['the shell is taken to hold the same',n]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.k+'² = '+r});
/* count: an even scatter's count brighter than S goes as S^(−3/2) */
NL_r17phys5('17·phys5.count',{cite:'the count technique',mk:()=>pick([{f:4,m:8},{f:9,m:27}]),
  say:(p,x,nm)=>'in an even scatter, '+nm+' stars in a patch send more than a certain light; give how many send more than one '+(p.f===4?'quarter':'ninth')+' of that light',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n*p.m<=999?Q(n*p.m):null; },
  w:(x,p)=>{ const n=wh(x), s=p.f===4?2:3; return W3_r17phys5(Q(n*p.m),[['the count is taken to grow as one over the light',n*p.f],['the count is taken to grow as the distance reached',n*s],['the power is taken as 3/2 of the light, not of one over it',n*p.m%(p.f*p.f)===0?null:null],['the cube of the light ratio is taken, the root forgotten',n*p.f*p.f*p.f<=999?n*p.f*p.f*p.f:null],['the square of the light ratio is taken',n*p.f*p.f]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.f+'^(3/2) = '+qs(x)+' × '+p.m+' = '+r});
/* pair: N points make N(N − 1)/2 pairs */
NL_r17phys5('17·phys5.pairs',{cite:'the pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a patch of sky holds '+nm+' galaxies; give how many pairs they make',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=45?Q(n*(n-1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r17phys5(Q(n*(n-1)/2),[['each pair is counted from both ends',n*(n-1)],['each galaxy is paired with itself too',n*(n+1)/2],['the count is squared',n*n],['the count is halved, one pair to every two',n%2===0?n/2:null]]); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* pair: the pair excess, real pairs over random pairs less 1 */
NL_r17phys5('17·phys5.excess',{cite:'the pair technique',mk:()=>({R:pick([10,20,50,100,200,250,400,500])}),
  say:(p,x,nm)=>'at one separation a catalogue holds '+nm+' pairs, and random points of the same number and patch make '+p.R+'; give the pair excess',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.R&&n<=20*p.R?qsub(qd(Q(n),Q(p.R)),Q(1)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys5(qsub(qd(Q(n),Q(p.R)),Q(1)),[['the 1 is not taken off',qd(Q(n),Q(p.R))],['the random pairs are taken off the real',n-p.R],['the ratio is turned over',qsub(Q(1),qd(Q(p.R),Q(n)))],['1 is added, not taken off',qa(qd(Q(n),Q(p.R)),Q(1))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.R+' − 1 = '+r});
/* ladder: ranges in magnitudes add up the ladder */
NL_r17phys5('17·phys5.ladder',{cite:'the ladder technique',mk:()=>({e:pick([3,5,8,10])}),
  say:(p,x,nm)=>'a beacon’s distance carries a range of ± '+nm+' hundredths of a magnitude; the next beacon, calibrated on it, adds its own ± '+p.e+' hundredths; give the range it carries, in hundredths',
  f:(x,p)=>{ const n=wh(x); return n&&n<=60?Q(n+p.e):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r17phys5(Q(n+p.e),[['only the larger range is kept',Math.max(n,p.e)],['the ranges are multiplied',n*p.e],['the new range is taken off',n>p.e?n-p.e:null],['only the new beacon’s range is counted',p.e],['the lower rung’s range is doubled',2*n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.e+' = '+r});
/* beacon: light as the fourth power of spin speed */
NL_r17phys5('17·phys5.spin',{cite:'the beacon technique',mk:()=>({}),
  say:(p,x,nm)=>'one spiral galaxy’s outer parts move '+nm+' times as fast as another’s; give how many times as much light it gives out',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n*n):null; },
  w:x=>{ const n=wh(x); return W3_r17phys5(Q(n*n*n*n),[['the light is taken as the square of the speed',n*n],['the light is taken as the cube',n*n*n],['four times the speed ratio is taken',4*n],['the light is taken as the speed ratio',n]]); },
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
sd('17·phys5.ratios','17·phys5','light ratios, distances and pair counts',()=>pick([10,100,1000,10000,100000,150,250,300,500,800]));
sd('17·phys5.amounts','17·phys5','light ratios, distances and counts',()=>pick([pick([10,100,1000,10000]),pick([100,1000]),pick([5,6,8,10,12,20]),pick([15,20,25,30,40]),pick([2,3])]));
