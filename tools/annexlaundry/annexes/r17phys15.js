/* 17·phys15 How Do Cosmic Rays Get So Fast, and What Do They Do Here? (astronomy and space, rung 17). Techniques: closing-walls,
   gain-and-escape, threshold, doubling-shower, rise-and-fall, moving-count, healing-dip, spin-down. Numbers only from the page: a ball
   speeding up by twice the board's speed each bounce off it, 5 to 6 to 7 to 8 m/s; a splitting depth of 25 grams a square centimetre;
   a falling length λ of 70 grams a square centimetre; γ about 2.7 and the share (2 + γ)v/c; a dip of 6% healing to 3% in 3 days;
   an age of P/(2Ṗ). Board speeds, gains a round, threshold amounts in made-up units, halving times and exponents a are made-up cases.
   No new unit: the closing-walls and healing-dip stations stay in metres a second and percent; the rest are number links, since the
   energies run to 10¹⁹ electronvolts and the depths are grams a square centimetre, which no station of the web carries.
   Every technique linked; the gain-and-escape slope ln(1 − P)/ln g, the healing rate ln 2/3 and the heavy-nucleus shift by ln 56 are
   never exact, so the gain-and-escape link reads only the gain over a count of rounds, E = E₀gⁿ. */
//@nl
/* gain-and-escape: n rounds of a fixed gain g multiply a particle's energy by gⁿ, E = E₀gⁿ */
nl('17·phys15.gain',{cite:'the gain-and-escape technique',mk:()=>({g:pick([2,3])}),
  say:(p,x,nm)=>'each round multiplies a particle’s energy by '+p.g+', and a particle runs '+nm+' rounds before it escapes; give how many times its starting energy it leaves with',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&Math.pow(p.g,n)<=999?Q(Math.pow(p.g,n)):null; },
  w:(x,p)=>{ const n=wh(x); return [['the gain is multiplied by the rounds, not raised to their power',Q(p.g*n)],['the rounds are raised to the power of the gain',Math.pow(n,p.g)<=999?Q(Math.pow(n,p.g)):null],['the starting energy is counted as a round too',Math.pow(p.g,n+1)<=999?Q(Math.pow(p.g,n+1)):null],['the gain is added each round, not multiplied',Q(1+p.g*n)]]; },
  ln:(x,p,r)=>'E/E₀ = '+p.g+'^'+qs(x)+' = '+r});
/* threshold: a fixed amount C for four times the product of two energies; the least energy of the other partner is C/(4E) */
nl('17·phys15.least',{cite:'the threshold technique',mk:()=>({C:pick([120,240,360,480,600,960])}),
  say:(p,x,nm)=>'making a new particle in a head-on meeting needs four times the product of the two energies to reach '+p.C+' square units; one partner carries '+nm+' units; give the least energy of the other, in units',
  f:(x,p)=>qpos(x)?qd(Q(p.C),qm(Q(4),x)):null,
  w:(x,p)=>[['the four is left out',qd(Q(p.C),x)],['the four is put on top',qd(Q(4*p.C),x)],['the fixed amount is shared by two, not four',qd(Q(p.C),qm(Q(2),x))],['the partner’s energy is multiplied, not divided into the amount',qd(qm(Q(p.C),x),Q(4))]],
  ln:(x,p,r)=>'E ≥ C ÷ (4 × '+qs(x)+') = '+p.C+' ÷ '+qs(qm(Q(4),x))+' = '+r});
/* doubling-shower: a starting energy that is 2ⁿ stopping energies to the depth of the peak, n splittings of 25 g/cm² each */
nl('17·phys15.depth',{cite:'the doubling-shower technique',mk:()=>({d:25}),
  say:(p,x,nm)=>'a shower starts with '+nm+' times the stopping energy, and every particle splits in two after each '+p.d+' grams a square centimetre of air, sharing its energy, until each holds the stopping energy; give the depth of the peak, in grams a square centimetre',
  f:(x,p)=>{ const n=wh(x); if(!(n>=2)) return null; let k=0, v=1; while(v<n){ v*=2; k++; } return v===n?Q(k*p.d):null; },
  w:(x,p)=>{ const n=wh(x); let k=0, v=1; while(v<n){ v*=2; k++; } return [['the splitting depth is left out, so the splittings are given',Q(k)],['the depth is taken in proportion to the energy',qm(x,Q(p.d))],['the first particle is counted as a splitting too',Q((k+1)*p.d)],['the splittings are counted one short, the last split left out',k>1?Q((k-1)*p.d):null]]; },
  ln:(x,p,r)=>'n = ln '+qs(x)+' ÷ ln 2, depth = n × '+p.d+' = '+r});
/* rise-and-fall: a count A(X − X₁)ᵃe^(−X/λ) peaks at X − X₁ = aλ */
nl('17·phys15.peak',{cite:'the rise-and-fall technique',mk:()=>({a:pick([2,3,4,5,6]),l:70}),
  say:(p,x,nm)=>'a shower’s count is shaped as A(X − X₁)ᵃe^(−X/λ), with a = '+p.a+', λ = '+p.l+' grams a square centimetre and the first hit at X₁ = '+nm+'; give the depth of the peak, where the log-slope a/(X − X₁) − 1/λ is zero, in grams a square centimetre',
  f:(x,p)=>qpos(x)&&qlt(x,Q(560))?qa(x,Q(p.a*p.l)):null,
  w:(x,p)=>[['the first hit is left out, so only aλ is given',Q(p.a*p.l)],['λ is shared by a, not multiplied',qa(x,qd(Q(p.l),Q(p.a)))],['the power a is forgotten, so the peak is one λ past the first hit',qa(x,Q(p.l))]],
  ln:(x,p,r)=>'X = X₁ + aλ = '+qs(x)+' + '+p.a+' × '+p.l+' = '+r});
/* moving-count: moving at v/c through a count falling as E^(−2.7), the excess from ahead is (2 + γ)v/c */
nl('17·phys15.ahead',{cite:'the moving-count technique',mk:()=>({}),
  say:(p,x,nm)=>'a detector moves at '+nm+' ten-thousandths of light speed through cosmic rays whose count per energy falls as E^(−2.7); give how many more it counts from ahead than behind, as a share in ten-thousandths, by (2 + γ)v/c',
  f:x=>qpos(x)&&qlt(x,Q(200))?qm(x,Q(47,10)):null,
  w:x=>[['the excess is taken as just v/c',x],['the 2 is left out, keeping only the power law’s part',qm(x,Q(27,10))],['the power law’s part is left out, keeping only the 2',qm(x,Q(2))]],
  ln:(x,p,r)=>'(2 + 2.7) × '+qs(x)+' = '+r});
/* spin-down: P over Ṗ to the age, P/(2Ṗ), because P² grows steadily */
nl('17·phys15.age',{cite:'the spin-down technique',mk:()=>({}),
  say:(p,x,nm)=>'a spinning dead star’s period over the yearly growth of its period is '+nm+' years, and the period times its growth stays fixed; give its age in years',
  f:x=>qpos(x)&&wh(x)&&x.p>=2?qd(x,Q(2)):null,
  w:x=>[['the age is taken as P over Ṗ, as if P itself grew steadily',x],['the 2 is put on top',qm(x,Q(2))],['the period is halved twice',qd(x,Q(4))]],
  ln:(x,p,r)=>'P² grows steadily, so t = P ÷ (2Ṗ) = '+qs(x)+' ÷ 2 = '+r});
sd('17·phys15.counts','17·phys15','energy factors, first-hit depths and ratios',()=>pick([pick([4,8,16,32,64,128,256,512,1024,9,27,81,100,1000]),pick([3,5,6,10,12,15,20,30,40]),pick([60,100,140,200,250,1300,2600])]));
/* every link's slips: positive, apart from the right answer and from each other */
L.filter(l=>l.id.startsWith('17·phys15.')&&!l.u_r17phys15).forEach(l=>{ const s0=l.slips; l.u_r17phys15=1; l.slips=(s,p)=>{ let r=null; try{ r=l.act(s,p); }catch(e){ r=null; } const out=[];
  for(const x of s0(s,p)){ if(!(x.v.p>0)||(r&&qe(x.v,r.v))||out.some(z=>qe(z.v,x.v))) continue; out.push(x); } return out.slice(0,3); }; });
//@st
const B_r17phys15=BigInt, PR_r17phys15=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r17phys15={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: from rung 8 an SI unit is written 1.0 to 999.9 with a front part, any other unit keeps nice() */
const OK_r17phys15=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys15){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys15[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r17phys15[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys15(Math.round(v.p)), d=B_r17phys15(v.q); if(k>=0) n*=B_r17phys15(10)**B_r17phys15(k); else d*=B_r17phys15(10)**B_r17phys15(-k); if(n%d!==B_r17phys15(0)) continue; const t=n/d; if(t>=B_r17phys15(10)&&t<B_r17phys15(10000)) return true; } return false; };
const V_r17phys15=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys15(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r17phys15=v=>String(+(v.p/v.q).toFixed(4));
/* closing-walls: a ball's speed to its speed after n bounces off a board walked toward the wall at u, v + 2nu */
T('17·phys15.walls','17·phys15','metres a second','metres a second','the closing-walls technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=100)) return null; const m=pk([[Q(1,2),1],[Q(1,2),2],[Q(1,2),3],[Q(1),1],[Q(1),2],[Q(2),1],[Q(2),3],[Q(1),4]].filter(([u,n])=>OK_r17phys15(qa(q.v,qm(u,Q(2*n))),'metres a second'))); return m?{u:m[0],n:m[1]}:null; },
  p=>'that is the speed of a light ball bouncing between a still wall and a heavy board walked toward the wall at '+DC_r17phys15(p.u)+' m/s; each bounce off the board turns its speed relative to the board round, adding twice the board’s speed, and the wall only turns it round: find its speed after '+p.n+' bounce'+(p.n===1?'':'s')+' off the board, in metres a second',
  (p,x)=>qa(x,qm(p.u,Q(2*p.n))),
  (p,x)=>V_r17phys15(qa(x,qm(p.u,Q(2*p.n))),[[qa(x,qm(p.u,Q(p.n))),'the board’s speed is added once, not twice, each bounce'],[qa(x,qm(p.u,Q(4*p.n))),'the bounces off the still wall are counted as gains too'],[qa(x,qm(p.u,Q(2))),'only one bounce is counted'],[qm(x,qa(Q(1),qm(p.u,Q(2*p.n)))),'the speed is multiplied, not added to']],'metres a second'),{par:1});
/* healing-dip: a first-day shortfall to the shortfall t days on, halving every T days */
T('17·phys15.heal','17·phys15','percent','percent','the healing-dip technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=40)) return null; const m=pk([[3,1],[3,2],[2,1],[2,2],[2,3],[4,1],[4,2],[5,1],[1,2],[1,3]].filter(([T0,k])=>OK_r17phys15(qd(q.v,Q(Math.pow(2,k))),'percent'))); return m?{T:m[0],k:m[1]}:null; },
  p=>'that is how far a neutron counter’s count fell below normal on the first day after a cloud thrown off by the Sun swept past; the shortfall heals by equal factors in equal times, halving every '+p.T+' day'+(p.T===1?'':'s')+': find the shortfall '+(p.T*p.k)+' day'+(p.T*p.k===1?'':'s')+' later, in percent',
  (p,x)=>qd(x,Q(Math.pow(2,p.k))),
  (p,x)=>V_r17phys15(qd(x,Q(Math.pow(2,p.k))),[[qd(x,Q(2)),'only one halving is made, whatever the wait'],[qd(x,Q(Math.pow(2,p.k+1))),'the first day is counted as a halving too'],[qd(x,Q(p.k+1)),'the shortfall is taken to shrink by equal amounts, not equal factors'],[qd(x,Q(Math.pow(2,Math.min(p.T*p.k,12)))),'the shortfall is taken to halve every day']],'percent'));
//@src
S('17·phys15.s_ball','17·phys15','metres a second','a ball thrown down a hallway',()=>{ const n=pk([4,5,6,8,10]), w=pk(WHO); return {v:Q(n),story:w+' throws a rubber ball down a hallway at '+AT()+' at '+n+' metres a second.'}; });
S('17·phys15.s_dip','17·phys15','percent','a dip in a neutron count',()=>{ const n=pk([4,6,8,12,16]), w=pk(WHO); return {v:Q(n),story:w+' reads a neutron counter at '+AT()+' the day after a storm from the Sun: '+n+' percent below normal.'}; });
