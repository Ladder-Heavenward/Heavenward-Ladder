/* 23·nav3 Where Is the Planet on Its Ellipse Today? (navigation, rung 23). Techniques: back-substitution, stretch-series,
   squashed-ellipse, run, two-line. Numbers only from the page: each round of E = M + e sin E cuts the error by at least the factor e;
   the largest gap between sun angle and share of the turn about 2e radians (e = 0.0167 for the earth); a fall from rest at R takes half
   the period of the ellipse with a = R/2, T = a³ᐟ² in years and earth distances; for a parabola t = qχ + χ³/6, r = q + χ²/2 (q = 1);
   the period 1440 minutes over the turns a day; the check digit, the last figure of the sum of the digits (157 ends in 7).
   Stretches, errors and distances other than the page's are made-up cases.
   No link: the sun angle from cos ν = (cos E − e)/(1 − e cos E) and the satellite's height by the 2/3 power are not exact for the page's
   numbers; the run equation for an ellipse or hyperbola needs the power sums S and C, exact only at α = 0. */
//@nl
const W_r23nav3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r23nav3=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* back-substitution: each round cuts the error by at least the factor e */
nl('23·nav3.round',{cite:'the back-substitution technique',mk:()=>pick([{e:Q(1,2),k:1},{e:Q(1,2),k:2},{e:Q(1,3),k:1},{e:Q(1,4),k:1},{e:Q(1,5),k:1},{e:Q(1,10),k:1},{e:Q(1,3),k:2}]),
  say:(p,x,nm)=>'the circle angle of an orbit with stretch '+qs(p.e)+' is put back into M = E − e sin E, and the guess is off by '+nm+' thousandths of a radian; give the most it can be off after '+(p.k===1?'one more round':p.k+' more rounds')+', in thousandths',
  f:(x,p)=>{ if(!qpos(x)) return null; const v=p.k===1?qm(x,p.e):qm(x,qm(p.e,p.e)); return OK_r23nav3(v)?v:null; },
  w:(x,p)=>{ const r=p.k===1?qm(x,p.e):qm(x,qm(p.e,p.e)); return W_r23nav3(r,[['the error is divided by the stretch, not multiplied',p.k===1?qd(x,p.e):qd(x,qm(p.e,p.e))],['the figures are taken to double, as with tangent steps, so the error is squared in thousandths',null],['each round is taken to cut by e only once for all the rounds',p.k>1?qm(x,p.e):null],['the cut is taken as 1 − e, the share kept turned round',qm(x,p.k===1?qsub(Q(1),p.e):qm(qsub(Q(1),p.e),qsub(Q(1),p.e)))],['the stretch is taken off, not multiplied',qsub(x,p.e)]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(p.e)+(p.k>1?'²':'')+' = '+r});
/* stretch-series: the largest gap between the sun angle and the share of the turn is about 2e radians */
nl('23·nav3.gap',{cite:'the stretch-series technique',mk:()=>({}),
  say:(p,x,nm)=>'an orbit of small stretch has e = '+nm+' thousandths, and the sun angle runs ahead of the share of the turn as M + 2e sin M + ⋯; give the largest gap between them, in thousandths of a radian',
  f:x=>qpos(x)&&qlt(x,Q(400))?qm(x,Q(2)):null,
  w:x=>W_r23nav3(qm(x,Q(2)),[['the circle angle’s gap, e sin M, is used for the sun angle',x],['the 2 is squared with the e of the next term',qm(x,Q(4))],['the gap is taken as half the stretch',qm(x,Q(1,2))]]),
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* squashed-ellipse: let go at rest at R, half the period of the ellipse with a = R/2: ½(R/2)³ᐟ² years */
nl('23·nav3.fall',{cite:'the squashed-ellipse technique',mk:()=>({}),
  say:(p,x,nm)=>'a body is let go at rest at twice '+nm+' earth distances from a sun like ours and falls straight in, along an ellipse of zero width whose long axis is that whole distance; with T = a³ᐟ² in years and earth distances, give the time to reach the centre, in years',
  f:x=>{ const a=wh(x); if(!a) return null; const k=Math.round(Math.sqrt(a)); return k*k===a&&k<=12?Q(k*k*k,2):null; },
  w:x=>{ const k=Math.round(Math.sqrt(wh(x))); return W_r23nav3(Q(k*k*k,2),[['the whole period is taken, the body falling in and out again',k*k*k],['a quarter period is taken, as for a circle reaching the side',Q(k*k*k,4)],['the 3/2 power is left off, T taken as a',Q(k*k,2)],['the long axis is taken as twice the whole distance, a = 2R',Q(8*k*k*k,2)]]); },
  ln:(x,p,r)=>{ const k=Math.round(Math.sqrt(wh(x))); return 'a = '+qs(x)+', T = '+qs(x)+'³ᐟ² = '+k*k*k+', half = '+r; }});
/* run: for a parabola, α = 0 and S = 1/6, so t = qχ + χ³/6 */
nl('23·nav3.run',{cite:'the run technique',mk:()=>({q:pick([1,1,2,3])}),
  say:(p,x,nm)=>'a comet on a parabola has nearest distance '+p.q+', with GM = 1, so α = 0 and S(0) = 1/6; give the time from the nearest point when the run χ is '+nm+', t = qχ + χ³/6',
  f:(x,p)=>{ if(!qpos(x)||x.p>12||x.q>2) return null; const v=qa(qm(Q(p.q),x),qm(qm(x,qm(x,x)),Q(1,6))); return OK_r23nav3(v)?v:null; },
  w:(x,p)=>{ const c=qm(x,qm(x,x)); return W_r23nav3(qa(qm(Q(p.q),x),qm(c,Q(1,6))),[['the 2! of C is used for the 3! of S',qa(qm(Q(p.q),x),qm(c,Q(1,2)))],['the cube piece is left off',qm(Q(p.q),x)],['the distance r = q + χ²/2 is given instead',qa(Q(p.q),qm(qm(x,x),Q(1,2)))],['the nearest distance is left off the first piece',qa(x,qm(c,Q(1,6)))]]); },
  ln:(x,p,r)=>p.q+' · '+qs(x)+' + '+qs(x)+'³ ÷ 6 = '+r});
/* two-line: turns a day to the period in minutes, 1440 over the turns */
nl('23·nav3.period',{cite:'the two-line technique',mk:()=>({}),
  say:(p,x,nm)=>'a two-line set gives a satellite’s size as '+nm+' turns a day; a day is 1440 minutes: give the period of one turn in minutes',
  f:x=>{ if(!qpos(x)||x.q!==1||x.p>16) return null; const v=Q(1440,x.p); return OK_r23nav3(v)?v:null; },
  w:x=>W_r23nav3(Q(1440,x.p),[['the period is worked in hours and called minutes',Q(24,x.p)],['the period is worked in seconds',Q(86400,x.p)],['the day is taken as 12 hours, 720 minutes',Q(720,x.p)],['the turns are taken as a period in themselves, times 60',Q(60*x.p)]]),
  ln:(x,p,r)=>'1440 ÷ '+qs(x)+' = '+r});
/* two-line: the check digit is the last figure of the digits' total, each minus sign 1 */
nl('23·nav3.check',{cite:'the two-line technique',mk:()=>({m:pick([0,1,2])}),
  say:(p,x,nm)=>'the digits in the first 68 characters of a line of a two-line set add to '+nm+(p.m?', and the line holds '+p.m+' minus '+(p.m===1?'sign':'signs')+' besides, each counted as 1':', with no minus sign in it')+'; give the check digit the line must end in',
  f:(x,p)=>{ const n=wh(x); if(!n||n<10||n>999) return null; const d=(n+p.m)%10; return d?Q(d):null; },
  w:(x,p)=>{ const n=wh(x), d=(n+p.m)%10; return W_r23nav3(Q(d),[[p.m?'the minus signs are left out':'a minus sign is counted where there is none',p.m?n%10:(n+1)%10],['the first figure of the total is read',+String(n+p.m)[0]],['the total’s figures are added up again',String(n+p.m).split('').reduce((a,b)=>a+ +b,0)%10],['the last figure is taken one less',d-1]]); },
  ln:(x,p,r)=>(p.m?qs(x)+' + '+p.m+' = '+(wh(x)+p.m):qs(x))+', last figure '+r});
sd('23·nav3.counts','23·nav3','errors, distances and counts',()=>pick([pick([4,9,16,25,36,4]),pick([12,14,15,16,10,8]),pick([1,2,3,Q(1,2)]),pick([157,123,248,95,316]),pick([17,40,60,120,200])]));
//@st
const SI_r23nav3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r23nav3=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23nav3(v);
const V_r23nav3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r23nav3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* squashed-ellipse: the period of the squashed ellipse to the time of the fall, half of it */
T('23·nav3.drop','23·nav3','days','days','the squashed-ellipse technique',
  q=>{ const v=qd(q.v,Q(2)); return qf(q.v)<=4000&&OKS_r23nav3(v)?{}:null; },
  ()=>'that is the period of an ellipse of zero width whose far end is where a body is let go at rest, its long axis reaching to the centre of pull; the body falls straight in along it for half the period: find how long the fall takes, in days',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r23nav3(qd(x,Q(2)),[[x,'the whole period is taken, in and out again'],[qd(x,Q(4)),'a quarter period is taken, as for a circle'],[qm(x,Q(2)),'the period is doubled']]));
//@src
S('23·nav3.s_orbit','23·nav3','days','a squashed orbit worked out',()=>{ const n=pk([64,90,128,130,200,258,366]), w=pk(WHO); return {v:Q(n),story:w+' works out at '+AT()+' the period of the zero-width ellipse for a stone let go at rest far out from a small moon: '+n+' days.'}; });
