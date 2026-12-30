/* 31·stat9 How Do You Check a Model Before You Trust It? (statistics, rung 31). Techniques: misfit-ratio, take-out-first,
   one-answer, added-power, vote-by-reading, break, grouped-check, outside-lever, all-choices. Numbers from the page: χ² = 9.06 over
   ν = 6 − 2 = 4, spread 2/ν and width √(2/ν); misses in bars of 0.1 cm; slope through 0 of one list of misses on another; all that steepness does,
   −0.3 + 0.5 · (−2); F = (18/2)/(30/26); z = d̄ ÷ (s_d/√n); F = (14/2)/(16/16) = 7; ν = 10 − 2 = 8 groups; H = (0.65 − 0.42)²/(0.12² −
   0.05²); bounds b − 2w and b + 2w; 2³ = 8 choices. The path numbers are made positive, and other totals and widths are cases.
   No link: the grouped-check gain score needs the log-likelihoods of whole fits, not a step on one number; every other technique is linked.
   The miss station takes the spring’s centimetres to a miss in bars, a plain number. */
//@nl
const W_r31stat9=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r31stat9=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const RT_r31stat9=v=>{ const s=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }; if(!v||!(v.p>0)) return null; const a=s(v.p), b=s(v.q); return a!==null&&b!==null?Q(a,b):null; };
/* misfit-ratio: χ² over the readings less the weights */
nl('31·stat9.ratio',{cite:'the misfit-ratio technique',mk:()=>pick([{n:6,k:2},{n:10,k:2},{n:8,k:3},{n:12,k:4},{n:7,k:3},{n:5,k:1}]),
  say:(p,x,nm)=>'a fit of '+p.k+' weight'+(p.k===1?'':'s')+' to '+p.n+' readings has squared misses, each in its own error bar, adding to '+nm+'; give the misfit ratio',
  f:(x,p)=>x.p>0?G_r31stat9(qd(x,Q(p.n-p.k))):null,
  w:(x,p)=>W_r31stat9(qd(x,Q(p.n-p.k)),[['the total is divided by the readings, the weights spending nothing',qd(x,Q(p.n))],['the total is divided by the weights',qd(x,Q(p.k))],['one direction too many is spent',p.n-p.k>1?qd(x,Q(p.n-p.k-1)):null]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+p.n+' − '+p.k+') = '+r});
/* misfit-ratio: each term is a squared bell of spread 2, so the ratio over ν directions has spread 2/ν, its width the root of that */
nl('31·stat9.width',{cite:'the misfit-ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a misfit ratio is taken with ν = '+nm+' directions left to the noise, each term a squared bell of spread 2; give the spread of the ratio, the square of its width',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=24?G_r31stat9(Q(2,n)):null; },
  w:x=>{ const n=wh(x); return n?W_r31stat9(Q(2,n),[['each squared bell is given spread 1',Q(1,n)],['the spread is multiplied by ν, not divided',Q(2*n)],['the fraction is turned over',Q(n,2)],['the root is taken, giving the width',RT_r31stat9(Q(2,n))]]):[]; },
  ln:(x,p,r)=>'2/ν = 2/'+qs(x)+' = '+r});
/* take-out-first: the weight is the slope through 0 of one list of misses on another */
nl('31·stat9.takeout',{cite:'the take-out-first technique',mk:()=>({s:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'once the other columns are taken out of both, the leftovers of the outcome and of one column have products adding to '+nm+', and the column’s leftovers have squares adding to '+p.s+'; give that column’s weight in the full fit',
  f:(x,p)=>x.p>0?G_r31stat9(qd(x,Q(p.s))):null,
  w:(x,p)=>W_r31stat9(qd(x,Q(p.s)),[['the squares are divided by the products',qd(Q(p.s),x)],['the sum is multiplied, not divided',qm(x,Q(p.s))],['the squares’ root is taken below',RT_r31stat9(Q(p.s))?qd(x,RT_r31stat9(Q(p.s))):qd(x,Q(2*p.s))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.s+' = '+r});
/* one-answer: all a cause does is its direct weight plus its path through the input */
nl('31·stat9.paths',{cite:'the one-answer technique',mk:()=>pick([{a:2,b:Q(1,2)},{a:3,b:Q(1)},{a:2,b:Q(3)},{a:4,b:Q(1,4)},{a:3,b:Q(2)}]),
  say:(p,x,nm)=>'on an arrow picture a cause raises the input of interest by '+p.a+' for each unit of itself and acts on the outcome directly by '+qs(p.b)+', and the input’s weight, with the cause taken out, is '+nm+'; give all that the cause does to the outcome',
  f:(x,p)=>x.p>0?G_r31stat9(qa(p.b,qm(Q(p.a),x))):null,
  w:(x,p)=>W_r31stat9(qa(p.b,qm(Q(p.a),x)),[['only the cause’s own weight, the narrower question, is read',p.b],['the direct arrow is left out',qm(Q(p.a),x)],['the path through the input is not multiplied along',qa(p.b,x)]]),
  ln:(x,p,r)=>qs(p.b)+' + '+p.a+' · '+qs(x)+' = '+r});
/* added-power: the fall per added column over the rest per remaining direction */
nl('31·stat9.F',{cite:'the added-power technique',mk:()=>Object.assign(pick([{S:16,d:16},{S:24,d:12},{S:20,d:20},{S:12,d:24},{S:36,d:18},{S:10,d:20}]),{k:pick([1,2,3])}),
  say:(p,x,nm)=>'adding '+(p.k===1?'one power':p.k+' powers')+' of the fitted values as columns lowers the total squared miss by '+nm+', leaving '+p.S+' over '+p.d+' remaining directions; give F',
  f:(x,p)=>x.p>0?G_r31stat9(qd(qd(x,Q(p.k)),Q(p.S,p.d))):null,
  w:(x,p)=>W_r31stat9(qd(qd(x,Q(p.k)),Q(p.S,p.d)),[['the fall is not shared among the added columns',qd(x,Q(p.S,p.d))],['what remains is not shared among its directions',qd(qd(x,Q(p.k)),Q(p.S))],['the ratio is turned over',qd(Q(p.S,p.d),qd(x,Q(p.k)))]]),
  ln:(x,p,r)=>'('+qs(x)+'/'+p.k+') ÷ ('+p.S+'/'+p.d+') = '+r});
/* break: one line against one on each side of a named point */
nl('31·stat9.brk',{cite:'the break technique',mk:()=>pick([{s:16,n:20},{s:12,n:16},{s:20,n:24},{s:10,n:14},{s:8,n:12}]),
  say:(p,x,nm)=>'one line fitted to '+p.n+' weeks leaves a total squared miss of '+nm+', and a line on each side of a week named in advance leaves '+p.s+' between them; give F',
  f:(x,p)=>{ if(!(x.p>0)) return null; const f=qa(x,Q(-p.s)); return f.p>0?G_r31stat9(qd(qd(f,Q(2)),Q(p.s,p.n-4))):null; },
  w:(x,p)=>{ const f=qa(x,Q(-p.s)); return W_r31stat9(qd(qd(f,Q(2)),Q(p.s,p.n-4)),[['the fall is not shared between the 2 added weights',qd(f,Q(p.s,p.n-4))],['only one line’s 2 weights are taken from the weeks',qd(qd(f,Q(2)),Q(p.s,p.n-2))],['the one line’s total is used, not the fall',qd(qd(x,Q(2)),Q(p.s,p.n-4))]]); },
  ln:(x,p,r)=>'(('+qs(x)+' − '+p.s+')/2) ÷ ('+p.s+'/'+(p.n-4)+') = '+r});
/* vote-by-reading: z is the average vote over its width s_d/√n */
nl('31·stat9.vote',{cite:'the vote-by-reading technique',mk:()=>pick([{d:Q(1,10),ds:'0.1',s:Q(1,2),ss:'0.5'},{d:Q(1,20),ds:'0.05',s:Q(1,4),ss:'0.25'},{d:Q(3,20),ds:'0.15',s:Q(1,2),ss:'0.5'},{d:Q(1,10),ds:'0.1',s:Q(2,5),ss:'0.4'},{d:Q(1,5),ds:'0.2',s:Q(4,5),ss:'0.8'}]),
  say:(p,x,nm)=>'two models that do not nest are compared over '+nm+' readings; the differences of their log-likelihoods average '+p.ds+' with spread '+p.ss+'; give z',
  f:(x,p)=>{ const n=wh(x); const r=n?RT_r31stat9(Q(n)):null; return r&&n>=4&&n<=400?G_r31stat9(qd(qm(p.d,r),p.s)):null; },
  w:(x,p)=>{ const n=wh(x), r=n?RT_r31stat9(Q(n)):null; return r?W_r31stat9(qd(qm(p.d,r),p.s),[['the count is not rooted',qd(qm(p.d,Q(n)),p.s)],['the root is put below',qd(p.d,qm(p.s,r))],['no root of the count is taken at all',qd(p.d,p.s)]]):[]; },
  ln:(x,p,r)=>'z = '+p.ds+' · √'+qs(x)+' ÷ '+p.ss+' = '+r});
/* grouped-check: χ² over groups has two fewer degrees than groups */
nl('31·stat9.groups',{cite:'the grouped-check technique',mk:()=>({}),
  say:(p,x,nm)=>'the cases of a yes-or-no fit are sorted by fitted chance into '+nm+' groups and seen and predicted counts compared in each; give the degrees of the χ² that judges it',
  f:x=>{ const g=wh(x); return g&&g>=4&&g<=40?Q(g-2):null; },
  w:x=>{ const g=wh(x); return g?W_r31stat9(Q(g-2),[['no degree is taken off',Q(g)],['one degree is taken off, as for a table',Q(g-1)],['both rows of each group are counted',Q(2*g-2)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − 2 = '+r});
/* outside-lever: H is the squared gap of the two slopes over the gap of their spreads */
nl('31·stat9.H',{cite:'the outside-lever technique',mk:()=>pick([{a:Q(1,2),as:'0.5',b:Q(3,10),bs:'0.3'},{a:Q(1,2),as:'0.5',b:Q(2,5),bs:'0.4'},{a:Q(5,4),as:'1.25',b:Q(3,4),bs:'0.75'},{a:Q(5,2),as:'2.5',b:Q(3,2),bs:'1.5'},{a:Q(13,10),as:'1.3',b:Q(1,2),bs:'0.5'}]),
  say:(p,x,nm)=>'an outside lever’s slope and the plain slope differ by '+nm+', and their widths are '+p.as+' and '+p.bs+'; give H, judged by χ² with one degree to test whether the input is clean',
  f:(x,p)=>x.p>0?G_r31stat9(qd(qm(x,x),qa(qm(p.a,p.a),qn(qm(p.b,p.b))))):null,
  w:(x,p)=>{ const D=qa(qm(p.a,p.a),qn(qm(p.b,p.b))); return W_r31stat9(qd(qm(x,x),D),[['the gap is not squared',qd(x,D)],['the spreads are added, not taken one from the other',qd(qm(x,x),qa(qm(p.a,p.a),qm(p.b,p.b)))],['the widths are taken one from the other, then squared',qd(qm(x,x),qm(qa(p.a,qn(p.b)),qa(p.a,qn(p.b))))]]); },
  ln:(x,p,r)=>qs(x)+'² ÷ ('+p.as+'² − '+p.bs+'²) = '+r});
/* all-choices: the bounds b − 2w and b + 2w */
nl('31·stat9.bound',{cite:'the all-choices technique',mk:()=>({w:pick([Q(1,2),Q(2,5),Q(1,4),Q(1,10),Q(1)]),lo:pick([0,1])}),
  say:(p,x,nm)=>'over every choice of doubtful columns, the '+(p.lo?'lowest':'highest')+' weight of the column of interest is '+nm+', with width '+qs(p.w)+'; give the '+(p.lo?'lower':'upper')+' bound',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qm(Q(p.lo?-2:2),p.w)); return r.p>0?G_r31stat9(r):null; },
  w:(x,p)=>W_r31stat9(qa(x,qm(Q(p.lo?-2:2),p.w)),[['one width is used, not two',qa(x,qm(Q(p.lo?-1:1),p.w))],['the bound is taken on the wrong side',qa(x,qm(Q(p.lo?2:-2),p.w))],['the weight is given with no width',x]]),
  ln:(x,p,r)=>qs(x)+(p.lo?' − ':' + ')+'2 · '+qs(p.w)+' = '+r});
/* all-choices: k doubtful columns, each in or out, make 2ᵏ fits */
nl('31·stat9.choices',{cite:'the all-choices technique',mk:()=>({}),
  say:(p,x,nm)=>'a fit has one firm column and '+nm+' doubtful ones, each of which may be put in or left out; give how many fits are made',
  f:x=>{ const k=wh(x); return k&&k>=3&&k<=9?Q(Math.pow(2,k)):null; },
  w:x=>{ const k=wh(x); return k?W_r31stat9(Q(Math.pow(2,k)),[['each column is counted twice, in and out',Q(2*k)],['the count is squared',Q(k*k)],['the fit with none of them is left out',Q(Math.pow(2,k)-1)],['one fit is made for each column, and one with all',Q(k+1)]]):[]; },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
sd('31·stat9.counts','31·stat9','readings, groups and totals',()=>pick([pick([2,8,18,32,50]),pick([3,4,5,6,10]),pick([16,25,36,49,100]),pick([Q(1,2),Q(3,2),Q(2)])]));
//@st
const NI_r31stat9=v=>!!(v&&v.p>0&&v.q>=1&&nice(v)&&qf(v)<=999);
const V3_r31stat9=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!NI_r31stat9(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* misfit-ratio: a miss in centimetres measured in its own error bar */
T('31·stat9.bars','31·stat9','centimetres','plain numbers','the misfit-ratio technique',
  q=>{ if(qf(q.v)>5) return null; const s=pk([Q(1,10),Q(1,5),Q(1,2),Q(1,4)].filter(s=>{ const r=qd(q.v,s); return NI_r31stat9(r)&&r.q<=12&&V3_r31stat9(r,[[qm(q.v,s),''],[qd(q.v,qm(s,s)),''],[qm(r,r),''],[qd(s,q.v),'']]).length===3; })); return s?{s}:null; },
  p=>'that is how far a reading of a spring’s stretch misses the fitted line, and each reading is good to an error bar of '+qf(p.s)+' cm: find the miss measured in its own bars',
  (p,x)=>qd(x,p.s),
  (p,x)=>V3_r31stat9(qd(x,p.s),[[qm(x,p.s),'the miss is multiplied by the bar'],[qd(x,qm(p.s,p.s)),'the miss is divided by the bar squared'],[qm(qd(x,p.s),qd(x,p.s)),'the squared term of χ² is given, not the miss'],[qd(p.s,x),'the bar is divided by the miss']]));
//@src
S('31·stat9.s_miss','31·stat9','centimetres','a reading off its line',()=>{ const n=pk([Q(1,10),Q(1,5),Q(3,10),Q(2,5),Q(1,2)]), w=pk(WHO); return {v:n,story:w+' fits a line to a spring’s stretch at '+AT()+': one reading misses it by '+qf(n)+' cm.'}; });
