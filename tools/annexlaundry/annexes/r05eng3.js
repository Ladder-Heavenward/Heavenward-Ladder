/* 5·eng3 How Is Wasted Energy Got Back? (design methods, rung 5: fractions of 5c, percents of 5h, powers of 4g).
   Techniques: balance, recover (flash pot; opposite-way flow), cascade, braking-return.
   Numbers only from the page: the heater's books (in 54,000 kJ an hour; water 2/3, flue 4/15, skin 1/30, kept 1/30); the flash pot's
   share 3/10; equal flows, drain 80 °C and feed 10 °C, the same way they meet in the middle; a still where a kilogram of steam boils
   about a kilogram and each chamber hands on 9/10; braking 6/10 into the store and 8/10 back out, 300 kJ of motion.
   Teaching cases, said as cases: a chamber handing on 1/2; a store keeping 3/4 going in and giving 4/5 coming out. */
//@nl
/* cascade: the kilograms boiled from each kilogram of steam, by the number of chambers, each handing on a share */
nl('5·eng3.stages',{cite:'the cascade technique',mk:()=>({r:pick([Q(1,2),Q(9,10)])}),
  say:(p,x,nm)=>'a still has '+nm+' chambers; a kilogram of steam boils about a kilogram in the first, and each chamber hands on '+qs(p.r)+' of what it got to the next: give the kilograms boiled off from each kilogram of steam',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<1||n>(p.r.q===2?5:3)) return null; let t=Q(0), s=Q(1); for(let i=0;i<n;i++){ t=qa(t,s); s=qm(s,p.r); } return t; },
  w:(x,p)=>{ const n=wh(x); if(n===null||n<2) return []; return [['each chamber is taken to hand on all it got',Q(n)],['the shares are added, not multiplied, so every later chamber adds '+qs(p.r),qa(Q(1),qm(Q(n-1),p.r))],['only the last chamber is counted',qpow(p.r,n-1)]]; },
  ln:(x,p,r)=>'1 + '+qs(p.r)+(wh(x)>2?' + ('+qs(p.r)+')²':'')+(wh(x)>3?' + … to ('+qs(p.r)+')^'+(wh(x)-1):'')+' = '+r});
/* braking-return: the share of a stop that pays the next start is the product of the shares along the chain */
nl('5·eng3.chain',{cite:'the braking-return technique',mk:()=>({o:pick([Q(8,10),Q(2,3)])}),
  say:(p,x,nm)=>'a store keeps '+nm+' of a stop’s motion going in and gives back '+qs(p.o)+' of what it holds coming out; give the share of the stop that pays the next start',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.o):null,
  w:(x,p)=>[['the shares are added, not multiplied',qa(x,p.o)],['the share lost coming out is forgotten',x],['the two shares lost are multiplied instead of the two kept',qm(qsub(Q(1),x),qsub(Q(1),p.o))]],
  ln:(x,p,r)=>qs(x)+' × '+qs(p.o)+' = '+r});
sd('5·eng3.seed','5·eng3','chambers in a still, and shares kept',()=>pick([2,3,4,Q(6,10),Q(3,4),Q(1,2),Q(9,10)]));
//@st
/* balance: heat brought in over a stretch to what leaves unused, from the books' shares */
T('5·eng3.waste','5·eng3','kilojoules of heat','kilojoules of waste heat','the balance technique',
  q=>{ const v=qm(q.v,Q(3,10)); return nice(v)?{}:null; },
  ()=>'that is the heat a water heater’s gas brings in over one hour; on its books the warm water carries off 2/3 of it and 1/30 stays in the tank, and in equals out plus kept: find what leaves unused, up the flue and off the skin',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>[[qd(x,Q(3)),'the part kept in the tank is forgotten'],[qm(x,Q(2,3)),'the share that reaches the water is given'],[qm(x,Q(11,30)),'the part kept is counted as leaving too']]);
/* recover: the flash pot returns 3/10 of what a drain would throw away */
T('5·eng3.flash','5·eng3','kilojoules of waste heat','kilojoules','the recover technique',
  q=>nice(qm(q.v,Q(3,10)))?{}:null,
  ()=>'that is the heat a boiler’s hot drain would throw away; let down into a flash pot, 3/10 of it comes off as vapour that warms the cold feed coming in: find the heat sent back',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>[[qm(x,Q(7,10)),'the part that still leaves is given'],[qd(x,Q(3,10)),'the drain is divided by the share instead of multiplied'],[x,'all of the drain is taken to come back']]);
/* recover: equal flows run the same way meet in the middle */
T('5·eng3.sameway','5·eng3','°C','°C','the recover technique',
  (q,c)=>q.v.q<=2&&qf(q.v)>10&&qf(q.v)<=100?{}:null,
  ()=>'that is the temperature of a drain run past a feed pipe the same way, with equal flows, the feed coming in at 10 °C; what the drain loses the feed gains, degree for degree, so the two meet in the middle: find what the feed leaves at',
  (p,x)=>qd(qa(x,Q(10)),Q(2)),
  (p,x)=>[[qa(x,qn(Q(10))),'the degrees between the two are given, not where they meet'],[qd(x,Q(2)),'the feed’s 10 °C is left out'],[qd(qa(x,qn(Q(10))),Q(2)),'the degrees passed across are given, not the feed’s temperature']]);
/* cascade: kilograms of steam to kilograms boiled off, n chambers each handing on a share */
T('5·eng3.still','5·eng3','kilograms','kilograms of water','the cascade technique',
  q=>{ const c=pk([[2,Q(9,10)],[3,Q(9,10)],[2,Q(1,2)],[3,Q(1,2)],[4,Q(1,2)]].filter(([n,r])=>{ let t=Q(0),s=Q(1); for(let i=0;i<n;i++){ t=qa(t,s); s=qm(s,r); } return nice(qm(q.v,t)); })); if(!c) return null; let t=Q(0),s=Q(1); for(let i=0;i<c[0];i++){ t=qa(t,s); s=qm(s,c[1]); } return {n:c[0],r:c[1],g:t}; },
  p=>'that is the steam fed to the first of '+p.n+' chambers of a still; a kilogram of steam boils about a kilogram of water, and each chamber hands on '+qs(p.r)+' of what it got to the next, kept at lower pressure: find the water boiled off in all',
  (p,x)=>qm(x,p.g),
  (p,x)=>[[qm(x,Q(p.n)),'each chamber is taken to hand on all it got'],[qm(x,qa(Q(1),qm(Q(p.n-1),p.r))),'the shares are added, not multiplied, so every later chamber adds the same'],[x,'only the first chamber is counted']]);
/* braking-return: the motion of a stop to what pays the next start, the product of the shares */
T('5·eng3.brake','5·eng3','kilojoules','kilojoules of work','the braking-return technique',
  q=>{ const c=pk([[Q(6,10),Q(8,10)],[Q(3,4),Q(4,5)]].filter(([a,b])=>nice(qm(q.v,qm(a,b))))); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the energy of a van’s motion as it brakes; a store keeps '+qs(p.a)+' of it going in and gives back '+qs(p.b)+' of what it holds coming out: find what pays the next start',
  (p,x)=>qm(x,qm(p.a,p.b)),
  (p,x)=>[[qm(x,qa(p.a,p.b)),'the shares are added, not multiplied'],[qm(x,p.a),'the loss coming out is forgotten'],[qm(x,qa(Q(1),qn(qm(p.a,p.b)))),'what is lost is given, not what comes back']]);
//@src
S('5·eng3.s_gas','5·eng3','kilojoules of heat','gas burnt in a heater',()=>{ const n=pk([9000,18000,27000,36000,54000]), w=pk(WHO); return {v:Q(n),story:w+'’s water heater at '+AT()+' burns gas that brings in '+n.toLocaleString('en-US')+' kilojoules of heat in an hour.'}; });
S('5·eng3.s_drain','5·eng3','°C','a hot drain',()=>{ const n=pk([50,60,70,80,90]), w=pk(WHO); return {v:Q(n),story:'The hot drain from the boiler in '+w+'’s workshop at '+AT()+' leaves its flash pot at '+n+' °C.'}; });
//@rg
/* cascade bars: the running total boiled off from each kilogram of steam, chamber by chamber */
K({id:'5·eng3.cascade',step:'5·eng3',title:'what each chamber adds',make(){
  const R=pk([[1,2],[1,3]]), [a,b]=R, k=pk([2,3,4]);
  const F=(p,q)=>{ const g=(x,y)=>y?g(y,x%y):x, d=g(p,q); return q/d===1?String(p/d):(p/d)+'/'+(q/d); };
  /* totals as fractions: after n chambers, sum of (a/b)^i for i < n, over b^(n-1) */
  const tot=n=>{ let num=0, den=Math.pow(b,n-1); for(let i=0;i<n;i++) num+=Math.pow(a,i)*Math.pow(b,n-1-i); return [num,den]; };
  const bins=[1,2,3,4,5].map(n=>{ const [p,q]=tot(n); return [n-0.4,n+0.4,p/q]; });
  const [rp,rq]=tot(k), right=F(rp,rq), [lp,lq]=[Math.pow(a,k-1),Math.pow(b,k-1)], [np,nq]=tot(k+1);
  const o=four(right,[String(k),F(lp,lq),F(np,nq),F(b+(k-1)*a,b)]); if(!o) return null;
  return card(this,{ix:a+'/'+b+':'+k,fig:plot({x:[0,6],y:[0,2],sx:1,sy:0.5,xl:'chambers',yl:'kilograms boiled a kilogram of steam',parts:[{t:'bars',bins}]},'the kilograms boiled off from each kilogram of steam, against the number of chambers'),
    ask:'In this still each chamber hands on '+F(a,b)+' of what it got. The bars give the kilograms boiled off in all, from each kilogram of steam, for 1 to 5 chambers. How much is boiled off with '+k+' chambers?',right,opts:o,
    why:'Cascade technique: the uses add, each smaller than the last by the share, so '+k+' chambers give 1'+(k>1?' + '+F(a,b):'')+(k>2?' + '+F(a*a,b*b):'')+(k>3?' + '+F(a*a*a,b*b*b):'')+' = '+right+'. '+k+' would mean each chamber handed on all it got; '+F(lp,lq)+' is what chamber number '+k+' adds alone. The bars climb fast at first and then slowly.'}); }});
