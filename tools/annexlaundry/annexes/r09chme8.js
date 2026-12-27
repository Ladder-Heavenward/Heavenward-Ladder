/* 9·chme8 How Many Stages Does a Countercurrent Extraction Need? (chemical engineering). Techniques: countercurrent-stage, triangle,
   contactor, spinning-contactor, two-water. Numbers only from the page: holding ratio 2 at equal flows, E = 2; share left
   1/(1 + E + … + Eⁿ), 1/15 for three stages, against 27/125 for three fresh washes and 1/3 for one; 100 kg of feed at 30% product with
   50 kg of solvent gives 0.20; settlers at about 4 m³ an hour on each m², 900 m³ an hour on 225 m²; a spinner at about 870 times
   gravity settles in about 1 s what a box settles in 15 minutes. Other ratios, stage counts, pairing-line shares and pulls are cases.
   No link: two-water (its holding ratios are found by trials and the page gives no amount to work). */
//@nl
const W3_r09chme8=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const SUM_r09chme8=(E,n)=>{ let s=Q(0); for(let i=0;i<=n;i++) s=qa(s,qpow(E,i)); return s; };
/* countercurrent-stage: the extraction factor, holding ratio times solvent flow over water flow */
nl('9·chme8.factor',{cite:'the countercurrent-stage technique',mk:()=>({r:pick([Q(2),Q(1,2),Q(3,2),Q(2,3),Q(3)])}),
  say:(p,x,nm)=>'a product settles between a solvent and water with holding ratio '+nm+', and the solvent runs at '+qs(p.r)+' times the water’s flow; give the extraction factor',
  f:(x,p)=>qpos(x)?qm(x,p.r):null,
  w:(x,p)=>W3_r09chme8(qm(x,p.r),[['the flows are taken the wrong way up, water over solvent',qd(x,p.r)],['the flows are left out',x],['the holding ratio is left out',p.r],['the ratio and the flows are added',qa(x,p.r)]]),
  ln:(x,p,r)=>'E = '+qs(x)+' × '+qs(p.r)+' = '+r});
/* countercurrent-stage: the sum 1 + E + … + Eⁿ whose inverse is the share left after n stages */
nl('9·chme8.sum',{cite:'the countercurrent-stage technique',mk:()=>({E:pick([Q(2),Q(3),Q(3,2),Q(1,2)])}),
  say:(p,x,nm)=>'water passes '+nm+' ideal stages against a solvent with extraction factor '+qs(p.E)+', and the share left in it is one over 1 + E + … up to E to the power of the stages; give that sum',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=8?SUM_r09chme8(p.E,n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r09chme8(SUM_r09chme8(p.E,n),[['only the last stage’s term is kept',qpow(p.E,n)],['every stage is taken to add the same E',qa(Q(1),qm(Q(n),p.E))],['the sum stops one term short',SUM_r09chme8(p.E,n-1)],['the 1 for the water leaving is left out',qsub(SUM_r09chme8(p.E,n),Q(1))]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let i=0;i<=n;i++) t.push(qs(qpow(p.E,i))); return t.join(' + ')+' = '+r; }});
/* triangle: the product's share of a mix, a weighted mean by mass, in percent */
nl('9·chme8.mix',{cite:'the triangle technique',mk:()=>({F:pick([10,20,50,100]),s:pick([20,30,40])}),
  say:(p,x,nm)=>p.F+' kg of feed, '+p.s+'% product and the rest water, is mixed with '+nm+' kg of pure solvent; give the product’s share of the mix, in percent, which places the mix on the triangle',
  f:(x,p)=>qpos(x)?qd(Q(p.s*p.F),qa(Q(p.F),x)):null,
  w:(x,p)=>W3_r09chme8(qd(Q(p.s*p.F),qa(Q(p.F),x)),[['the feed’s share is kept, the solvent ignored',Q(p.s)],['the solvent’s share of the mix is given',qd(qm(x,Q(100)),qa(Q(p.F),x))],['the product is set over the solvent alone',qd(Q(p.s*p.F),x)],['the mix is put halfway between feed and solvent',Q(p.s,2)]]),
  ln:(x,p,r)=>p.s+' × '+p.F+' ÷ ('+p.F+' + '+qs(x)+') = '+r});
sd('9·chme8.cases','9·chme8','holding ratios, stage counts and solvent masses',()=>pick([2,3,4,5,Q(3,2),10,20,50,100,150]));
//@st
const V3_r09chme8=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUM2_r09chme8=(E,n)=>{ let s=Q(0), t=Q(1); for(let i=0;i<=n;i++){ s=qa(s,t); t=qm(t,E); } return s; };
/* countercurrent-stage: kilograms of product brought in to kilograms left in the water after n stages */
T('9·chme8.left','9·chme8','kilograms','kilograms','the countercurrent-stage technique',
  q=>{ const c=pk([[2,3],[2,2],[3,2],[2,4],[3,1]].filter(([E,n])=>nice(qd(q.v,SUM2_r09chme8(Q(E),n))))); return c?{E:c[0],n:c[1]}:null; },
  p=>'that is the product carried in by a waste water that passes '+p.n+' ideal '+(p.n===1?'stage':'stages')+' against a solvent, the extraction factor '+p.E+'; the share left in the water is one over 1 + E + … up to E to the power of the stages: find the product left in the water leaving, in kilograms',
  (p,x)=>qd(x,SUM2_r09chme8(Q(p.E),p.n)),
  (p,x)=>{ const w=Q(p.n,p.n+p.E); let f=x; for(let i=0;i<p.n;i++) f=qm(f,w); return V3_r09chme8(qd(x,SUM2_r09chme8(Q(p.E),p.n)),[[qd(x,Q(1+p.E)),'the stages are taken as one wash with all the solvent'],[f,'the solvent is taken as split into fresh washes, one a stage'],[qd(x,Q(Math.pow(p.E,p.n))),'only the last stage’s term is kept'],[qd(x,SUM2_r09chme8(Q(p.E),p.n-1)),'the sum stops one term short']]); });
/* triangle: kilograms of a mix that splits to kilograms of its water-rich layer, by weighted means run backwards */
T('9·chme8.lever','9·chme8','kilograms','kilograms','the triangle technique',
  q=>{ const c=pk([[5,35,65],[5,25,65],[10,40,70],[0,20,80],[10,30,90],[5,50,65]].filter(([a,m,b])=>nice(qm(q.v,Q(b-m,b-a))))); return c?{a:c[0],m:c[1],b:c[2]}:null; },
  p=>'that is a mix that settles into two layers along a pairing line: the extracting solvent’s share is '+p.a+'% in the water-rich layer, '+p.m+'% in the mix and '+p.b+'% in the solvent-rich layer, and the layers’ masses follow by weighted means run backwards: find the water-rich layer, in kilograms',
  (p,x)=>qm(x,Q(p.b-p.m,p.b-p.a)),
  (p,x)=>V3_r09chme8(qm(x,Q(p.b-p.m,p.b-p.a)),[[qm(x,Q(p.m-p.a,p.b-p.a)),'the near piece is set over the whole, not the far one'],[qd(x,Q(2)),'the mix is taken to split half and half'],[qm(x,Q(p.b-p.m,p.b)),'the far piece is measured from no solvent, not from the water-rich layer']]));
/* contactor: square metres of settler floor to the flow it takes in cubic metres an hour, r on each square metre */
SING['cubic metres an hour']='cubic metre an hour';
T('9·chme8.settler','9·chme8','square metres','cubic metres an hour','the contactor technique',
  q=>{ const r=pk([2,3,4,5].filter(r=>nice(qm(q.v,Q(r))))); return r&&qf(q.v)<=15000?{r}:null; },
  p=>'that is the floor of the settler of a mixing-settling stage, sized at a rule of about '+p.r+' cubic metres an hour on each square metre: find the flow of both layers it can take, in cubic metres an hour',
  (p,x)=>qm(x,Q(p.r)),
  (p,x)=>V3_r09chme8(qm(x,Q(p.r)),[[qd(x,Q(p.r)),'the floor is divided by the rule'],[qm(x,Q(2*p.r)),'the rule is counted once for each layer'],[qa(x,Q(p.r)),'the rule is added to the floor']]));
/* spinning-contactor: minutes to settle in a box to seconds in the spinner, settling time shrinking in proportion to the pull */
T('9·chme8.spin','9·chme8','minutes','seconds','the spinning-contactor technique',
  q=>{ const G=pk([300,600,900,1200].filter(G=>nice(qm(q.v,Q(60,G))))); return G&&qf(q.v)<=120?{G}:null; },
  p=>'that is how long two liquids take to settle in a box; a spinning contactor settles them under a pull of about '+p.G+' times gravity, and the settling time shrinks in proportion to the pull: find the time in the spinner, in seconds',
  (p,x)=>qm(x,Q(60,p.G)),
  (p,x)=>V3_r09chme8(qm(x,Q(60,p.G)),[[qd(x,Q(p.G)),'the minutes are not turned into seconds'],[qm(x,Q(60)),'the pull is left out'],[qm(x,Q(p.G,60)),'the seconds in a minute are divided, not multiplied']]));
//@src
S('9·chme8.s_flow','9·chme8','cubic metres an hour','a flow to a row of settlers',()=>{ const n=pk([100,200,400,600,900,1200]), w=pk(WHO); return {v:Q(n),story:w+' reads the flow of both layers to the settlers of an extraction plant at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres an hour.'}; });
S('9·chme8.s_jar','9·chme8','minutes','two liquids settling in a jar',()=>{ const n=pk([5,10,15,20,30]), w=pk(WHO); return {v:Q(n),story:w+' shakes a sample of two liquids in a jar at '+AT()+' and times them to settle: '+n+' minutes.'}; });
S('9·chme8.s_batch','9·chme8','kilograms','a batch for an extraction',()=>{ const n=pk([60,120,150,300,600,900]), w=pk(WHO); return {v:Q(n),story:w+' weighs a batch for an extraction at '+AT()+': '+n+' kilograms.'}; });
