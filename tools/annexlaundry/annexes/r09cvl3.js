/* 9·cvl3 How Thick Must a Road Be? (civil engineering, rung 9). Techniques: standard-axle, cover, mix, deduction, load-number,
   roughness, sag, renewal, fence. Numbers only from the page: a standard axle about 8 tonnes, wear as the fourth power of the load
   ratio; the practice cover chart (bearing scores 3, 5, 10, 30 percent against 1, 3, 10, 30 million standard axles), 640 − 250 = 390;
   trial tar contents 4.5, 5.5, 5.0 averaged; a score is 100 less the corrected deduction (61 corrected to 38); load numbers 22 at
   40 t and 46 at 78 t; roughness 2.3 m over 1 km; a fence 35 of its heights upwind, hold as the height squared (2.5 times a 1.5 m
   fence's hold). Other planes (with easier steps), stretches, fences and holds are made-up cases.
   No new units. No link: the sag technique reads which layer is weak from the shape of a bowl, not from an amount; the renewal
   technique reads one age off the page's own curve of score against age; the traffic growth sum (1.03 to the 20th) is not exact
   at this rung, so the standard-axle link is the fourth power alone. */
//@nl
const W_r09cvl3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* standard-axle: an axle's load ratio to the standard to its wear count, the fourth power */
nl('9·cvl3.wear',{cite:'the standard-axle technique',mk:()=>({}),
  say:(p,x,nm)=>'an axle carries '+nm+' times the standard axle’s load of about 8 tonnes; give its wear count, in standard axles',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=5?Q(n*n*n*n):null; },
  w:x=>W_r09cvl3(Q(Math.pow(x.p,4)),[['the wear is taken to grow as the load',x],['the ratio is squared, not raised to the fourth power',Q(x.p*x.p)],['the ratio is multiplied by four',Q(4*x.p)],['the ratio is cubed',Q(x.p*x.p*x.p)]]),
  ln:(x,p,r)=>qs(x)+'⁴ = '+r});
/* cover: millions of standard axles to the cover a ground needs, read at its row and the next heavier column */
const COV_r09cvl3={rows:[[3,[620,700,790,880]],[5,[500,560,640,710]],[10,[360,400,460,510]],[30,[200,220,250,280]]],cols:[1,3,10,30]};
nl('9·cvl3.cover',{cite:'the cover technique',mk:()=>({i:pick([0,1,2,3])}),
  say:(p,x,nm)=>'a practice chart gives the cover a layer needs over it: for bearing score 3% it reads 620, 700, 790 and 880 mm at 1, 3, 10 and 30 million standard axles; for 5%, 500, 560, 640, 710; for 10%, 360, 400, 460, 510; for 30%, 200, 220, 250, 280. A road will carry '+nm+' million standard axles over ground of bearing score '+COV_r09cvl3.rows[p.i][0]+'%: give the cover it needs, in mm',
  f:(x,p)=>{ if(!qpos(x)||qlt(Q(30),x)) return null; const j=COV_r09cvl3.cols.findIndex(c=>!qlt(Q(c),x)); return Q(COV_r09cvl3.rows[p.i][1][j]); },
  w:(x,p)=>{ const j=COV_r09cvl3.cols.findIndex(c=>!qlt(Q(c),x)), R=COV_r09cvl3.rows; return W_r09cvl3(Q(R[p.i][1][j]),[['the lighter column is read',j>0&&!qe(x,Q(COV_r09cvl3.cols[j]))?Q(R[p.i][1][j-1]):null],['the row for stronger ground is read',p.i<3?Q(R[p.i+1][1][j]):null],['the row for weaker ground is read',p.i>0?Q(R[p.i-1][1][j]):null],['the column after the right one is read',j<3?Q(R[p.i][1][j+1]):null],['the column before the right one is read',j>0?Q(R[p.i][1][j-1]):null]]); },
  ln:(x,p,r)=>{ const j=COV_r09cvl3.cols.findIndex(c=>!qlt(Q(c),x)); return 'row '+COV_r09cvl3.rows[p.i][0]+'%, column '+COV_r09cvl3.cols[j]+' million (the first not below '+qs(x)+'): '+r+' mm'; }});
/* mix: the tar content chosen is the mean of the contents at top strength, top packing and target air */
nl('9·cvl3.mix',{cite:'the mix technique',mk:()=>({a:pick([Q(5),Q(11,2),Q(6)]),b:pick([Q(4),Q(9,2),Q(5)])}),
  say:(p,x,nm)=>'trial batches of a tar-and-stone mix are strongest at '+nm+' percent tar, packed tightest at '+qs(p.a)+' percent and at the target air share at '+qs(p.b)+' percent; give the tar content to choose before the checks, in percent',
  f:(x,p)=>qpos(x)&&qlt(Q(2),x)&&qlt(x,Q(9))?qd(qa(qa(x,p.a),p.b),Q(3)):null,
  w:(x,p)=>W_r09cvl3(qd(qa(qa(x,p.a),p.b),Q(3)),[['the content at the strongest trial is taken alone',x],['the air share’s content is left out of the mean',qd(qa(x,p.a),Q(2))],['the three contents are added and not divided',qa(qa(x,p.a),p.b)],['the strength and packing contents are averaged with the air’s counted twice',qd(qa(qa(x,p.a),qm(p.b,Q(2))),Q(4))]]),
  ln:(x,p,r)=>'('+qs(x)+' + '+qs(p.a)+' + '+qs(p.b)+') ÷ 3 = '+r});
/* deduction: a stretch scores 100 less its corrected deduction */
nl('9·cvl3.score',{cite:'the deduction technique',mk:()=>({}),
  say:(p,x,nm)=>'a stretch of road’s faults give a corrected total deduction of '+nm+', the overlap already allowed for; give the stretch’s score',
  f:x=>{ const n=wh(x); return n&&n<100?Q(100-n):null; },
  w:x=>W_r09cvl3(Q(100-x.p),[['the deduction is given as the score',x],['the deduction is added to 100',Q(100+x.p)],['the deduction is taken off twice',Q(100-2*x.p)],['the deduction is taken from 50, the middle of the scale',Q(50-x.p)]]),
  ln:(x,p,r)=>'100 − '+qs(x)+' = '+r});
/* load-number: a plane's mass to its load number, on the line through its empty and full points */
nl('9·cvl3.loadno',{cite:'the load-number technique',mk:()=>pick([{m0:40,n0:20,m1:80,n1:40},{m0:30,n0:15,m1:60,n1:27},{m0:50,n0:25,m1:110,n1:55},{m0:20,n0:10,m1:50,n1:22}]),
  say:(p,x,nm)=>'a plane’s load number is '+p.n0+' at its empty mass of '+p.m0+' tonnes and '+p.n1+' at its full mass of '+p.m1+' tonnes, and a line between the two in between; give its load number at '+nm+' tonnes',
  f:(x,p)=>qlt(Q(p.m0),x)&&qlt(x,Q(p.m1))?qa(Q(p.n0),qm(qa(x,Q(-p.m0)),Q(p.n1-p.n0,p.m1-p.m0))):null,
  w:(x,p)=>{ const s=Q(p.n1-p.n0,p.m1-p.m0); return W_r09cvl3(qa(Q(p.n0),qm(qa(x,Q(-p.m0)),s)),[['the mass is not counted from the empty mass',qa(Q(p.n0),qm(x,s))],['the empty load number is left off',qm(qa(x,Q(-p.m0)),s)],['the full load number is taken whatever the mass',Q(p.n1)],['the step is turned over',qa(Q(p.n0),qd(qa(x,Q(-p.m0)),s))]]); },
  ln:(x,p,r)=>p.n0+' + ('+qs(x)+' − '+p.m0+') × '+(p.n1-p.n0)+'/'+(p.m1-p.m0)+' = '+r});
/* fence: the snow as a multiple of a fence's hold to the height whose hold covers it, height × √(multiple) */
const rt_r09cvl3=a=>{ const s=n=>{ const r=Math.round(Math.sqrt(n)); return r*r===n?r:null; }, p=s(a.p), q=s(a.q); return p===null||q===null?null:Q(p,q); };
nl('9·cvl3.height',{cite:'the fence technique',mk:()=>pick([{h:Q(1),t:'1'},{h:Q(3,2),t:'1.5'},{h:Q(2),t:'2'}]),
  say:(p,x,nm)=>'the snow the wind carries across each metre of a road in a season is '+nm+' times what a '+p.t+' m half-open fence holds, and a fence’s hold grows as the square of its height; give the height of fence that holds it all, in metres',
  f:(x,p)=>{ if(!qpos(x)||!qlt(Q(1),x)) return null; const r=rt_r09cvl3(x); return r?qm(p.h,r):null; },
  w:(x,p)=>W_r09cvl3(qm(p.h,rt_r09cvl3(x)),[['the hold is taken to grow as the height',qm(p.h,x)],['the multiple is halved, not rooted',qm(p.h,qd(x,Q(2)))],['the root is added to the height, not multiplied',qa(p.h,rt_r09cvl3(x))],['the multiple is squared, not rooted',qm(p.h,qm(x,x))]]),
  ln:(x,p,r)=>p.t+' × √'+qs(x)+' = '+r});
sd('9·cvl3.counts','9·cvl3','load ratios, millions of axles, masses and deductions',()=>pick([pick([2,3,4,5]),pick([1,2,3,5,8,10,20,30]),pick([4,9,16,25,Q(9,4),Q(25,4),Q(25,9)]),pick([45,50,60,66,70,90,100]),pick([20,38,45,61]),pick([Q(9,2),Q(5),Q(11,2)])]));
//@st
const F_r09cvl3=a=>a.p/a.q, qsub_r09cvl3=(a,b)=>qa(a,qn(b));
const V_r09cvl3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r09cvl3(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* cover: the whole cover over the ground less the cover the layer on it needs is that layer's thickness */
T('9·cvl3.layer','9·cvl3','millimetres','millimetres','the cover technique',
  (q,c)=>{ const k=pk([200,220,250,280,360,400].filter(k=>F_r09cvl3(q.v)>=k+50&&F_r09cvl3(q.v)<=1500)); return k?{k}:null; },
  p=>'that is the whole cover a road needs over its ground, read from a cover chart; the coarse stone laid on the ground has a bearing score that calls for '+p.k+' mm over it: find the thickness of the coarse stone, in millimetres',
  (p,x)=>qsub_r09cvl3(x,Q(p.k)),
  (p,x)=>V_r09cvl3(qsub_r09cvl3(x,Q(p.k)),[[Q(p.k),'the cover over the stone is taken as its thickness'],[x,'the whole cover is taken as the stone'],[qa(x,Q(p.k)),'the two covers are added']]),{par:1});
/* roughness: the standard car's total up-and-down travel over a length of road to metres a kilometre */
T('9·cvl3.rough','9·cvl3','metres','metres per kilometre','the roughness technique',
  q=>{ const L=pk([2,4,5,10,20,50,100].filter(L=>nice(qd(q.v,Q(L)))&&F_r09cvl3(q.v)/L>=1/2&&F_r09cvl3(q.v)/L<=20)); return L?{L}:null; },
  p=>'that is the standard car’s body’s up-and-down travel against its wheel, every move added whatever its direction, over '+p.L+' kilometres of road at the set speed: find the roughness score, in metres per kilometre',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r09cvl3(qd(x,Q(p.L)),[[qm(x,Q(p.L)),'the travel is multiplied by the length'],[x,'the length is left out'],[qd(x,Q(2*p.L)),'only the moves up are counted']]));
/* fence: a fence's height to its setback upwind of the road, 35 heights */
T('9·cvl3.setback','9·cvl3','metres','metres','the fence technique',
  q=>nice(qm(q.v,Q(35)))&&F_r09cvl3(q.v)<=6?{}:null,
  ()=>'that is the height of a half-open snow fence, which is set about 35 of its own heights upwind of the road so that its drift ends before the road: find the setback, in metres',
  (p,x)=>qm(x,Q(35)),
  (p,x)=>V_r09cvl3(qm(x,Q(35)),[[Q(35),'the heights are taken as metres'],[qa(x,Q(35)),'35 is added to the height'],[qm(x,Q(35,2)),'the setback is taken to the middle of the drift'],[qd(Q(35),x),'35 is divided by the height']]));
//@src
S('9·cvl3.s_fence','9·cvl3','metres','a snow fence',()=>{ const n=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(5,2),'2.5'],[Q(3),'3']]), w=pk(WHO); return {v:n[0],story:w+' stands a half-open snow fence on the grassland near '+AT()+': it is '+n[1]+' m high.'}; });
S('9·cvl3.s_ride','9·cvl3','metres','a roughness survey',()=>{ const n=pk([4,5,6,8,10,12]), w=pk(WHO); return {v:Q(n),story:w+' runs a survey van’s heights near '+AT()+' through the standard car: its body travels '+n+' metres up and down in all.'}; });
