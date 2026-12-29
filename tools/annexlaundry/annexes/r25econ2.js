/* 25·econ2 Why Do Some Economies Keep Growing and Others Stall? (economics, rung 25). Techniques: straight-returns, skills,
   quality-steps, steady-facts, expected-wage, spare-labour, threshold, weakest-task, growing-use, reinvested-rent, runaway,
   self-feeding, long-damage.
   Numbers only from the page: growth sA − δ (24% over 3 less 5% is 3%); skill growth B(1 − u), B = 5% a year of full-time training;
   K/Y = s/(δ + n + g); town wage 150, country 100, 600 jobs, 900 in town; f(k) = 2k²/(1 + k²) with roots multiplying to 1 (0.5 and
   2); e^(gT) = 1 + gR/P (2% and 50 years give 2); N = C/(T − t), C ≈ 188; net share 1 − gτ, fastest growth 1/τ, τ = 2 years; worth
   today D/(r − g), 200 D at 0.5%. Other rates, wages, prices and gaps are cases.
   No link: quality-steps (λ ln γ is not exact), weakest-task (0.99²⁰ and 0.95²⁰ are not small fractions), spare-labour (no amount
   beyond the expected wage), steady-facts beyond K/Y. */
//@nl
const W_r25econ2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r25econ2=v=>!!v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* skills: skill grows at B(1 − u), the share of time spent learning times B */
nl('25·econ2.skill',{cite:'the skills technique',mk:()=>({B:pick([5,10])}),
  say:(p,x,nm)=>'a worker spends '+nm+' percent of working time on training, and each year of full-time training adds '+p.B+'% to skill; give the steady growth of skill, and so of output per worker, in percent a year',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p<100*x.q)) return null; const r=qm(x,Q(p.B,100)); return OK_r25econ2(r)?r:null; },
  w:(x,p)=>W_r25econ2(qm(x,Q(p.B,100)),[['the share of time at work is used, not in training',qm(qsub(Q(100),x),Q(p.B,100))],['the training time is taken as the growth',x],['the full-time rate is taken as the growth',Q(p.B)]]),
  ln:(x,p,r)=>p.B+'% × '+qs(x)+'/100 = '+r});
/* steady-facts: on the steady path machines over output is s/(δ + n + g) */
nl('25·econ2.ky',{cite:'the steady-facts technique',mk:()=>pick([{d:5,n:1,g:2},{d:4,n:1,g:1},{d:6,n:2,g:2},{d:5,n:2,g:3}]),
  say:(p,x,nm)=>'an economy saves '+nm+' percent of output, machines wear at '+p.d+'% a year, workers grow at '+p.n+'% and know-how at '+p.g+'%; give machines over output on the steady path, s/(δ + n + g)',
  f:(x,p)=>{ if(!(x.p>0)||!(x.p<100*x.q)) return null; const r=qd(x,Q(p.d+p.n+p.g)); return OK_r25econ2(r)?r:null; },
  w:(x,p)=>W_r25econ2(qd(x,Q(p.d+p.n+p.g)),[['only wear is set against saving',qd(x,Q(p.d))],['the know-how growth is left out',qd(x,Q(p.d+p.n))],['the ratio is turned upside down',qd(Q(p.d+p.n+p.g),x)]]),
  ln:(x,p,r)=>qs(x)+'/('+p.d+' + '+p.n+' + '+p.g+') = '+r});
/* threshold: the resting points of k² − (2s/δ)k + 1 = 0 multiply to 1, so the threshold is one over the upper one */
nl('25·econ2.thresh',{cite:'the threshold technique',mk:()=>({}),
  say:(p,x,nm)=>'a region with output per worker 2k²/(1 + k²) has its upper resting point at k = '+nm+'; the two nonzero resting points are the roots of k² − (2s/δ)k + 1 = 0: give the threshold, the middle one that falls apart',
  f:x=>{ if(!(x.p>x.q)) return null; const r=qd(Q(1),x); return OK_r25econ2(r)?r:null; },
  w:x=>W_r25econ2(qd(Q(1),x),[['the threshold is put at half the upper resting point',qd(x,Q(2))],['the roots are taken to add to 1',qsub(Q(1),x).p>0?qsub(Q(1),x):null],['the threshold is taken as one less than the upper point',qsub(x,Q(1))]]),
  ln:(x,p,r)=>'k_low = 1/k_high = 1/'+qs(x)+' = '+r});
/* growing-use: when the store runs out, e^(gT) = 1 + gR/P: output has grown by that factor */
nl('25·econ2.last',{cite:'the growing-use technique',mk:()=>({g:pick([2,4,5,10])}),
  say:(p,x,nm)=>'a mine holds '+nm+' years of ore at today’s output, and output grows '+p.g+'% a year; the ore runs out when e^(gT) = 1 + gR/P: give how many times today’s output the mine is making in its last year',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(Q(1),qm(x,Q(p.g,100))); return OK_r25econ2(r)?r:null; },
  w:(x,p)=>W_r25econ2(qa(Q(1),qm(x,Q(p.g,100))),[['the 1 is left off',qm(x,Q(p.g,100))],['output is taken not to grow',Q(1)],['the growth is counted once a year on today’s output only, 1 + g',Q(100+p.g,100)]]),
  ln:(x,p,r)=>'1 + '+p.g+'/100 × '+qs(x)+' = '+r});
/* runaway: N = C/(T − t), with C about 188 for world population in thousand millions */
nl('25·econ2.run',{cite:'the runaway technique',mk:()=>({}),
  say:(p,x,nm)=>'a runaway fit gives a population of 188/(T − t) thousand million, '+nm+' years before its date T; give the population it gives, in thousand millions',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(188,n):null; },
  w:x=>{ const n=wh(x); return n?W_r25econ2(Q(188,n),[['one over the population is given',Q(n,188)],['C itself is taken',Q(188)],['the years are taken as the population',Q(n)]]):[]; },
  ln:(x,p,r)=>'N = 188/'+qs(x)+' = '+r});
/* self-feeding: an energy industry growing at g with payback τ delivers 1 − gτ of its output */
nl('25·econ2.net',{cite:'the self-feeding technique',mk:()=>({t:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a solar industry grows '+nm+'% a year, and each panel pays back its making energy in '+p.t+' year'+(p.t===1?'':'s')+'; give the share of its output left over for others, 1 − gτ',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qsub(Q(1),qm(x,Q(p.t,100))); return OK_r25econ2(r)?r:null; },
  w:(x,p)=>W_r25econ2(qsub(Q(1),qm(x,Q(p.t,100))),[['the share spent making panels is given',qm(x,Q(p.t,100))],['the payback time is left out',qsub(Q(1),qm(x,Q(1,100)))],['the payback time divides the growth instead of multiplying',qsub(Q(1),qm(x,Q(1,100*p.t)))]]),
  ln:(x,p,r)=>'1 − '+qs(x)+'/100 × '+p.t+' = '+r});
sd('25·econ2.seed','25·econ2','percents, years and points',()=>pick([pick([10,20,25,30,40,50]),pick([2,3,4]),pick([25,50,100]),pick([1,2,4,8,10,12]),pick([5,10,15,20,25])]));
//@st
const SI_r25econ2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK2_r25econ2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r25econ2(v);
const V_r25econ2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK2_r25econ2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r25econ2=v=>v.p/v.q;
const SUB_r25econ2=(a,b)=>qa(a,qm(b,Q(-1)));
/* straight-returns: a saving share in percent to the steady growth sA − δ in percent */
const GS_r25econ2=(x,c)=>SUB_r25econ2(qd(x,Q(c[0])),Q(c[1]));
const WG_r25econ2=(x,c)=>V_r25econ2(GS_r25econ2(x,c),[[qd(x,Q(c[0])),'the wear is left out'],[SUB_r25econ2(qm(x,Q(c[0])),Q(c[1])),'saving is multiplied by the machines a unit of output, not divided'],[qa(qd(x,Q(c[0])),Q(c[1])),'the wear is added, not taken away']]);
T('25·econ2.straight','25·econ2','percent','percent','the straight-returns technique',
  (q,c)=>{ if(F_r25econ2(q.v)>60) return null; const k=pk([[3,5],[4,5],[2,10],[3,4]].filter(k=>{ const g=GS_r25econ2(q.v,k); return g.p>0&&OK2_r25econ2(g)&&WG_r25econ2(q.v,k).length===3; })); return k?{k}:null; },
  p=>'that is the share of output a country saves each year; it needs '+p.k[0]+' units of machines for each unit of yearly output, with straight returns, and loses '+p.k[1]+'% of its machines a year to wear, so machines and output grow at sA − δ: find the growth in percent a year',
  (p,x)=>GS_r25econ2(x,p.k),
  (p,x)=>WG_r25econ2(x,p.k));
/* expected-wage: town jobs to the people in town at rest, jobs × town wage over country wage */
const WT_r25econ2=(x,a,b)=>V_r25econ2(qm(x,Q(a,b)),[[x,'only those with jobs are taken to come'],[qm(x,Q(b,a)),'the wages are put the wrong way up'],[qm(x,Q(a-b,b)),'only the people without work are counted']]);
T('25·econ2.town','25·econ2','people','people','the expected-wage technique',
  q=>{ if(F_r25econ2(q.v)>20000) return null; const c=pk([[150,100],[120,100],[200,100],[150,120]].filter(([a,b])=>OK2_r25econ2(qm(q.v,Q(a,b)))&&WT_r25econ2(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the number of town jobs, paying '+p.a+' a day by law, while farm work pays '+p.b+'; workers move until the town wage times the chance of a job equals the farm wage: find how many people are in town at rest',
  (p,x)=>qm(x,Q(p.a,p.b)),
  (p,x)=>WT_r25econ2(x,p.a,p.b));
/* expected-wage: town jobs to the people in town without work, jobs × (town − country)/country */
const WI_r25econ2=(x,a,b)=>V_r25econ2(qm(x,Q(a-b,b)),[[qm(x,Q(a,b)),'everyone in town is counted, with or without work'],[qm(x,Q(a-b,a)),'the gap is taken over the town wage'],[qm(x,Q(b,a)),'the farm wage over the town wage is used, the chance of a job']]);
T('25·econ2.idle','25·econ2','people','people','the expected-wage technique',
  q=>{ if(F_r25econ2(q.v)>20000) return null; const c=pk([[150,100],[120,100],[200,100],[150,120]].filter(([a,b])=>OK2_r25econ2(qm(q.v,Q(a-b,b)))&&WI_r25econ2(q.v,a,b).length===3)); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the number of town jobs, paying '+p.a+' a day by law, while farm work pays '+p.b+'; workers move until the expected town wage equals the farm wage, so the town at rest holds jobs times '+p.a+' over '+p.b+': find how many in town are without work',
  (p,x)=>qm(x,Q(p.a-p.b,p.b)),
  (p,x)=>WI_r25econ2(x,p.a,p.b));
/* reinvested-rent: tonnes of ore drawn a year to dollars of rent to invest in machines, K′ = pR */
const WR_r25econ2=(x,pr)=>V_r25econ2(qm(x,Q(pr)),[[x,'the ore itself is taken as the rent'],[qd(x,Q(pr)),'the ore is divided by its price'],[qm(x,Q(pr,2)),'only half the rent is put into machines']]);
T('25·econ2.rent','25·econ2','tonnes','dollars','the reinvested-rent technique',
  q=>{ if(F_r25econ2(q.v)>2000) return null; const pr=pk([20,40,50,80].filter(pr=>OK2_r25econ2(qm(q.v,Q(pr)))&&WR_r25econ2(q.v,pr).length===3)); return pr?{pr}:null; },
  p=>'that is the ore an island draws from its one deposit this year, its price '+p.pr+' dollars a tonne, and the rule that keeps spending level puts every unit of the ore’s rent into machines, K′ = pR: find the dollars invested this year',
  (p,x)=>qm(x,Q(p.pr)),
  (p,x)=>WR_r25econ2(x,p.pr));
/* long-damage: a year's damage to its worth today, D/(r − g) */
const WD_r25econ2=(x,k)=>V_r25econ2(qm(x,Q(k[1],k[0])),[[x,'only this year’s damage is counted'],[qm(x,Q(k[2],k[0])),'the discount rate is used alone, without taking off the growth'],[qm(x,Q(k[1],2*k[0])),'the damage is taken to stop after half the time']]);
T('25·econ2.damage','25·econ2','dollars','dollars','the long-damage technique',
  q=>{ if(F_r25econ2(q.v)>500) return null; const k=pk([[1,200,40,'0.5','2.5','2'],[1,100,25,'1','4','3'],[1,50,20,'2','5','3'],[1,20,10,'5','10','5']].filter(k=>OK2_r25econ2(qm(q.v,Q(k[1],k[0])))&&WD_r25econ2(q.v,k).length===3)); return k?{k}:null; },
  p=>'that is the damage one extra tonne of carbon dioxide does in a year, growing with the economy at '+p.k[5]+'% a year for ever; it is discounted at '+p.k[4]+'% a year, so r − g is '+p.k[3]+'%, and its worth today is D/(r − g): find that worth in dollars',
  (p,x)=>qm(x,Q(p.k[1],p.k[0])),
  (p,x)=>WD_r25econ2(x,p.k));
/* self-feeding: a payback time in years to the fastest growth an energy industry can feed from its own output, 1/τ */
const WF_r25econ2=x=>V_r25econ2(qd(Q(100),x),[[qd(Q(50),x),'the growth is set where half the output goes to making panels'],[qm(x,Q(100)),'the payback time is multiplied, not divided into'],[qd(Q(200),x),'the payback time is halved']]);
T('25·econ2.fast','25·econ2','years','percent','the self-feeding technique',
  (q,c)=>q.v.q===1&&[1,2,4,5,10,20,25].includes(q.v.p)&&WF_r25econ2(q.v).length===3?{}:null,
  ()=>'that is the payback time of a plant that makes energy, the time it takes to give back the energy used to make it; an industry growing at g spends gτ of its output making plants, so the fastest growth it can feed from its own output is 1/τ: find that growth in percent a year',
  (p,x)=>qd(Q(100),x),
  (p,x)=>WF_r25econ2(x));
//@src
S('25·econ2.s_jobs','25·econ2','people','town jobs at a fixed wage',()=>{ const n=pk([300,600,900,1200,2000]), w=pk(WHO); return {v:Q(n),story:w+' counts the jobs at a fixed town wage near '+AT()+': '+n.toLocaleString('en-US')+'.'}; });
S('25·econ2.s_save','25·econ2','percent','a saving share',()=>{ const n=pk([24,30,36,27]), w=pk(WHO); return {v:Q(n),story:w+' plans for a country at '+AT()+' that saves '+n+'% of its output each year.'}; });
S('25·econ2.s_harm','25·econ2','dollars','a year’s damage',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),story:w+' prices one extra tonne of carbon dioxide at '+AT()+': it does '+n+' dollar'+(n===1?'':'s')+' of damage this year.'}; });
