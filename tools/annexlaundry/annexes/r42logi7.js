/* 42·logi7 What Other Tricks Work on a Set of Linear Limits? (logistics). Techniques: range, deepest-point, ratio, corner-step,
   smallest-routes, total-kept. Numbers only from the page: x + y ≤ 10, y ≥ 2, x − y ≤ 4 gives 0 ≤ x ≤ 7; u uppers and ℓ lowers make
   u · ℓ new limits; the yard x = 0, y = 0, 3x + 4y = 24 has deepest point radius 2; loads at most 3 and 4 earning 4x + 3y over
   2x + y + 1 hours, best 12/5 at (0, 4); the bowl (x − 3)² + (y − 2)² over x + y ≤ 4 steps 3/4 of the way to (4, 0); crates: fill,
   deliver, wash, scrap, buy, with scrap = buy and 5 − 3 = 2 free rates. Other week lengths, leads, yard shapes, caps and grid sizes
   are made-up cases said in the sentence.
   No link: the corner-step gap ∇f · (x − s) needs a whole plan and its uphill vector, not one amount; the whole plan put back by the
   range technique is the same pairing of bounds as the range itself. */
//@nl
const W_r42logi7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r42logi7=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* range: taking y out pairs every upper bound with every lower one; limits without y carry over */
const C_r42logi7lim=(u,p)=>[['the bounds are added, not paired',u+p.l+p.o],['the limits that do not hold y are forgotten',u*p.l],['the old limits on y are kept beside the new ones',u*p.l+u+p.l+p.o],['each upper is paired with one lower only',u+p.o]];
nl('42·logi7.limits',{cite:'the range technique',mk:()=>({l:pick([2,3,4,5,6]),o:pick([1,2,3])}),
  say:(p,x,nm)=>'a list of limits holds '+nm+' upper bounds on y, '+p.l+' lower bounds on y and '+p.o+(p.o===1?' limit that does':' limits that do')+' not hold y; give how many limits are left once y is taken out by the one-out technique',
  f:(x,p)=>{ const u=wh(x); if(u===null||u<1||u>40) return null; const r=G_r42logi7(Q(u*p.l+p.o)); return r&&W_r42logi7(r,C_r42logi7lim(u,p)).length===3?r:null; },
  w:(x,p)=>{ const u=wh(x); return W_r42logi7(Q(u*p.l+p.o),C_r42logi7lim(u,p)); },
  ln:(x,p,r)=>'u · ℓ + the rest = '+qs(x)+' · '+p.l+' + '+p.o+' = '+r});
/* ratio: loads of two kinds, at most 3 of the first and Y of the second, earning 4x + 3y over 2x + y + 1 hours: best at a corner */
const R_r42logi7=(Y,h)=>{ const v=[Q(0),Q(12,6+h),Q(12+3*Y,6+Y+h),Q(3*Y,Y+h)]; return v.reduce((a,b)=>b.p*a.q>a.p*b.q?b:a); };
const C_r42logi7rat=Y=>[['the ratio is read at the plan that earns most',Q(12+3*Y,7+Y)],['the hour of setting up is forgotten',R_r42logi7(Y,0)],['the ratio is turned upside down, hours over earnings',qi(R_r42logi7(Y,1))],['the ratio is read at the corner of the first kind only',Q(12,7)]];
nl('42·logi7.ratio',{cite:'the ratio technique',mk:()=>({}),
  say:(p,x,nm)=>'a week runs at most 3 loads of one kind and at most '+nm+' of another, earning 4x + 3y hundred and taking 2x + y hours plus 1 hour of setting up; give the most earnings, in hundreds, per hour',
  f:x=>{ const Y=wh(x); if(Y===null||Y<1||Y>11) return null; const r=G_r42logi7(R_r42logi7(Y,1)); return r&&W_r42logi7(r,C_r42logi7rat(Y)).length===3?r:null; },
  w:x=>W_r42logi7(R_r42logi7(wh(x),1),C_r42logi7rat(wh(x))),
  ln:(x,p,r)=>{ const Y=wh(x); return 'corners (3, 0): 12/7, (3, '+Y+'): '+qs(Q(12+3*Y,7+Y))+', (0, '+Y+'): '+qs(Q(3*Y,Y+1))+'; the best is '+r; }});
/* corner-step: from (0, 0) the bowl (x − a)² + (y − b)², a > b, points to the corner (S, 0); the best share of the way is a/S */
const C_r42logi7sh=(S,p)=>[['the step goes all the way to the corner',Q(1)],['the other target, b, is used',Q(p.b,S)],['the two targets are added',Q(p.a+p.b,S)],['the share left over, past the bowl’s low point, is given',Q(S-p.a,S)]];
nl('42·logi7.share',{cite:'the corner-step technique',mk:()=>pick([{a:2,b:1},{a:3,b:1},{a:3,b:2},{a:4,b:1},{a:4,b:3},{a:5,b:2}]),
  say:(p,x,nm)=>'a bowl (x − '+p.a+')² + (y − '+p.b+')² is made least over plans with x + y at most '+nm+' and x, y at least 0; from the plan (0, 0) the best corner for its uphill vector is the one with y at 0 and x at that bound; give the share of the way toward it that lowers the bowl most',
  f:(x,p)=>{ const S=wh(x); if(S===null||S<p.a||S>12) return null; const r=G_r42logi7(Q(p.a,S)); return r&&W_r42logi7(r,C_r42logi7sh(S,p)).length===3?r:null; },
  w:(x,p)=>W_r42logi7(Q(p.a,wh(x)),C_r42logi7sh(wh(x),p)),
  ln:(x,p,r)=>'f(γS, 0) = (γ · '+qs(x)+' − '+p.a+')² + '+p.b+'², least at γ = '+p.a+'/'+qs(x)+' = '+r});
/* smallest-routes: the free rates of a make-and-use grid are the processes less what the grid reaches */
nl('42·logi7.free',{cite:'the smallest-routes technique',mk:()=>({r:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a make-and-use grid has a column for each of '+nm+' processes, and what the grid reaches has dimension '+p.r+'; give how many process rates are free',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>p.r&&n<=60?Q(n-p.r):null; },
  w:(x,p)=>W_r42logi7(Q(wh(x)-p.r),[['every process rate is taken as free',x],['the dimension reached is given as the free rates',Q(p.r)],['the dimension is added, not taken off',Q(wh(x)+p.r)]]),
  ln:(x,p,r)=>'free rates = processes − reached = '+qs(x)+' − '+p.r+' = '+r});
/* total-kept: the weightings every column reads as 0 have dimension goods less what the grid reaches */
nl('42·logi7.kept',{cite:'the total-kept technique',mk:()=>({r:pick([1,2,3,4]),n:pick([5,6,8])}),
  say:(p,x,nm)=>'a make-and-use grid has a row for each of '+nm+' goods and '+p.n+' process columns, and what it reaches has dimension '+p.r+'; give the dimension of the weightings of the goods whose totals never change',
  f:(x,p)=>{ const g=wh(x); return g!==null&&g>p.r&&g<=60&&g-p.r!==p.n-p.r?Q(g-p.r):null; },
  w:(x,p)=>W_r42logi7(Q(wh(x)-p.r),[['the processes are used in place of the goods',Q(p.n-p.r)],['every good is taken to keep its own total',x],['the dimension reached is given',Q(p.r)]]),
  ln:(x,p,r)=>'kept totals = goods − reached = '+qs(x)+' − '+p.r+' = '+r});
sd('42·logi7.counts','42·logi7','counts of bounds, loads, days, processes and goods',()=>pick([2,3,4,5,6,7,8,9,10,12]));
//@st
const D_r42logi7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
const V_r42logi7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r42logi7(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* range: hours in a week to the most hours drafting can get, min(H − m, (H + d) ÷ 2) */
const F_r42logi7rg=(H,m,d)=>{ const a=Q(H-m), b=Q(H+d,2); return qf(a)<=qf(b)?[a,b]:[b,a]; };
const C_r42logi7rg=(H,m,d)=>{ const [r,o]=F_r42logi7rg(H,m,d); return [[Q(H),'each limit is read alone, so drafting may take the whole week'],[o,'only one pair of upper and lower bound is taken'],[Q(H-d,2),'the lead is taken off rather than added'],[Q(H-m-d),'both lower bounds are taken off at once']]; };
T('42·logi7.range','42·logi7','hours','hours','the range technique',
  (q,c)=>{ if(q.v.q!==1) return null; const H=q.v.p; if(H<4||H>80) return null; const cs=[]; [1,2,3].forEach(m=>[2,4,6].forEach(d=>{ const r=F_r42logi7rg(H,m,d)[0]; if(r.p>0&&D_r42logi7(r)&&V_r42logi7(r,C_r42logi7rg(H,m,d)).length===3) cs.push({m,d}); })); return pk(cs)||null; },
  p=>'that is the time a week for a project split between drafting and building a model; building needs at least '+p.m+' hours and drafting may run at most '+p.d+' hours ahead of building; take the building out by the one-out technique: find the most hours drafting can get',
  (p,x)=>F_r42logi7rg(x.p,p.m,p.d)[0],
  (p,x)=>V_r42logi7(F_r42logi7rg(x.p,p.m,p.d)[0],C_r42logi7rg(x.p,p.m,p.d)));
/* deepest-point: a right-triangle yard's fence along one wall to the radius of the largest round tank, r = ab ÷ (a + b + c) */
const Y_r42logi7=[[4,3,5],[3,4,5],[12,5,13],[5,12,13],[8,15,17],[15,8,17]];
const C_r42logi7dp=(x,s)=>{ const r=qm(x,Q(s[0]+s[1]-s[2],2*s[0])); return [[qm(r,Q(2)),'the two short sides less the slant are not halved'],[qm(x,Q(s[2],2*s[0])),'the circle through the corners is taken, half the slant'],[qm(r,Q(1,2)),'the yard’s area is shared over the whole fence, not half of it'],[qm(x,Q(s[1],2*s[0])),'the centre is put halfway along the other square fence']]; };
T('42·logi7.deep','42·logi7','metres','metres','the deepest-point technique',
  q=>{ const s=pk(Y_r42logi7.filter(s=>{ const r=qm(q.v,Q(s[0]+s[1]-s[2],2*s[0])); return D_r42logi7(r)&&qf(q.v)<=400&&V_r42logi7(r,C_r42logi7dp(q.v,s)).length===3; })); return s?{a:s[0],b:s[1],c:s[2]}:null; },
  p=>'that is the length of a yard’s fence along one straight wall; a second fence meets it square at the corner and a third closes the yard, so its sides go as '+p.a+' to '+p.b+' to '+p.c+' with the first along the wall; the largest round tank has its centre the same distance from all three fences, the best corner of a program with the radius as one more unknown: find that radius in metres',
  (p,x)=>qm(x,Q(p.a+p.b-p.c,2*p.a)),
  (p,x)=>V_r42logi7(qm(x,Q(p.a+p.b-p.c,2*p.a)),C_r42logi7dp(x,[p.a,p.b,p.c])));
/* smallest-routes: crates washed a week to crates filled a week, fill = wash + scrap since scrap = buy */
T('42·logi7.crates','42·logi7','crates','crates','the smallest-routes technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<6||q.v.p>90000) return null; const s=pk([2,3,5,10,20,50].filter(s=>s<q.v.p&&D_r42logi7(Q(q.v.p+s)))); return s?{s}:null; },
  p=>'that is the crates washed in a week at a depot running steadily, where '+p.s+' broken crates a week are scrapped and as many new ones bought; every filled crate is delivered and comes back dirty, so the week is the washing loop plus the buying route: find the crates filled a week',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r42logi7(qa(x,Q(p.s)),[[qa(x,Q(2*p.s)),'the crates bought and the crates scrapped are both added'],[qa(x,Q(-p.s)),'the scrapped crates are taken off the filling'],[x,'the buying route is forgotten'],[qm(x,Q(2)),'each crate is taken to be filled twice, once full and once dirty']]),{par:1});
//@src
S('42·logi7.s_week','42·logi7','hours','a week’s hours for a project',()=>{ const n=pk([8,10,12,15,20,24,30,40]), w=pk(WHO); return {v:Q(n),story:w+' sets aside time for a project at '+AT()+' this week: '+n+' hours.'}; });
S('42·logi7.s_crates','42·logi7','crates','crates washed at a depot',()=>{ const n=pk([40,60,120,200,300,500]), w=pk(WHO); return {v:Q(n),story:w+' counts the crates washed in a week at the depot at '+AT()+': '+n+' crates.'}; });
