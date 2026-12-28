/* 14·phys3 Which Nuclei Hold Together? (physics, rung 14). Techniques: grid, band, share, pairing, closing-count, mass-balance,
   charge-wall, road, helium-share, straightening. Numbers only from the page: alpha two down two left (4 particles, 2 protons), beta
   one up one left; 238 − 206 = 32, 8 alphas, 6 betas; technetium-99m about 6 hours, iodine-131 about 8 days, potassium-40 about
   1.25 billion years, its breaks 0.893 to calcium and 0.107 to argon; groups hold (n + 1)(n + 2) places, the biggest level 2n + 2
   moved down from group 3 on (28, 50, 82, 126); 931.5 MeV an atomic mass unit; the charge wall 1.44 Z₁Z₂ ÷ r MeV, r in fm, a core's
   radius 1.2 fm times the cube root of its particle count; one neutron to seven protons gives a helium share of 2 ÷ 8; straightened
   counts on a line, 14 at 4 keV falling to zero at 18 keV. Other chains, slopes, masses and distances are made-up cases.
   No link: mass-balance (931.5 MeV an atomic mass unit and the tables' surpluses to three places give answers past a number link's
   limits, and a station in electronvolts had no way on from amounts of hundreds of MeV), band (a judgement of which side of the band a core sits, not an amount), pairing (reads the counts of lasting kinds, with
   no rule to compute), road (a route on the grid, a judgement). */
//@nl
const W_r14phys3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const CB_r14phys3=n=>{ const k=Math.round(Math.cbrt(n)); return k*k*k===n?k:null; };
/* grid: the fall in particle count over a chain fixes its alpha moves, 4 particles each */
nl('14·phys3.alphas',{cite:'the grid technique',mk:()=>({}),
  say:(p,x,nm)=>'a chain of breaks takes a core’s particle count down by '+nm+' in all; only alpha moves change it, each taking away 2 protons and 2 neutrons: give the number of alpha moves',
  f:x=>{ const n=wh(x); return n&&n>=4&&n<=200&&n%4===0?Q(n/4):null; },
  w:x=>{ const n=wh(x); return W_r14phys3(Q(n/4),[['each alpha is taken to remove only its 2 protons',n/2],['each particle lost is counted as a move',n],['the betas are taken to change the particle count too, so the alphas are halved',n/8]]); },
  ln:(x,p,r)=>'alpha moves = '+qs(x)+' ÷ 4 = '+r});
/* grid: with a alpha moves known, the betas are what brings the proton count back up to the end of the chain */
nl('14·phys3.betas',{cite:'the grid technique',mk:()=>({b:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a chain of breaks has '+nm+' alpha moves, each taking 2 off the proton count, and its betas each add 1; in all the proton count falls by '+(2*(wh(x)||0)-p.b)+': give the number of beta moves',
  f:(x,p)=>{ const a=wh(x); return a&&a>=4&&a<=60&&2*a-p.b>0?Q(p.b):null; },
  w:(x,p)=>{ const a=wh(x), d=2*a-p.b; return W_r14phys3(Q(p.b),[['the fall in proton count is taken as the betas',d],['the beta moves are taken to lower the proton count, so the fall is added',2*a+d],['each alpha is taken to lower the proton count by 1',a>d?a-d:d-a],['each alpha is taken to lower the proton count by 4',4*a-d]]); },
  ln:(x,p,r)=>'betas = 2 × '+qs(x)+' − '+(2*wh(x)-p.b)+' = '+r});
/* charge-wall: a core's radius, 1.2 fm times the cube root of its particle count */
nl('14·phys3.radius',{cite:'the charge-wall technique',mk:()=>({}),
  say:(p,x,nm)=>'a core has '+nm+' particles, and its radius is about 1.2 fm times the cube root of its particle count: give the radius in fm',
  f:x=>{ const n=wh(x), k=n&&n>0&&n<=999?CB_r14phys3(n):null; return k?qm(Q(6,5),Q(k)):null; },
  w:x=>{ const n=wh(x), k=CB_r14phys3(n); return W_r14phys3(qm(Q(6,5),Q(k)),[['the cube root is taken as a third',qm(Q(2,5),x)],['the 1.2 fm is left out',k],['the square root is taken',Number.isInteger(Math.sqrt(n))?qm(Q(6,5),Q(Math.sqrt(n))):null],['the radius is taken as 1.2 fm whatever the count',Q(6,5)]]); },
  ln:(x,p,r)=>'r = 1.2 × ∛'+qs(x)+' = 1.2 × '+CB_r14phys3(wh(x))+' = '+r});
/* charge-wall: 1.44 Z1 Z2 over the touching distance, in MeV */
nl('14·phys3.wall',{cite:'the charge-wall technique',mk:()=>pick([{a:1,b:1},{a:1,b:2},{a:2,b:2},{a:1,b:6},{a:2,b:6},{a:6,b:6},{a:1,b:3},{a:2,b:3}]),
  say:(p,x,nm)=>'two cores of proton counts '+p.a+' and '+p.b+' touch when their centres are '+nm+' fm apart; the wall they must climb is 1.44 times the product of their proton counts over that distance: give it in MeV',
  f:(x,p)=>qpos(x)&&qlt(Q(1),x)&&qlt(x,Q(40))?qd(qm(Q(36,25),Q(p.a*p.b)),x):null,
  w:(x,p)=>W_r14phys3(qd(qm(Q(36,25),Q(p.a*p.b)),x),[['the proton counts are added, not multiplied',qd(qm(Q(36,25),Q(p.a+p.b)),x)],['the distance multiplies instead of divides',qm(qm(Q(36,25),Q(p.a*p.b)),x)],['one core’s radius, half the distance, is used',qd(qm(Q(72,25),Q(p.a*p.b)),x)],['the 1.44 is left out',qd(Q(p.a*p.b),x)]]),
  ln:(x,p,r)=>'1.44 × '+p.a+' × '+p.b+' ÷ '+qs(x)+' = '+r});
/* closing-count: past group n's biggest level, add the rest of group n and the biggest level of group n + 1 */
nl('14·phys3.close',{cite:'the closing-count technique',mk:()=>({n:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a running total of places stands at '+nm+' just after group '+p.n+'’s biggest level, which holds '+(2*p.n+2)+' of the group’s '+((p.n+1)*(p.n+2))+'; the next total adds the rest of group '+p.n+' and the biggest level of group '+(p.n+1)+', '+(2*p.n+4)+' places: give it',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=800?Q(n+p.n*(p.n+1)+2*p.n+4):null; },
  w:(x,p)=>{ const n=wh(x), g=(p.n+1)*(p.n+2); return W_r14phys3(Q(n+g-2*p.n-2+2*p.n+4),[['the whole group is added again, its biggest level counted twice',n+g+2*p.n+4],['the biggest level of the next group is left where it was',n+g-2*p.n-2],['no level is moved: the whole of group '+p.n+' is added alone',n+g]]); },
  ln:(x,p,r)=>qs(x)+' + ('+((p.n+1)*(p.n+2))+' − '+(2*p.n+2)+') + '+(2*p.n+4)+' = '+r});
/* closing-count: group n, counting from 0, holds (n + 1)(n + 2) places */
nl('14·phys3.places',{cite:'the closing-count technique',mk:()=>({}),
  say:(p,x,nm)=>'the levels of a core come in groups, counted from 0, and group n holds (n + 1)(n + 2) places: give the places in group '+nm,
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=20?Q((n+1)*(n+2)):null; },
  w:x=>{ const n=wh(x); return W_r14phys3(Q((n+1)*(n+2)),[['the groups are counted from 1, so n(n + 1) is taken',n*(n+1)],['only the biggest level, 2n + 2, is counted',2*n+2],['the next group is counted',(n+2)*(n+3)],['(n + 1) is squared',(n+1)*(n+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1)('+qs(x)+' + 2) = '+r});
/* helium-share: one neutron to every k protons, all neutrons in helium-4: 2 ÷ (k + 1) of the mass */
nl('14·phys3.helium',{cite:'the helium-share technique',mk:()=>({}),
  say:(p,x,nm)=>'when cores first held there was one neutron for every '+nm+' protons, and every neutron ended in helium-4 with a proton for each: give the helium share of the mass',
  f:x=>qpos(x)&&!qlt(x,Q(1))&&qlt(x,Q(60))?qd(Q(2),qa(x,Q(1))):null,
  w:x=>W_r14phys3(qd(Q(2),qa(x,Q(1))),[['only the neutrons are counted in the helium',qd(Q(1),qa(x,Q(1)))],['the share is taken over the protons only',qd(Q(2),x)],['four particles are counted for every neutron',qd(Q(4),qa(x,Q(1)))],['the neutrons over the protons is given',qd(Q(1),x)]]),
  ln:(x,p,r)=>'2 × 1 ÷ (1 + '+qs(x)+') = '+r});
/* straightening: the line reaches zero at the start energy plus the count over the fall a keV */
nl('14·phys3.top',{cite:'the straightening technique',mk:()=>({e:pick([4,5,6,8]),s:pick([Q(2),Q(1,2),Q(3,2),Q(2,3)])}),
  say:(p,x,nm)=>'a straightened count of electrons is '+nm+' at '+p.e+' keV and falls on its line by '+qs(p.s)+' a keV: give the top energy in keV, where the line reaches zero',
  f:(x,p)=>qpos(x)&&qlt(x,Q(300))?qa(Q(p.e),qd(x,p.s)):null,
  w:(x,p)=>W_r14phys3(qa(Q(p.e),qd(x,p.s)),[['the starting energy is left out',qd(x,p.s)],['the count is multiplied by the fall',qa(Q(p.e),qm(x,p.s))],['the fall is taken as 1 a keV',qa(Q(p.e),x)],['the line is followed back below the start',qlt(qd(x,p.s),Q(p.e))?qa(Q(p.e),qn(qd(x,p.s))):null]]),
  ln:(x,p,r)=>'T = '+p.e+' + '+qs(x)+' ÷ '+qs(p.s)+' = '+r});
sd('14·phys3.counts','14·phys3','particle counts, alpha moves and distances',()=>pick([pick([32,28,24,12,16,20]),pick([8,27,64,125,216]),pick([7,3,5,1]),pick([Q(12,5),Q(18,5),Q(24,5),Q(6,5),Q(12,5),14,10]),pick([8,6,7,5]),pick([28,50,82])]));
//@st
const F_r14phys3=a=>a.p/a.q;
const SI_r14phys3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const V_r14phys3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!SI_r14phys3(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* grid: grams of a sample to grams left after k half-lives */
const HL_r14phys3=[['technetium-99m','about 6 hours',[[12,'12 hours',2],[18,'18 hours',3],[24,'a day',4]]],['iodine-131','about 8 days',[[16,'16 days',2],[24,'24 days',3],[32,'32 days',4]]],['potassium-40','about 1.25 billion years',[[0,'2.5 billion years',2],[0,'3.75 billion years',3]]]];
T('14·phys3.left','14·phys3','grams','grams','the grid technique',
  q=>{ const m=q.sub?HL_r14phys3.find(a=>a[0]===q.sub):pk(HL_r14phys3); if(!m||F_r14phys3(q.v)>100000) return null; const c=pk(m[2].filter(c=>SI_r14phys3(qd(q.v,Q(Math.pow(2,c[2])))))); return c?{sub:m[0],h:m[1],t:c[1],k:c[2]}:null; },
  p=>'that is the mass of a sample of '+p.sub+', whose half-life is '+p.h+'; in each half-life half of what is there breaks: find the mass of '+p.sub+' left after '+p.t+', in grams',
  (p,x)=>qd(x,Q(Math.pow(2,p.k))),
  (p,x)=>V_r14phys3(qd(x,Q(Math.pow(2,p.k))),[[qd(x,Q(2*p.k)),'the halvings are added up, not multiplied'],[qm(x,Q(Math.pow(2,p.k)-1,Math.pow(2,p.k))),'the mass that broke is given, not the mass left'],[qd(x,Q(2)),'only one half-life is taken'],[qd(x,Q(Math.pow(2,p.k+1))),'one half-life too many is counted']]));
/* share: grams of potassium-40 that broke to grams of argon-40 made, 0.107 of the breaks */
T('14·phys3.argon','14·phys3','grams','grams','the share technique',
  q=>{ if(q.sub&&q.sub!=='potassium-40') return null; const v=qm(q.v,Q(107,1000)); return F_r14phys3(q.v)<=100000&&SI_r14phys3(v)?{}:null; },
  ()=>'that is the mass of potassium-40 that has broken in a rock; 0.107 of its breaks go by capture to argon-40, which has the same particle count, and the rest by beta to calcium-40: find the mass of argon made, in grams',
  (p,x)=>qm(x,Q(107,1000)),
  (p,x)=>V_r14phys3(qm(x,Q(107,1000)),[[qm(x,Q(893,1000)),'the beta share, which makes calcium, is used'],[x,'every break is taken to make argon'],[qd(x,Q(2)),'the two ways are taken to share the breaks equally']]));
//@src
S('14·phys3.s_rock','14·phys3','grams','potassium-40 that has broken in a rock',()=>{ const n=pk([10,20,40,50,100,200]), w=pk(WHO); return {v:Q(n),sub:'potassium-40',story:w+' works out at '+AT()+' how much potassium-40 has broken in a rock sample since it set: '+n+' grams.'}; });
