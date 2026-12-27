/* 5·bio7 How Do You Turn a Patient Into a Score? (lab and field methods, rung 5: whole numbers only here). Techniques: point, check,
   stain, grade, square-and-share, area, pair, pain, sleep, reading. Numbers only from the page: five checks scoring 2 or 0; stain
   strengths 3, 2 and 1 times the percent of cells at each (20 strong, 30 moderate, 10 weak); grades 1 to 6 squared for the three worst
   regions, a 6 setting the score to 75; 12 of 40 problems; region signs 0 to 12 times an area score 0 to 6; 6 loads make 15 pairs;
   a night of 8 hours cut into pieces of 30 seconds, two to a minute; breathing stops over hours asleep; 120 words, 8 errors, 4 fixes,
   errors and fixes over fixes. Passages of 50, 100 and 200 words are made-up cases.
   No link: the point technique's weights are four-figure decimals (0.9368 ...), and its plain total is the adding the check link
   already asks; the grade technique adds two grades whose order matters, a sum the learner reads, not works; the pain technique
   takes the measure as the score itself (62 mm is 62), so a link would hand its input back unchanged. */
//@nl
const W3_r05bio7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>999||v===r||o.some(z=>z[1]===v)) continue; o.push([why,v]); } return o.slice(0,3); };
const OK_r05bio7=(r,c)=>W3_r05bio7(r,c).length===3?r:null;
/* check: five checks, each 2 if met and 0 if not, added */
const C_chk_r05bio7=n=>[['each check met is given 1 point, not 2',n],['the checks not met are counted',10-2*n],['the checks not met are counted, 1 point each',5-n],['the heart trace is counted twice',2*n+2]];
nl('5·bio7.checks',{cite:'the check technique',mk:()=>({}),
  say:(p,x,nm)=>'a baby near birth is checked five ways, a heart trace and four things seen by ultrasound, each scoring 2 if met and 0 if not, and '+nm+' of the checks are met; give the total out of 10',
  f:x=>{ const n=wh(x); return n>=1&&n<=5?OK_r05bio7(2*n,C_chk_r05bio7(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio7(2*n,C_chk_r05bio7(n)); },
  ln:(x,p,r)=>'2 × '+qs(x)+' = '+r});
/* stain: the finer score, each strength (3, 2, 1) times the percent of cells stained at it, added */
const C_stn_r05bio7=(s,m,w)=>[['the strengths are left out and the percents added',s+m+w],['every stained cell is taken as strong',3*(s+m+w)],['only the strong cells are counted',3*s],['the strengths are read the wrong way round, weak as 3',s+2*m+3*w]];
nl('5·bio7.stain',{cite:'the stain technique',mk:()=>({m:pick([10,20,30]),w:pick([10,20])}),
  say:(p,x,nm)=>'a stained slice has '+nm+' percent of its cells stained strong, '+p.m+' percent moderate and '+p.w+' percent weak; give the finer stain score, each strength, 3, 2 or 1, times the percent of cells at that strength, added',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n+p.m+p.w<=100?OK_r05bio7(3*n+2*p.m+p.w,C_stn_r05bio7(n,p.m,p.w)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio7(3*n+2*p.m+p.w,C_stn_r05bio7(n,p.m,p.w)); },
  ln:(x,p,r)=>'3 × '+qs(x)+' + 2 × '+p.m+' + 1 × '+p.w+' = '+r});
/* square-and-share: the worst injury grades of the three worst regions squared and added; a 6 anywhere sets the score to 75 */
const C_iss_r05bio7=(g,a,b)=>[['the grades are added, not squared',g+a+b],['only the worst grade is squared',g*g+a+b],['the sum of the grades is squared',(g+a+b)*(g+a+b)],['the grades are doubled, not squared',2*(g+a+b)]];
nl('5·bio7.iss',{cite:'the square-and-share technique',mk:()=>({a:pick([1,2,3]),b:pick([1,2,3])}),
  say:(p,x,nm)=>'an injured patient’s worst injuries in the three worst body regions are graded '+nm+', '+p.a+' and '+p.b+', on the scale from 1, minor, to 6, beyond saving; give the injury score',
  f:(x,p)=>{ const g=wh(x); if(!(g>=1&&g<=6)) return null; return OK_r05bio7(g===6?75:g*g+p.a*p.a+p.b*p.b,C_iss_r05bio7(g,p.a,p.b)); },
  w:(x,p)=>{ const g=wh(x); return W3_r05bio7(g===6?75:g*g+p.a*p.a+p.b*p.b,C_iss_r05bio7(g,p.a,p.b)); },
  ln:(x,p,r)=>wh(x)===6?'a 6 sets the score to its top: '+r:qs(x)+'² + '+p.a+'² + '+p.b+'² = '+r});
/* square-and-share: the share of the checked problems present, as a percent */
const C_shr_r05bio7=(n,L)=>[['the count is given as the share',n],['the problems absent are counted',100-100*n/L],['the problems absent are counted, not as a share',L-n],['the list is taken as 100 problems long, then scaled the wrong way',n*L/100]];
nl('5·bio7.share',{cite:'the square-and-share technique',mk:()=>({L:pick([20,40,50])}),
  say:(p,x,nm)=>'a check of wear across the whole body runs down a list of '+p.L+' health problems, and '+nm+' are present; give the share present, as a percent',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<p.L&&(100*n)%p.L===0?OK_r05bio7(100*n/p.L,C_shr_r05bio7(n,p.L)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio7(100*n/p.L,C_shr_r05bio7(n,p.L)); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.L+' × 100 = '+r});
/* area: a region's signs (redness, thickness, scaling, 0 to 4 each) times its area score (0 to 6) */
const C_reg_r05bio7=(n,a)=>[['the signs and the area score are added',n+a],['the area score is left out',n],['the signs are left out',a],['the signs are counted once more for each region',2*n*a]];
nl('5·bio7.region',{cite:'the area technique',mk:()=>({a:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'in one body region of a patient with scaly patches, redness, thickness and scaling are graded 0 to 4 each and add to '+nm+', and the area score is '+p.a+'; give the region’s signs times its area, before its share of the body’s skin weights it',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<=12?OK_r05bio7(n*p.a,C_reg_r05bio7(n,p.a)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio7(n*p.a,C_reg_r05bio7(n,p.a)); },
  ln:(x,p,r)=>qs(x)+' × '+p.a+' = '+r});
/* pair: n ratings make n(n − 1) ÷ 2 pairs, and the weights, wins in those pairs, add to that */
const C_pair_r05bio7=n=>[['each pair is counted twice, once each way round',n*(n-1)],['each rating is paired with itself as well',n*n],['each rating is compared only with the next',n-1],['each rating is paired with itself and counted once',n*(n+1)/2]];
nl('5·bio7.pairs',{cite:'the pair technique',mk:()=>({}),
  say:(p,x,nm)=>'a person rates '+nm+' kinds of load and is then shown every pair of them, picking the one that weighed more; give how many pairs there are, the number the weights add to',
  f:x=>{ const n=wh(x); return n>=3&&n<=40?OK_r05bio7(n*(n-1)/2,C_pair_r05bio7(n)):null; },
  w:x=>{ const n=wh(x); return W3_r05bio7(n*(n-1)/2,C_pair_r05bio7(n)); },
  ln:(x,p,r)=>qs(x)+' × '+(wh(x)-1)+' ÷ 2 = '+r});
/* sleep: breathing stops are divided by the hours asleep, not the hours in bed */
const C_ahi_r05bio7=(n,h)=>[['the hours in bed are used, not the hours asleep',n/(h+1)],['the stops are multiplied by the hours',n*h],['the stops are given as the rate',n],['the stops are divided by the 30-second pieces of one hour',n/120],['the stops are divided by the hours in bed and rounded',Math.round(n/(h+1))],['each stop is counted twice, once as it starts and once as it ends',2*n/h]];
const H_r05bio7=(x,o)=>{ const n=wh(x), L=[4,5,6,7,8]; for(let i=0;i<5;i++){ const h=L[(i+o)%5]; if(n>=h&&n%h===0) return h; } return 4; };
nl('5·bio7.stops',{cite:'the sleep technique',mk:()=>({o:rint(0,4)}),
  say:(p,x,nm)=>'a night’s record shows '+nm+' breathing stops of 10 seconds or more, over '+H_r05bio7(x,p.o)+' hours asleep and '+(H_r05bio7(x,p.o)+1)+' hours in bed; give the stops an hour, the rate read against the cut-offs',
  f:(x,p)=>{ const n=wh(x), h=H_r05bio7(x,p.o); return n>=h&&n%h===0&&n<=999?OK_r05bio7(n/h,C_ahi_r05bio7(n,h)):null; },
  w:(x,p)=>{ const n=wh(x), h=H_r05bio7(x,p.o); return W3_r05bio7(n/h,C_ahi_r05bio7(n,h)); },
  ln:(x,p,r)=>qs(x)+' ÷ '+H_r05bio7(x,p.o)+' = '+r});
/* reading: the share of words read right, as a percent */
const C_acc_r05bio7=(n,N)=>[['the errors’ share is given',100*n/N],['the words read right are counted, not their share',N-n],['each error is taken as one word in a hundred',100-n],['the errors are added, not taken off',N===100?null:100+100*n/N]];
nl('5·bio7.right',{cite:'the reading technique',mk:()=>({N:pick([50,100,200])}),
  say:(p,x,nm)=>'a child reads a passage of '+p.N+' words aloud, and '+nm+' errors stay uncorrected; give the percent of words read right',
  f:(x,p)=>{ const n=wh(x); return n>=1&&n<p.N/2&&(100*n)%p.N===0?OK_r05bio7(100-100*n/p.N,C_acc_r05bio7(n,p.N)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio7(100-100*n/p.N,C_acc_r05bio7(n,p.N)); },
  ln:(x,p,r)=>'('+p.N+' − '+qs(x)+') ÷ '+p.N+' × 100 = '+r});
/* reading: errors and fixes over fixes, the self-correction ratio */
const C_fix_r05bio7=(e,f)=>[['the fixes are left out of the top',e/f],['the sum is not divided by the fixes',e+f],['the fixes are divided by the errors',f%e===0?f/e:null],['the errors are divided by errors and fixes',null],['the errors and fixes are multiplied',e*f]];
const E_r05bio7=(x,o)=>{ const n=wh(x), L=[4,6,8,12,16]; for(let i=0;i<5;i++){ const e=L[(i+o)%5]; if(n>=1&&e%n===0) return e; } return 4; };
nl('5·bio7.fixes',{cite:'the reading technique',mk:()=>({o:rint(0,4)}),
  say:(p,x,nm)=>'a child reading aloud makes '+E_r05bio7(x,p.o)+' errors that stay, and fixes '+nm+' more without help; give the self-correction ratio, errors and fixes over fixes, as one fix in every how many',
  f:(x,p)=>{ const n=wh(x); return n>=1&&E_r05bio7(x,p.o)%n===0?OK_r05bio7((E_r05bio7(x,p.o)+n)/n,C_fix_r05bio7(E_r05bio7(x,p.o),n)):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r05bio7((E_r05bio7(x,p.o)+n)/n,C_fix_r05bio7(E_r05bio7(x,p.o),n)); },
  ln:(x,p,r)=>'('+E_r05bio7(x,p.o)+' + '+qs(x)+') ÷ '+qs(x)+' = '+r});
sd('5·bio7.counts','5·bio7','checks, grades, counts and errors',()=>pick([2,3,4,5,6,8,10,12,20,30]));
//@st
const V3_r05bio7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(typeof v!=='number'||!Number.isInteger(v)||v<=0||v>99999||v===r||o.some(z=>z[0].p===v)) continue; o.push([Q(v),why]); } return o.slice(0,3); };
SING['pieces of record']='piece of record';
/* sleep: hours in bed to 30-second pieces of the record, two to a minute */
T('5·bio7.pieces','5·bio7','hours','pieces of record','the sleep technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=48?{}:null,
  ()=>'that is a stretch of time spent in bed in a sleep lab, and the record of brain waves, eyes, muscles and breathing is cut into pieces of 30 seconds, two to a minute, each given one stage: find the number of pieces',
  (p,x)=>qm(x,Q(120)),
  (p,x)=>V3_r05bio7(x.p*120,[[x.p*60,'one piece a minute is counted'],[x.p*2,'two pieces an hour are counted, not two a minute'],[x.p*30,'the 30 seconds are taken as the pieces in an hour']]));
//@src
S('5·bio7.s_night','5·bio7','hours','a night in a sleep lab',()=>{ const n=pk([6,7,8,9]), w=pk(WHO); return {v:Q(n),story:w+' spends a night in a sleep lab at '+AT()+': '+n+' hours in bed.'}; });
