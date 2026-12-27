/* 8·meas5 How Does a Thermometer Know? (measuring instruments, rung 8). Techniques: liquid-in-glass, reading, two-metal, fixed-point, scale.
   Numbers only from the page: a 200 mm³ bulb and a bore of 0.0314 mm² give 1 mm a degree; twice the strip's length, four times the
   movement; checks in wet ice slush and in steam (0.4 and 99.6 on the page); F = 1.8 C + 32, ice at 32 and steam at 212.
   Made-up cases, said as cases: degrees of 2, 1/2, 3/2, 3 or 5/2 mm; thermometers reading 1, 2 or 3 at ice and 101, 102 or 103 in steam
   (a shift), or 0 and 96, 1 and 97, 2 and 98 (a stretch).
   No link: the reading technique's stem correction is 0.000 16 × degrees out × degrees cooler, whose results (0.72 on the page) are not
   small rationals; the scale technique's rise-by-the-slope step is already the live link 8·chme.rise. */
//@st
const V3_r08meas5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SB_r08meas5=(a,b)=>qa(a,qn(b));
/* liquid-in-glass: a rise in degrees to the thread's climb up the stem, the degree's length set by bulb and bore */
T('8·meas5.climb','8·meas5','degrees risen','millimetres','the liquid-in-glass technique',
  q=>{ const k=pk([Q(2),Q(1,2),Q(3,2),Q(3),Q(5,2)].filter(k=>{ const v=qm(q.v,k); return q.v.p>0&&nice(v)&&qf(v)<=400; })); return k?{k}:null; },
  p=>'that is how far a liquid-in-glass thermometer warms; its bulb and fine bore are made so that one degree is '+qs(p.k)+' mm of stem (the bulb’s volume times the liquid’s share less the glass’s, over the bore’s cross section): find how far the thread climbs, in millimetres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r08meas5(qm(x,p.k),[[qd(x,p.k),'the rise is divided by the length of a degree'],[qa(x,p.k),'the length of a degree is added to the rise'],[x,'each degree is taken as one millimetre of stem'],[qm(qm(x,p.k),Q(10)),'the degree’s length is taken in centimetres']]));
/* two-metal: the free end's movement for a strip k times as long goes as the square of the length */
T('8·meas5.strip','8·meas5','millimetres','millimetres','the two-metal technique',
  q=>{ const k=pk([Q(2),Q(3),Q(1,2)].filter(k=>{ const v=qm(q.v,qm(k,k)); return q.v.p>0&&qf(q.v)<=50&&nice(v)&&qf(v)<=200; })); return k?{k}:null; },
  p=>'that is how far the free end of a two-metal strip moves for a rise; a strip of the same two metals and thickness, warmed by the same rise but '+(p.k.q===2?'half as long':p.k.p===2?'twice as long':qs(p.k)+' times as long')+', moves by the square of its length: find how far its free end moves, in millimetres',
  (p,x)=>qm(x,qm(p.k,p.k)),
  (p,x)=>V3_r08meas5(qm(x,qm(p.k,p.k)),[[qm(x,p.k),'the movement is taken to follow the length, not its square'],[qd(x,qm(p.k,p.k)),'the square of the length change is divided, not multiplied'],[qm(x,qm(p.k,qm(p.k,p.k))),'the length is cubed'],[x,'the length is taken to make no difference']]));
/* fixed-point: a reading to the true temperature, by one shift or by a straight-line stretch between ice and steam */
T('8·meas5.fix','8·meas5','degrees','degrees','the fixed-point technique',
  (q,c)=>{ const m=pk([[1,101],[2,102],[3,103],[0,96],[1,97],[2,98]].filter(([a,b])=>{ if(!(q.v.p>0)||qf(q.v)<=a+1||qf(q.v)>110) return false; return nice(qm(SB_r08meas5(q.v,Q(a)),Q(100,b-a))); })); return m?{a:m[0],b:m[1]}:null; },
  p=>'that is a reading on a glass thermometer which, checked in wet slush of pure ice and in steam with the air corrected for, reads '+p.a+' and '+p.b+(p.b-p.a===100?'; both marks are off by the same, a shift of the whole scale, so true = reading − '+p.a:'; the straight-line correction is true = (reading − '+p.a+') × 100/'+(p.b-p.a))+': find the true temperature, in degrees',
  (p,x)=>qm(SB_r08meas5(x,Q(p.a)),Q(100,p.b-p.a)),
  (p,x)=>{ const r=qm(SB_r08meas5(x,Q(p.a)),Q(100,p.b-p.a)); return p.b-p.a===100
    ?V3_r08meas5(r,[[qa(x,Q(p.a)),'the shift is added, not taken off'],[x,'the reading is trusted as it stands'],[SB_r08meas5(x,Q(2*p.a)),'the shift is taken off once for each mark']])
    :V3_r08meas5(r,[[SB_r08meas5(x,Q(p.a)),'only the ice mark is taken off; the marked degrees are not stretched to 100'],[qm(SB_r08meas5(x,Q(p.a)),Q(p.b-p.a,100)),'the stretch is put the wrong way up'],[qm(x,Q(100,p.b-p.a)),'the reading is stretched before the ice mark is taken off'],[qa(x,Q(p.a)),'the ice mark is added, not taken off'],[x,'the reading is trusted as it stands']]); });
/* scale: a Celsius reading to Fahrenheit, F = 1.8 C + 32 */
T('8·meas5.tof','8·meas5','degrees','degrees Fahrenheit','the scale technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>300) return null; return nice(qa(qm(q.v,Q(9,5)),Q(32)))?{}:null; },
  ()=>'that is a temperature in degrees Celsius, to be set on an old oven dial marked in Fahrenheit, a scale that puts melting ice at 32 and boiling water at 212, so F = 1.8 C + 32: find it in degrees Fahrenheit',
  (p,x)=>qa(qm(x,Q(9,5)),Q(32)),
  (p,x)=>V3_r08meas5(qa(qm(x,Q(9,5)),Q(32)),[[qm(x,Q(9,5)),'the 32 is left off, as for a rise'],[qa(qm(x,Q(5,9)),Q(32)),'the slope is put the wrong way up'],[qm(qa(x,Q(32)),Q(9,5)),'the 32 is added before multiplying'],[qa(x,Q(32)),'the slope is forgotten']]));
/* scale: a Fahrenheit reading back to Celsius, C = (F − 32) ÷ 1.8 */
T('8·meas5.toc','8·meas5','degrees Fahrenheit','degrees','the scale technique',
  (q,c)=>{ if(!(qf(q.v)>33)||qf(q.v)>600) return null; return nice(qm(SB_r08meas5(q.v,Q(32)),Q(5,9)))?{}:null; },
  ()=>'that is a temperature in degrees Fahrenheit, from a recipe from abroad; the Fahrenheit scale puts melting ice at 32 and boiling water at 212, so C = (F − 32) ÷ 1.8: find it in degrees Celsius',
  (p,x)=>qm(SB_r08meas5(x,Q(32)),Q(5,9)),
  (p,x)=>V3_r08meas5(qm(SB_r08meas5(x,Q(32)),Q(5,9)),[[qm(x,Q(5,9)),'the 32 is not taken off'],[SB_r08meas5(x,Q(32)),'the 32 is taken off but the 1.8 is forgotten'],[qm(SB_r08meas5(x,Q(32)),Q(9,5)),'the difference is multiplied by 1.8, not divided'],[SB_r08meas5(qm(x,Q(5,9)),Q(32)),'the reading is divided first and 32 taken off after']]));
//@src
S('8·meas5.s_bath','8·meas5','degrees','a warm bath read',()=>{ const n=pk([20,25,37,40,50,60,80,95]), w=pk(WHO); return {v:Q(n),story:w+' reads a glass thermometer standing in a warm bath at '+AT()+': '+n+' degrees.'}; });
S('8·meas5.s_oven','8·meas5','degrees Fahrenheit','an oven setting from abroad',()=>{ const n=pk([212,302,350,356,392,428]), w=pk(WHO); return {v:Q(n),story:w+' finds a recipe from abroad at '+AT()+' that says to bake at '+n+' degrees Fahrenheit.'}; });
