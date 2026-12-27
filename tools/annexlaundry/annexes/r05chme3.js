/* 5·chme3 What Does a Plant Drawing Tell You? (chemical engineering, rung 5: fractions as Q values).
   Techniques: line-number, loop, layout, stage. Numbers only from the page: the bund holds 110% of the largest tank (400 m³, 440 m³ to
   hold), floor 20 m by 25 m less 60 m² under the other tanks, 440 m² free, a wall 1 m high; estimate ranges −30% to +50% at first idea,
   −15% to +20% at front-end design, −5% to +10% at detailed design (100 gives 70 to 150, 85 to 120, 95 to 110).
   Other bund floors are stated cases.
   No link: the line-number technique reads labels (size, service, own number, class) and the loop technique traces signals and fail
   positions; neither works an amount, and the line's own number is a name, not a count. */
//@nl
const F_r05chme3=a=>a.p/a.q;
const W_r05chme3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* stage: an estimate to the lowest or highest final cost its stage's range allows */
const ST_r05chme3=[['first idea',30,50],['front-end design',15,20],['detailed design',5,10]];
nl('5·chme3.range',{cite:'the stage technique',mk:()=>({s:pick([0,1,2]),hi:pick([true,false])}),
  say:(p,x,nm)=>{ const [n,lo,hi]=ST_r05chme3[p.s]; return 'a plant’s cost is estimated at '+nm+' million at the '+n+' stage, whose range is −'+lo+'% to +'+hi+'%; give the '+(p.hi?'highest':'lowest')+' final cost the range allows, in millions'; },
  f:(x,p)=>{ if(!qpos(x)||F_r05chme3(x)>600) return null; const [n,lo,hi]=ST_r05chme3[p.s]; return qm(x,Q(p.hi?100+hi:100-lo,100)); },
  w:(x,p)=>{ const [n,lo,hi]=ST_r05chme3[p.s], o=ST_r05chme3[(p.s+1)%3];
    return W_r05chme3(qm(x,Q(p.hi?100+hi:100-lo,100)),[['only the change is given, not the cost',qm(x,Q(p.hi?hi:lo,100))],['the other end of the range is used',qm(x,Q(p.hi?100-lo:100+hi,100))],['the '+o[0]+' range is used',qm(x,Q(p.hi?100+o[2]:100-o[1],100))],['the per cent is taken the wrong way',qm(x,Q(p.hi?100-hi:100+lo,100))]]); },
  ln:(x,p,r)=>{ const [n,lo,hi]=ST_r05chme3[p.s]; return qs(x)+' × '+(p.hi?(100+hi):(100-lo))+'/100 = '+r; }});
sd('5·chme3.estimates','5·chme3','estimates in millions',()=>pick([10,20,40,60,80,100,120,200]));
//@st
const V_r05chme3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* layout: cubic metres in the largest tank to the cubic metres its bund must hold, 110% */
T('5·chme3.hold','5·chme3','cubic metres','cubic metres','the layout technique',
  q=>{ const v=qm(q.v,Q(11,10)); return nice(v)&&qf(q.v)<=20000?{}:null; },
  ()=>'that is the volume of the largest tank standing in a bund, the low walled basin that holds a spill, and the bund must hold 110% of the largest tank: find the volume it must hold in cubic metres',
  (p,x)=>qm(x,Q(11,10)),
  (p,x)=>V_r05chme3(qm(x,Q(11,10)),[[x,'the bund is made as big as the largest tank'],[qm(x,Q(1,10)),'only the extra tenth is counted'],[qm(x,Q(10,11)),'the tank is divided by 1.1'],[qm(x,Q(11,100)),'110% is read as 11 in 100']]));
/* layout: cubic metres to be held to the height of the bund wall, over the free floor */
T('5·chme3.wall','5·chme3','cubic metres','metres','the layout technique',
  q=>{ const c=pk([[20,25,60],[20,30,100],[15,20,50],[10,20,40],[20,20,50]].filter(([L,W,o])=>{ const v=qd(q.v,Q(L*W-o)); return nice(v)&&qf(v)>=1/4&&qf(v)<=3; })); return c?{L:c[0],W:c[1],o:c[2]}:null; },
  p=>'that is the spill a bund must hold; its floor is '+p.L+' m by '+p.W+' m, and the other tanks standing in it take up '+p.o+' m² of that floor, which a spill cannot fill: find the height of the wall in metres',
  (p,x)=>qd(x,Q(p.L*p.W-p.o)),
  (p,x)=>V_r05chme3(qd(x,Q(p.L*p.W-p.o)),[[qd(x,Q(p.L*p.W)),'the floor under the other tanks is not taken off'],[qd(x,Q(p.L*p.W+p.o)),'the floor under the other tanks is added'],[qd(x,Q(p.L+p.W)),'the sides are added instead of multiplied'],[qd(x,Q(2*(p.L+p.W))),'the length of the wall is used for the floor']]));
//@src
S('5·chme3.s_tank','5·chme3','cubic metres','the largest tank on a site',()=>{ const n=pk([100,200,300,400,500,800]), w=pk(WHO); return {v:Q(n),story:w+' reads the largest tank on a site plan at '+AT()+': it holds '+n+' cubic metres.'}; });
