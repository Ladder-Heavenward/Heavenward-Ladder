/* 30·chem2 How Sure Can a Count of Decays Make a Date? (chemistry, rung 30). Techniques: liquid-count, atom-count,
   calibrated-range, wiggle-match, sea-offset, grow-back, track-count, made-to-show.
   Numbers from the page: 9.0 − 1.5 = 7.5 net counts a minute, over a catch share 0.75 gives 10.0 decays a minute; a count of N is out
   by a share 1/√N (40,000 counts for half a percent); spreads add in squares (√(20² + 15²) = 25, so a curve spread of 3/4, 4/3 or 5/12 of the age's keeps the root exact); the range is about four combined
   widths over the curve's slope (1, or 1 in 8: 100 and 800 years); the sea offset 520 − 90 = 430 is taken off a shell's age; the
   thorium ratio grows as 1 − e^(−λt), so a ratio of 1 − 1/2^k is k half-lives of 75,600 years; a track age is the standard's age
   times the ratio of ratios (0.25 at 30 million years; 0.50 gives 60); a standard of 1.00 µg gives 4,000 counts, a sample counted
   a half-life later 1,000, doubled to 2,000, so 0.50 µg. Other counts, shares, offsets and spreads are cases.
   No link: the wiggle-match technique reads its best placing and range off a table of misfits slid along a curve. */
//@nl
const W_r30chem2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r30chem2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const SQ_r30chem2=n=>{ const s=Math.round(Math.sqrt(n)); return s*s===n?s:null; };
/* atom-count: a count of N is out by a share 1/√N, as a percent */
nl('30·chem2.share',{cite:'the atom-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a counter catches '+nm+' decays or atoms in all; a count is out by about the root of itself, a share of one over the root of the count: give that share as a percent',
  f:x=>{ const n=wh(x), s=n&&n>0?SQ_r30chem2(n):null; return s&&s>1?G_r30chem2(Q(100,s)):null; },
  w:x=>{ const n=wh(x), s=SQ_r30chem2(n); return W_r30chem2(Q(100,s),[['the spread itself, the root, is given, not its share',Q(s)],['the root is left off',Q(100,n)],['the share is not made a percent',Q(1,s)],['the share is doubled for the two light cells',Q(200,s)]]); },
  ln:(x,p,r)=>'100/√'+qs(x)+' = 100/'+SQ_r30chem2(wh(x))+' = '+r});
/* calibrated-range: the measured age's spread and the curve's spread added in squares */
nl('30·chem2.comb',{cite:'the calibrated-range technique',mk:()=>pick([{b:Q(3,4),t:'three quarters of that',c:Q(5,4)},{b:Q(4,3),t:'four thirds of that',c:Q(5,3)},{b:Q(5,12),t:'five twelfths of that',c:Q(13,12)}]),
  say:(p,x,nm)=>'a radiocarbon age is measured to ± '+nm+' years, and the curve where it falls has its own spread, '+p.t+'; the two errors are independent: give the combined width, in radiocarbon years',
  f:(x,p)=>{ const a=wh(x); return a&&a>0?G_r30chem2(qm(x,p.c)):null; },
  w:(x,p)=>W_r30chem2(qm(x,p.c),[['the spreads are added, not in squares',qm(x,qa(Q(1),p.b))],['the larger spread alone is kept',qlt(p.b,Q(1))?x:qm(x,p.b)],['the curve’s spread is taken off',qm(x,qlt(p.b,Q(1))?qsub(Q(1),p.b):qsub(p.b,Q(1)))],['the measured spread alone is kept',x]]),
  ln:(x,p,r)=>'√('+qs(x)+'² + '+qs(qm(x,p.b))+'²) = '+r});
/* calibrated-range: about four combined widths over the curve's slope */
nl('30·chem2.range',{cite:'the calibrated-range technique',mk:()=>pick([{s:Q(1),t:'one radiocarbon year for each calendar year'},{s:Q(1,8),t:'one radiocarbon year for every eight calendar years'},{s:Q(1,2),t:'one radiocarbon year for every two calendar years'},{s:Q(1,4),t:'one radiocarbon year for every four calendar years'}]),
  say:(p,x,nm)=>'a measured age and the curve have a combined width of '+nm+' radiocarbon years, and the curve there climbs '+p.t+'; give the range of calendar years, about four combined widths over the slope',
  f:(x,p)=>{ const a=wh(x); return a&&a>0?G_r30chem2(qd(qm(Q(4),x),p.s)):null; },
  w:(x,p)=>W_r30chem2(qd(qm(Q(4),x),p.s),[['the slope is left out',qm(Q(4),x)],['the widths are multiplied by the slope',qm(qm(Q(4),x),p.s)],['two widths are taken, one each side',qd(qm(Q(2),x),p.s)],['one width is taken',qd(x,p.s)]]),
  ln:(x,p,r)=>'4 · '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
/* grow-back: a ratio of 1 − 1/2^k is k half-lives, t = −(1/λ) ln(1 − ratio) */
nl('30·chem2.grow',{cite:'the grow-back technique',mk:()=>({}),
  say:(p,x,nm)=>'a coral grew with uranium and no thorium, and its thorium’s decays a minute are now '+nm+' of the uranium’s; give its age in half-lives of the thorium, t = −(1/λ) ln(1 − ratio)',
  f:x=>{ if(!(x&&x.p>0&&x.p<x.q)) return null; const d=x.q-x.p; if(d!==1) return null; const k=Math.round(Math.log2(x.q)); return Math.pow(2,k)===x.q?Q(k):null; },
  w:x=>{ const k=Math.round(Math.log2(x.q)); return W_r30chem2(Q(k),[['the log is left off, so one over 1 − ratio is given',Q(x.q)],['the ratio is taken as the share of a half-life',x],['one half-life too many is counted',Q(k+1)],['the half-lives are doubled',Q(2*k)]]); },
  ln:(x,p,r)=>'1 − '+qs(x)+' = 1/'+x.q+' = (1/2)^'+r+': '+r+' half-lives'});
/* track-count: the age is the standard's age times the ratio of track ratios */
nl('30·chem2.track',{cite:'the track-count technique',mk:()=>pick([{r:Q(1,4),a:30},{r:Q(1,2),a:20},{r:Q(1,5),a:10},{r:Q(1,10),a:6}]),
  say:(p,x,nm)=>'a standard grain '+p.a+' million years old gives a ratio of '+qs(p.r)+' of its own tracks to the tracks made with neutrons; a grain beside it gives a ratio of '+nm+': give its age in millions of years',
  f:(x,p)=>x&&x.p>0?G_r30chem2(qd(qm(x,Q(p.a)),p.r)):null,
  w:(x,p)=>W_r30chem2(qd(qm(x,Q(p.a)),p.r),[['the standard’s ratio is left out',qm(x,Q(p.a))],['the ratio of ratios is turned over',qd(qm(p.r,Q(p.a)),x)],['the standard’s age is left out',qd(x,p.r)],['the standard’s ratio multiplies instead of divides',qm(qm(x,Q(p.a)),p.r)]]),
  ln:(x,p,r)=>p.a+' × '+qs(x)+' ÷ '+qs(p.r)+' = '+r});
/* made-to-show: the trace from its counts against a standard's, the decay undone */
nl('30·chem2.trace',{cite:'the made-to-show technique',mk:()=>pick([{n:4000,m:1,k:1},{n:2000,m:1,k:1},{n:4000,m:2,k:2},{n:6000,m:3,k:1},{n:3000,m:1,k:2}]),
  say:(p,x,nm)=>'a standard holding '+p.m+' µg of an element gives '+p.n.toLocaleString('en-US')+' counts in its peak, counted first; a sample made radioactive beside it gives '+nm+' counts in the same peak, counted '+(p.k===1?'one half-life':'two half-lives')+' later: give the element in the sample, in µg',
  f:(x,p)=>{ const c=wh(x); return c&&c>0?G_r30chem2(Q(c*Math.pow(2,p.k)*p.m,p.n)):null; },
  w:(x,p)=>{ const c=wh(x), u=Math.pow(2,p.k); return W_r30chem2(Q(c*u*p.m,p.n),[['the decay is not undone',Q(c*p.m,p.n)],['the decay is applied again, not undone',Q(c*p.m,p.n*u)],['the ratio of counts is turned over',Q(p.n*p.m,c*u)],['the decay is undone once only',Q(c*2*p.m,p.n)]]); },
  ln:(x,p,r)=>qs(x)+' × '+Math.pow(2,p.k)+' ÷ '+p.n+' × '+p.m+' = '+r});
sd('30·chem2.counts','30·chem2','counts, spreads and ratios',()=>pick([pick([100,400,625,2500,10000,40000]),pick([8,12,15,20,24,40]),pick([Q(1,2),Q(3,4),Q(7,8),Q(15,16),Q(1,4),Q(1,5)]),pick([500,1000,1500,2000,3000])]));
//@st
const F_r30chem2=v=>v.p/v.q;
const SI_r30chem2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||F_r30chem2(v)>99999) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r30chem2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!SI_r30chem2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r30chem2=(a,b)=>qa(a,qn(b));
const DC_r30chem2=v=>{ for(let k=0;k<=4;k++){ const m=Math.pow(10,k); if((v.p*m)%v.q===0){ const n=v.p*m/v.q, s=String(n); return k?(s.length>k?s.slice(0,s.length-k):'0')+'.'+s.slice(-k).padStart(k,'0'):s; } } return null; };
/* liquid-count: a gross count rate less the blank's, counted the same way */
const WN_r30chem2=(x,b)=>V_r30chem2(SB_r30chem2(x,b),[[qa(x,b),'the blank is added, not taken off'],[x,'the blank is forgotten'],[SB_r30chem2(x,qm(Q(2),b)),'the blank is taken off twice']]);
T('30·chem2.net','30·chem2','counts a minute','counts a minute','the liquid-count technique',
  (q,c)=>{ const v=F_r30chem2(q.v); if(v<=2||v>5000) return null; const b=pk([Q(1,2),Q(1),Q(3,2),Q(2)].filter(b=>F_r30chem2(q.v)>3*F_r30chem2(b)&&SI_r30chem2(SB_r30chem2(q.v,b))&&WN_r30chem2(q.v,b).length===3)); return b?{b,s:DC_r30chem2(b)}:null; },
  p=>'that is the rate at which a vial of dated carbon flashes, counted by two light cells at once; a blank of old carbon with no carbon-14, counted the same way, gives '+p.s+' counts a minute: find the net counts a minute',
  (p,x)=>SB_r30chem2(x,p.b),
  (p,x)=>WN_r30chem2(x,p.b),{par:1});
/* liquid-count: net counts a minute to decays a minute, over the catch share */
SING['decays a minute']='decay a minute';
const WK_r30chem2=(x,c)=>V_r30chem2(qd(x,c),[[qm(x,c),'the counts are multiplied by the catch share'],[x,'every decay is taken to make a flash that is counted'],[qd(x,qa(Q(1),qn(c))),'the share lost to dimming is used'],[qd(x,qm(c,c)),'the catch share is divided out twice'],[qa(x,qn(qm(x,c))),'the counts are taken as the decays lost to dimming']]);
T('30·chem2.catch','30·chem2','counts a minute','decays a minute','the liquid-count technique',
  q=>{ const v=F_r30chem2(q.v); if(v<=0||v>50000) return null; const c=pk([Q(3,4),Q(4,5),Q(3,5),Q(1,2),Q(9,10),Q(2,5)].filter(c=>SI_r30chem2(qd(q.v,c))&&WK_r30chem2(q.v,c).length===3)); return c?{c,s:DC_r30chem2(c)}:null; },
  p=>'that is the net rate a vial flashes, and its dimming reading, against a curve of standards, gives a catch share of '+p.s+', the share of decays that are counted: find the decays a minute',
  (p,x)=>qd(x,p.c),
  (p,x)=>WK_r30chem2(x,p.c));
/* liquid-count: decays a minute to decays a second, the becquerels a standard is rated in */
const WB_r30chem2=x=>V_r30chem2(qd(x,Q(60)),[[qm(x,Q(60)),'the minutes are multiplied in, not divided out'],[qd(x,Q(100)),'a minute is taken as a hundred seconds'],[qd(x,Q(3600)),'the minute is taken as an hour'],[x,'a decay a minute is taken as a decay a second']]);
T('30·chem2.persec','30·chem2','decays a minute','becquerels','the liquid-count technique',
  q=>{ const v=F_r30chem2(q.v); return v>0&&v<=60000&&SI_r30chem2(qd(q.v,Q(60)))&&nice(qd(q.v,Q(60)))&&WB_r30chem2(q.v).length===3?{}:null; },
  ()=>'those are the decays in a sample, and a becquerel is one decay a second; a minute is 60 seconds: find the sample’s decays in becquerels',
  (p,x)=>qd(x,Q(60)),
  (p,x)=>WB_r30chem2(x));
/* sea-offset: a shell's radiocarbon age less the local offset of the sea */
const WS_r30chem2=(x,o)=>V_r30chem2(SB_r30chem2(x,Q(o)),[[qa(x,Q(o)),'the offset is added, as if the sea were younger than the air'],[x,'the shell’s age is read straight on the air curve'],[SB_r30chem2(x,Q(2*o)),'the offset is taken off twice']]);
T('30·chem2.sea','30·chem2','years','years','the sea-offset technique',
  (q,c)=>{ const v=F_r30chem2(q.v); if(v<500||v>9000) return null; const o=pk([200,300,400,500].filter(o=>SI_r30chem2(SB_r30chem2(q.v,Q(o)))&&WS_r30chem2(q.v,o).length===3)); return o?{o}:null; },
  p=>'that is the radiocarbon age of a sea shell from an old midden; shells of that shore collected alive in known years show a local offset of '+p.o+' years over the air curve: find the age to read on the air curve, in radiocarbon years',
  (p,x)=>SB_r30chem2(x,Q(p.o)),
  (p,x)=>WS_r30chem2(x,p.o),{par:1});
//@src
S('30·chem2.s_vial','30·chem2','counts a minute','a vial of dated carbon',()=>{ const n=pk([6,8,9,10,12,15,20]), w=pk(WHO); return {v:Q(n),story:w+' counts a vial of dissolved charcoal at '+AT()+': it flashes '+n+' times a minute, counted by two light cells at once.'}; });
S('30·chem2.s_shell','30·chem2','years','a shell from a midden',()=>{ const n=pk([600,700,800,900,1000,1200,1500]), w=pk(WHO); return {v:Q(n),story:w+' has a shell from an old midden dated at '+AT()+': it shows a radiocarbon age of '+n.toLocaleString('en-US')+' years.'}; });
