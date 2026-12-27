/* 8·chme7 How Does a Spinning Cone or a Screen Sort Particles by Size? (chemical engineering, rung 8). Techniques: sieve-test,
   screening, cone, closed-loop. Numbers only from the page: a 500 g sample, 55% passing 106 µm and 75% passing 150 µm, read by a
   straight line between the two sieves; screen fed 30% undersize, catch share 90%; the fling is speed squared over radius against
   gravity’s 10 (radii 0.25 and 0.05 m); cones’ feed 30%, top 70%, tip 15% finer than 75 µm, loop ratio (top − feed) ÷ (feed − tip).
   Other samples, shares, radii and catch shares are made-up cases. All techniques linked. */
//@nl
const W_r08chme7=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sieve-test: a share passing between 55% at 106 µm and 75% at 150 µm to its size, by a straight line */
nl('8·chme7.read',{cite:'the sieve-test technique',mk:()=>{ const c=pick([[106,150,55,75],[106,150,30,50],[106,150,10,30],[150,212,60,80],[75,106,20,40],[150,212,40,60],[75,106,1,32],[106,150,6,50],[150,212,10,72]]); return {a:c[0],b:c[1],pa:c[2],pb:c[3]}; },
  say:(p,x,nm)=>'a passing curve has '+p.pa+'% of a sample passing a '+p.a+' µm sieve and '+p.pb+'% passing a '+p.b+' µm sieve; read by a straight line between the two, give the size in µm that '+nm+' per cent passes',
  f:(x,p)=>qlt(Q(p.pa),x)&&qlt(x,Q(p.pb))?qa(Q(p.a),qm(qsub(x,Q(p.pa)),Q(p.b-p.a,p.pb-p.pa))):null,
  w:(x,p)=>{ const s=qm(qsub(x,Q(p.pa)),Q(p.b-p.a,p.pb-p.pa)), r=qa(Q(p.a),s); return W_r08chme7(r,[['the size is read off the nearest sieve',qlt(x,Q((p.pa+p.pb)/2))?Q(p.a):Q(p.b)],['the step is taken back from the wrong sieve',qsub(Q(p.b),s)],['the smaller sieve’s '+p.a+' µm is left off',s],['the step is taken from the larger sieve',qa(Q(p.b),s)]]); },
  ln:(x,p,r)=>p.a+' + ('+qs(x)+' − '+p.pa+') ÷ ('+p.pb+' − '+p.pa+') × ('+p.b+' − '+p.a+') = '+r});
/* cone: the fling, speed squared over radius, in times gravity's 10 */
nl('8·chme7.fling',{cite:'the cone technique',mk:()=>({r:pick([Q(1,4),Q(1,20),Q(1,10),Q(1,2)])}),
  say:(p,x,nm)=>'slurry whirls at '+nm+' metres a second round a spinning cone '+qs(p.r)+' m in radius; the fling outward is the speed squared over the radius, compared with gravity’s 10: give the fling in times gravity',
  f:(x,p)=>qpos(x)&&qlt(x,Q(40))?qd(qm(x,x),qm(p.r,Q(10))):null,
  w:(x,p)=>W_r08chme7(qd(qm(x,x),qm(p.r,Q(10))),[['the speed is not squared',qd(x,qm(p.r,Q(10)))],['gravity’s 10 is left out',qd(qm(x,x),p.r)],['the radius is multiplied, not divided',qd(qm(qm(x,x),p.r),Q(10))],['the radius and gravity are both left out',qm(x,x)]]),
  ln:(x,p,r)=>qs(x)+'² ÷ '+qs(p.r)+' ÷ 10 = '+r});
/* closed-loop: the cones' feed share to the loop ratio, (top − feed) ÷ (feed − tip) */
nl('8·chme7.loop',{cite:'the closed-loop technique',mk:()=>pick([{o:70,u:15},{o:75,u:15},{o:70,u:20},{o:80,u:20},{o:40,u:5},{o:50,u:10},{o:30,u:2}]),
  say:(p,x,nm)=>'a mill runs in a loop with spinning cones; the cones’ top stream is '+p.o+'% finer than 75 µm, the tip stream '+p.u+'%, and the cones’ feed '+nm+' per cent; give the loop ratio, the tip stream sent back over the new feed',
  f:(x,p)=>qlt(Q(p.u),x)&&qlt(x,Q(p.o))?qd(qsub(Q(p.o),x),qsub(x,Q(p.u))):null,
  w:(x,p)=>{ const a=qsub(Q(p.o),x), b=qsub(x,Q(p.u)); return W_r08chme7(qd(a,b),[['the ratio is turned upside down',qd(b,a)],['the flow through the mill is given, one more than the ratio',qa(qd(a,b),Q(1))],['the top less the tip is put below',qd(a,Q(p.o-p.u))],['the top’s share less the feed’s is given, not divided',a]]); },
  ln:(x,p,r)=>'('+p.o+' − '+qs(x)+') ÷ ('+qs(x)+' − '+p.u+') = '+r});
sd('8·chme7.shares','8·chme7','shares finer, in per cent, and cone speeds',()=>pick([pick([25,30,35,40,45]),pick([60,65,70,58,62,57,68]),pick([60,65,70,58,62,57,68]),pick([2,3,4,5,6])]));
//@st
const qsub_r08chme7=(a,b)=>qa(a,qn(b)), F_r08chme7=a=>a.p/a.q, qlt_r08chme7=(a,b)=>a.p*b.q<b.p*a.q;
const V_r08chme7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q>12||F_r08chme7(v)>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* sieve-test: grams passing a sieve to the per cent of the sample passing */
T('8·chme7.pass','8·chme7','grams','percent','the sieve-test technique',
  q=>{ const S=pk([200,250,500,1000].filter(S=>qlt_r08chme7(q.v,Q(S))&&nice(qm(q.v,Q(100,S))))); return S?{S}:null; },
  p=>'that is the mass that passes one sieve of a stack, from a dried sample of '+p.S.toLocaleString('en-US')+' grams shaken through it; the share passing is that mass over the sample’s: find it in per cent',
  (p,x)=>qm(x,Q(100,p.S)),
  (p,x)=>V_r08chme7(qm(x,Q(100,p.S)),[[qsub_r08chme7(Q(100),qm(x,Q(100,p.S))),'the share held back is given, not the share passing'],[qd(Q(100*p.S),x),'the sample is put over the mass passing'],[qm(x,Q(1,p.S)),'the share is left as a fraction, not turned into per cent'],[qm(x,Q(10,p.S)),'the share is multiplied by 10, not 100']]));
/* screening: tonnes fed to a screen in an hour to the tonnes of undersize it passes */
T('8·chme7.screen','8·chme7','tonnes','tonnes','the screening technique',
  q=>{ const c=pk([[30,90],[20,90],[40,75],[30,80],[50,80]].filter(([u,c])=>{ const v=qm(q.v,Q(u*c,10000)); return nice(v)&&F_r08chme7(q.v)<=10000; })); return c?{u:c[0],c:c[1]}:null; },
  p=>'that is the crushed stone fed to a shaking screen in an hour, '+p.u+'% of it smaller than the openings; the screen’s catch share, the undersize passed over the undersize fed, is '+p.c+'%: find the tonnes of undersize it passes in that hour',
  (p,x)=>qm(x,Q(p.u*p.c,10000)),
  (p,x)=>V_r08chme7(qm(x,Q(p.u*p.c,10000)),[[qm(x,Q(p.u,100)),'every bit of the undersize is taken to pass'],[qm(x,Q(p.c,100)),'the catch share is taken of the whole feed'],[qm(x,Q(p.u*(100-p.c),10000)),'the fines that ride over are given, not those that pass']]));
/* closed-loop: tonnes of new ore an hour to the tonnes sent back round the loop, times the loop ratio */
T('8·chme7.recycle','8·chme7','tonnes','tonnes','the closed-loop technique',
  q=>{ const c=pk([[30,70,15],[35,75,15],[30,75,15],[40,70,20]].filter(([f,o,u])=>{ const v=qm(q.v,Q(o-f,f-u)); return nice(v)&&F_r08chme7(v)<=30000; })); return c?{f:c[0],o:c[1],u:c[2]}:null; },
  p=>'that is the new ore fed each hour to a mill in a loop with spinning cones, the cones’ top stream the product and their tip stream sent back; samples are '+p.f+'% finer than 75 µm in the cones’ feed, '+p.o+'% in the top stream and '+p.u+'% in the tip, and the loop ratio is the top’s share less the feed’s over the feed’s less the tip’s: find the tonnes sent back in that hour',
  (p,x)=>qm(x,Q(p.o-p.f,p.f-p.u)),
  (p,x)=>V_r08chme7(qm(x,Q(p.o-p.f,p.f-p.u)),[[qm(x,Q(p.f-p.u,p.o-p.f)),'the loop ratio is turned upside down'],[qm(x,Q(p.o-p.u,p.f-p.u)),'the flow through the mill, new feed and returned together, is given'],[qm(x,Q(p.o-p.f,p.o-p.u)),'the top less the tip is put below']]));
//@src
S('8·chme7.s_ore','8·chme7','tonnes','new ore for a grinding loop',()=>{ const n=pk([60,90,120,150,200,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the new ore fed to a grinding loop at '+AT()+': '+n+' tonnes in an hour.'}; });
S('8·chme7.s_stone','8·chme7','tonnes','crushed stone for a screen',()=>{ const n=pk([100,200,250,400,500]), w=pk(WHO); return {v:Q(n),story:w+' weighs the crushed stone sent to a shaking screen at '+AT()+': '+n+' tonnes in an hour.'}; });
