/* 17·chme7 How Is Rubber Cured, Sheet Coated and Foam Blown? (chemical engineering, rung 17). Techniques: compounding, curing,
   cure-curve, calender, web-coating, bead-foam, liquid-foam. Numbers only from the page: a compound of 100 rubber, 50 black, 10 oil,
   5 aids and 3 curing parts, 168 in all; t₉₀ = scorch + ln 10 ÷ k, the time for the gap to the top to fall tenfold; cure time halving
   for each 10 °C hotter; sheet 2 m wide, 0.5 mm, 60 m a minute; a wet layer of 50 µm at 1100 kg/m³, solids 0.4, 150 m² a minute;
   beads of solid 1050 kg/m³ to foam of 20; liquids 200 kg a minute to foam of 25 kg/m³, a block 2 m by 1 m. Other recipes,
   densities, shares and widths are cases.
   No link: the curing technique (bridging chains) is qualitative; the gas law's 293/373 and 423/293 do not come out clean. */
//@nl
const W_r17chme7=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* compounding: parts per hundred of rubber to kilograms, by the rubber in the batch */
nl('17·chme7.phr',{cite:'the compounding technique',mk:()=>({R:pick([100,150,200,250,50])}),
  say:(p,x,nm)=>'a rubber compound is mixed with '+nm+' parts of carbon black per hundred parts of rubber, and the batch holds '+p.R+' kg of rubber: give the black to weigh out, in kilograms',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(150))?qm(x,Q(p.R,100)):null,
  w:(x,p)=>W_r17chme7(qm(x,Q(p.R,100)),[['the parts are taken as kilograms whatever the batch',x],['the parts are counted per hundred of the whole compound, not of the rubber, with 168 parts in all',qm(x,Q(p.R,168))],['the rubber is divided by the parts',qd(Q(p.R),x)],['the parts are taken per ten of rubber',qm(x,Q(p.R,10))]]),
  ln:(x,p,r)=>qs(x)+' × '+p.R+' ÷ 100 = '+r});
/* cure-curve: after the scorch delay the gap to the top falls tenfold in ln 10 ÷ k; nine tenths of the climb is one tenfold */
nl('17·chme7.t90',{cite:'the cure-curve technique',mk:()=>({s:pick([1,2,3,Q(3,2)]),n:pick([1,1,2,3])}),
  say:(p,x,nm)=>'after a scorch delay of '+qs(Q(p.s))+' minute'+(qe(Q(p.s),Q(1))?'':'s')+', the gap between a compound’s stiffness and its top takes '+nm+' minutes for each tenfold fall; give the time from the start to '+(p.n===1?'nine tenths':p.n===2?'99 hundredths':'999 thousandths')+' of the climb, in minutes',
  f:(x,p)=>qpos(x)&&x.q<=4&&qlt(x,Q(60))?qa(Q(p.s),qm(x,Q(p.n))):null,
  w:(x,p)=>W_r17chme7(qa(Q(p.s),qm(x,Q(p.n))),[['the scorch delay is left out',qm(x,Q(p.n))],['the share is read as a tenth of the way, not nine tenths',p.n===1?Q(p.s):qa(Q(p.s),qm(x,Q(p.n-1)))],['the tenfolds are counted from the nines one too many',qa(Q(p.s),qm(x,Q(p.n+1)))],['the delay is taken off, not added',qsub(qm(x,Q(p.n)),Q(p.s))],['the tenfold time is taken for the whole climb to the top',x]]),
  ln:(x,p,r)=>(p.n===1?'one tenfold':p.n+' tenfolds')+': '+qs(Q(p.s))+' + '+p.n+' × '+qs(x)+' = '+r});
/* bead-foam: how far beads swell is the solid's density over the foam's */
nl('17·chme7.swell',{cite:'the bead-foam technique',mk:()=>({}),
  say:(p,x,nm)=>'beads of a plastic whose solid weighs 1050 kg a cubic metre are steamed to a foam of '+nm+' kg a cubic metre; give how many times their volume they swell',
  f:x=>{ if(!qpos(x)||x.q>2||qlt(x,Q(5))||!qlt(x,Q(200))) return null; return qd(Q(1050),x); },
  w:x=>W_r17chme7(qd(Q(1050),x),[['the foam’s density is divided by the solid’s',qd(x,Q(1050))],['the foam’s density is taken off the solid’s',qsub(Q(1050),x)],['the water’s 1000 is used for the solid',qd(Q(1000),x)],['the swell is halved, as if the gas cooled to half',qd(Q(525),x)]]),
  ln:(x,p,r)=>'1050 ÷ '+qs(x)+' = '+r});
sd('17·chme7.counts','17·chme7','parts, minutes and densities',()=>pick([50,10,5,3,20,25,30,15,Q(9,2),Q(5,2),2,4,35,42]));
//@st
const SI_r17chme7=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17chme7=v=>nice(v)&&v.p<=99999*v.q&&SI_r17chme7(v);
const V_r17chme7=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||qe(v,r)||!OK_r17chme7(v)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['grams a square metre']='gram a square metre';
/* compounding: kilograms of a batch to kilograms of rubber in it, 100 over the recipe's total parts */
T('17·chme7.batch','17·chme7','kilograms','kilograms','the compounding technique',
  q=>{ if(!(qf(q.v)<=5000)) return null; const R=pk([[[100,50,10,5,3],168],[[100,40,10,7,3],160],[[100,30,12,5,3],150],[[100,60,25,10,5],200],[[100,15,5,3,2],125],[[100,45,20,7,3],175]].filter(R=>OK_r17chme7(qm(q.v,Q(100,R[1])))&&V_r17chme7(qm(q.v,Q(100,R[1])),[[qm(q.v,Q(R[0][1],R[1])),''],[q.v,''],[qm(q.v,Q(100-0,R[1]-R[0][4])),''],[qd(qm(q.v,Q(R[1])),Q(100)),''],[qm(q.v,Q(1,2)),'']]).length>=3)); return R?{r:R[0],t:R[1]}:null; },
  p=>'that is a batch of rubber compound mixed to '+p.r[0]+' parts rubber, '+p.r[1]+' carbon black, '+p.r[2]+' oil, '+p.r[3]+' aids and '+p.r[4]+' curing parts: find the rubber in it, in kilograms',
  (p,x)=>qm(x,Q(100,p.t)),
  (p,x)=>V_r17chme7(qm(x,Q(100,p.t)),[[qm(x,Q(p.r[1],p.t)),'the black’s share is given'],[x,'the parts per hundred are taken as shares of the batch, so all of it is rubber'],[qm(x,Q(100,p.t-p.r[4])),'the curing parts, added later in the cool pass, are left out of the total'],[qd(qm(x,Q(p.t)),Q(100)),'the share is turned over'],[qm(x,Q(1,2)),'the rubber is taken as half the batch']]));
/* cure-curve: a cure time at one press temperature to the time at another, halving for each 10 degrees hotter */
T('17·chme7.hot','17·chme7','minutes','minutes','the cure-curve technique',
  q=>{ if(!(qf(q.v)<=120)) return null; const c=pk([[10,Q(1,2)],[20,Q(1,4)],[-10,Q(2)],[-20,Q(4)],[30,Q(1,8)]].filter(c=>OK_r17chme7(qm(q.v,c[1]))&&V_r17chme7(qm(q.v,c[1]),[[qd(q.v,c[1]),''],[q.v,''],[qm(q.v,c[0]>0?Q(10,10+c[0]):Q(10-c[0],10)),''],[qm(q.v,c[0]>0?Q(1,2):Q(2)),'']]).length>=3)); return c?{d:c[0],k:c[1]}:null; },
  p=>'that is a compound’s cure time found in the test cell; the press runs '+Math.abs(p.d)+' degrees '+(p.d>0?'hotter':'cooler')+', and by the shop-floor rule the cure time halves for each 10 degrees hotter, the time times 2 to the power of the difference over 10: find the press cure time, in minutes',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r17chme7(qm(x,p.k),[[qd(x,p.k),'the rule is run the wrong way, hotter taken as slower'],[x,'the cure time is taken not to change with temperature'],[qm(x,p.d>0?Q(10,10+p.d):Q(10-p.d,10)),'the time is scaled by the difference in step, not by a power of two'],[qm(x,p.d>0?Q(1,2):Q(2)),'one halving or doubling is used whatever the difference']]));
/* calender: a sheet's speed to the litres of melt a minute, width times thickness times speed */
T('17·chme7.calender','17·chme7','metres a minute','litres a minute','the calender technique',
  q=>{ if(!(qf(q.v)<=200)) return null; const c=pk([[2,Q(1,2)],[2,Q(1)],[Q(3,2),Q(1,2)],[3,Q(2)],[Q(5,2),Q(2,5)]].map(c=>[Q(c[0]),c[1]]).filter(c=>OK_r17chme7(qm(q.v,qm(c[0],c[1]))))); return c?{w:c[0],t:c[1]}:null; },
  p=>'that is the speed of a vinyl sheet leaving a calender, '+qs(p.w)+' metres wide and '+qs(p.t)+' mm thick; the output is width times thickness times speed, and a square metre a millimetre thick is a litre: find the melt made each minute, in litres a minute',
  (p,x)=>qm(x,qm(p.w,p.t)),
  (p,x)=>V_r17chme7(qm(x,qm(p.w,p.t)),[[qm(x,p.w),'the thickness is left out'],[qm(x,qm(p.w,qm(p.t,Q(1000)))),'the millimetres are taken as metres and turned to litres again'],[qd(qm(x,p.w),p.t),'the width is divided by the thickness'],[qm(x,qm(p.w,qm(p.t,Q(2)))),'the sheet is counted on both rolls']]));
/* web-coating: a wet layer's thickness to the dry weight, times the liquid's density and its solids share */
T('17·chme7.coat','17·chme7','micrometres','grams a square metre','the web-coating technique',
  q=>{ if(!(qf(q.v)<=500)) return null; const c=pk([[Q(11,10),Q(2,5)],[Q(1),Q(1,2)],[Q(6,5),Q(3,10)],[Q(9,10),Q(3,5)],[Q(11,10),Q(1,2)]].filter(c=>OK_r17chme7(qm(q.v,qm(c[0],c[1]))))); return c?{d:c[0],s:c[1]}:null; },
  p=>'that is the wet layer a blade lays on a moving web, of a paste weighing '+qs(qm(p.d,Q(1000)))+' kg a cubic metre, '+qs(p.s)+' of it solids and the rest solvent; a micrometre over a square metre is a millilitre: find the dry weight, in grams a square metre',
  (p,x)=>qm(x,qm(p.d,p.s)),
  (p,x)=>V_r17chme7(qm(x,qm(p.d,p.s)),[[qm(x,p.d),'the solids share is left out: that is the wet weight'],[qm(x,qm(p.d,qa(Q(1),qn(p.s)))),'the solvent’s share is used'],[qm(x,p.s),'the density is left out'],[qd(qm(x,p.s),p.d),'the thickness is divided by the density']]));
/* web-coating: grams a square metre to grams, over the area coated */
T('17·chme7.area','17·chme7','grams a square metre','grams','the web-coating technique',
  q=>{ if(!(qf(q.v)<=500)) return null; const a=pk([[Q(150),'that a line 1.5 metres wide running at 100 metres a minute coats in one minute'],[Q(60),'that a line 1.2 metres wide running at 50 metres a minute coats in one minute'],[Q(20),'of a roll 1 metre wide and 20 metres long'],[Q(100),'that a line 2 metres wide running at 50 metres a minute coats in one minute']].filter(a=>OK_r17chme7(qm(q.v,a[0])))); return a?{a:a[0],s:a[1]}:null; },
  p=>'that is a coating’s weight on each square metre of web, spread over the '+qs(p.a)+' square metres '+p.s+': find the coating laid, in grams',
  (p,x)=>qm(x,p.a),
  (p,x)=>V_r17chme7(qm(x,p.a),[[qd(x,p.a),'the weight is divided by the area'],[qa(x,p.a),'the area is added'],[qm(x,qm(p.a,Q(1000))),'the area is taken in thousands'],[qm(x,qm(p.a,Q(2))),'both faces of the web are counted as coated']]));
/* liquid-foam: kilograms of liquids fed to cubic metres of foam, the mass over the foam's density */
T('17·chme7.foam','17·chme7','kilograms','cubic metres','the liquid-foam technique',
  q=>{ if(!(qf(q.v)<=20000)) return null; const d=pk([25,20,30,40,50].filter(d=>OK_r17chme7(qd(q.v,Q(d))))); return d?{d}:null; },
  p=>'that is the mass of the two liquids metered into a mixing head, which rise into soft foam of '+p.d+' kg a cubic metre as they set: find the foam made, in cubic metres',
  (p,x)=>qd(x,Q(p.d)),
  (p,x)=>V_r17chme7(qd(x,Q(p.d)),[[qm(x,Q(p.d)),'the mass is multiplied by the density'],[qd(x,Q(1000)),'the liquids’ own density, about water’s, is used'],[qd(x,Q(p.d*2)),'the foam is taken to fall back to half'],[qm(qd(x,Q(p.d)),Q(36,25)),'the gas law’s warming is put on top of the foam’s own density']]));
/* liquid-foam: cubic metres of foam a minute to the metres of block made, over the block's end area */
T('17·chme7.block','17·chme7','cubic metres','metres','the liquid-foam technique',
  q=>{ if(!(qf(q.v)<=500)) return null; const b=pk([[Q(2),Q(1)],[Q(2),Q(6,5)],[Q(3,2),Q(1)],[Q(2),Q(1,2)]].filter(b=>OK_r17chme7(qd(q.v,qm(b[0],b[1]))))); return b?{w:b[0],h:b[1]}:null; },
  p=>'that is the foam a line makes, rising into a block '+qs(p.w)+' m wide and '+qs(p.h)+' m high on a paper-lined conveyor: find the length of block it makes, in metres',
  (p,x)=>qd(x,qm(p.w,p.h)),
  (p,x)=>V_r17chme7(qd(x,qm(p.w,p.h)),[[qd(x,p.w),'the height is left out'],[qm(x,qm(p.w,p.h)),'the volume is multiplied by the end area'],[qd(x,qa(p.w,p.h)),'the width and height are added, not multiplied'],[qd(x,qm(Q(2),qa(p.w,p.h))),'the block’s rim is used for its end area']]));
//@src
S('17·chme7.s_batch','17·chme7','kilograms','a mixer batch',()=>{ const n=pk([168,250,336,200,150,175]), w=pk(WHO); return {v:Q(n),story:w+' drops a batch of rubber compound from the mixer at '+AT()+': '+n+' kilograms.'}; });
S('17·chme7.s_feed','17·chme7','kilograms','liquids fed to a foam line',()=>{ const n=pk([200,400,500,1000,300]), w=pk(WHO); return {v:Q(n),story:w+' reads the meters of a foam line at '+AT()+': '+n.toLocaleString('en-US')+' kilograms of the two liquids fed in a minute.'}; });
S('17·chme7.s_line','17·chme7','metres a minute','a calender’s speed',()=>{ const n=pk([60,40,50,30,80]), w=pk(WHO); return {v:Q(n),story:w+' sets the calender at '+AT()+' to wind sheet at '+n+' metres a minute.'}; });
