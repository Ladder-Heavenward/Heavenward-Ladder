/* 21·aero How Big Must a Tail Be, and How Is a Kite Trimmed? (aircraft, rung 21). Techniques: tail-number, V-split, line-angle,
   tow-point, trailing-hose. Numbers only from the page: tail numbers 0.5, 0.7, 0.8, 1.0 (tailplane) and 0.02, 0.04, 0.07, 0.09 (fin);
   wing 16 m², chord 1.5 m, arm 4.5 m; kite lift 12 N, drag 4 N, weight 2 N (tan θ = 10/4); bridle legs 60 and 75 cm, the back leg
   tied 80 cm down the spine, foot (front² − back² + spine²) ÷ 2·spine; hose slope = weight below ÷ drag. Other chords, spans, arms,
   tilts, bridles, hose weights and drags are made-up cases. Trig only at exact values: a V panel's tilt is given by its tangent 3/4
   or 4/3, so cos² and sin² are 16/25 and 9/25; the line's pull uses 3-4-5, 5-12-13 and 7-24-25 triangles.
   Every technique linked. */
//@nl
/* line-angle: the tangent of the line's climb at the kite, (lift − weight) ÷ drag */
nl('21·aero.climb',{cite:'the line-angle technique',mk:()=>({d:pick([2,3,4,5,6,8,10]),w:pick([1,2,3])}),
  say:(p,x,nm)=>'a flat kite held still in a steady wind has a lift of '+nm+' newtons, a drag of '+p.d+' newtons and a weight of '+p.w+' newton'+(p.w===1?'':'s')+'; give the tangent of the angle its line climbs at, at the kite',
  f:(x,p)=>qpos(x)&&qlt(Q(p.w),x)&&x.q===1&&x.p<=200?qd(qsub(x,Q(p.w)),Q(p.d)):null,
  w:(x,p)=>[['the weight is left out',qd(x,Q(p.d))],['the tangent is turned over, drag over lift',qd(Q(p.d),qsub(x,Q(p.w)))],['the weight is added to the lift, not taken from it',qd(qa(x,Q(p.w)),Q(p.d))]],
  ln:(x,p,r)=>'tan θ = (lift − weight) ÷ drag = ('+qs(x)+' − '+p.w+') ÷ '+p.d+' = '+r});
/* trailing-hose: the slope at a point is the weight hanging below it over the basket's drag */
nl('21·aero.hose',{cite:'the trailing-hose technique',mk:()=>pick([{h:100,B:200,D:1000},{h:100,B:300,D:1200},{h:80,B:160,D:800},{h:50,B:150,D:600},{h:100,B:400,D:2000}]),
  say:(p,x,nm)=>'a refuelling hose weighing '+p.h+' newtons a metre trails from a drum, with '+nm+' metres of it hanging below a point; the basket at its end weighs '+p.B+' newtons and the air drags it back with '+p.D.toLocaleString('en-US')+' newtons; give the hose’s slope at that point, rise over run',
  f:(x,p)=>qpos(x)&&x.q===1&&x.p<=60?qd(qa(Q(p.B),qm(x,Q(p.h))),Q(p.D)):null,
  w:(x,p)=>[['the hose’s own weight below the point is left out',Q(p.B,p.D)],['the basket’s weight is left out',qd(qm(x,Q(p.h)),Q(p.D))],['the slope is turned over, drag over weight',qd(Q(p.D),qa(Q(p.B),qm(x,Q(p.h))))]],
  ln:(x,p,r)=>'slope = weight below ÷ drag = ('+p.B+' + '+p.h+' × '+qs(x)+') ÷ '+p.D+' = '+r});
sd('21·aero.kites','21·aero','kite lifts in newtons and hose lengths in metres',()=>pick([4,5,6,7,8,10,12,14,16,20,25]));
//@st
const V3_r21aero=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r21aero=(a,b)=>qa(a,qm(b,Q(-1))), lt_r21aero=(a,b)=>a.p*b.q<b.p*a.q;
/* tail-number: square metres of wing to square metres of tailplane or fin, area = number × wing area × chord (or span) ÷ arm */
T('21·aero.tail','21·aero','square metres','square metres','the tail-number technique',
  q=>{ const c=pk([['a glider','tailplane',Q(1,2),'0.5','mean chord',Q(3,2),'1.5',Q(9,2),'4.5'],['a light aircraft with one engine','tailplane',Q(7,10),'0.7','mean chord',Q(3,2),'1.5',Q(9,2),'4.5'],
      ['a light aircraft with two engines','tailplane',Q(4,5),'0.8','mean chord',Q(8,5),'1.6',Q(4),'4'],['an airliner','tailplane',Q(1),'1.0','mean chord',Q(6),'6',Q(24),'24'],
      ['a light aircraft with one engine','fin',Q(1,25),'0.04','span',Q(10),'10',Q(4),'4'],['a glider','fin',Q(1,50),'0.02','span',Q(15),'15',Q(5),'5'],['an airliner','fin',Q(9,100),'0.09','span',Q(40),'40',Q(30),'30']]
      .filter(c=>{ const v=qm(q.v,qd(qm(c[2],c[5]),c[7])); return nice(v)&&qf(v)>=0.2&&qf(v)<=300; }));
    return c?{kind:c[0],s:c[1],V:c[2],Vs:c[3],len:c[4],c:c[5],cs:c[6],L:c[7],Ls:c[8]}:null; },
  p=>'that is the wing area of '+p.kind+' whose wing has a '+p.len+' of '+p.cs+' m, and the '+p.s+' will sit '+p.Ls+' m behind the wing; aircraft of that kind that flew well have a '+p.s+' number of '+p.Vs+', the '+p.s+'’s area times its arm over the wing’s area times its '+p.len+': find the '+p.s+'’s area in square metres',
  (p,x)=>qd(qm(qm(x,p.V),p.c),p.L),
  (p,x)=>V3_r21aero(qd(qm(qm(x,p.V),p.c),p.L),[[qm(qm(qm(x,p.V),p.c),p.L),'the arm multiplies instead of dividing'],[qd(qm(x,p.V),p.L),'the wing’s '+p.len+' is left out'],[qd(qm(x,p.c),p.L),'the tail number is left out, as if every aircraft shared one'],[qm(x,p.V),'only the tail number is used, the '+p.len+' and arm left out']]));
/* V-split: square metres of V-tail to the square metres it counts for in pitch (cos²) or in yaw (sin²) */
T('21·aero.vee','21·aero','square metres','square metres','the V-split technique',
  q=>{ const c=pk([[3,4],[4,3]].map(([a,b])=>[a,b,pk(['pitch','yaw'])]).filter(([a,b,j])=>{ const v=qm(q.v,Q(j==='pitch'?b*b:a*a,25)); return nice(v)&&qf(v)>=0.1&&qf(v)<=300; }));
    return c?{a:c[0],b:c[1],j:c[2]}:null; },
  p=>'that is the total area of a V-tail’s two panels, each tilted up from level so that it rises '+p.a+' for every '+p.b+' across, so the tilt’s cosine is '+p.b+'/5 and its sine '+p.a+'/5 (18a4); in '+p.j+' a tilted surface counts as its area times the '+(p.j==='pitch'?'cosine':'sine')+' of its tilt squared, the tilt costing it twice: find the area it counts for in '+p.j+', in square metres',
  (p,x)=>qm(x,Q(p.j==='pitch'?p.b*p.b:p.a*p.a,25)),
  (p,x)=>{ const k=p.j==='pitch'?p.b:p.a, o=p.j==='pitch'?p.a:p.b; return V3_r21aero(qm(x,Q(k*k,25)),[[qm(x,Q(k,5)),'the tilt is counted once, not squared'],[qm(x,Q(o*o,25)),'the sine and the cosine are swapped'],[x,'the tilt is left out, as if the panels were flat'],[qm(x,Q(k*k,5)),'the square is taken of the top of the fraction only']]); });
/* line-angle: newtons of lift to newtons of pull in the line, the root of (lift − weight)² + drag² on a 3-4-5, 5-12-13 or 7-24-25 triangle, drag less than lift */
T('21·aero.pull','21·aero','newtons','newtons','the line-angle technique',
  (q,c)=>{ const x=q.v; const o=[]; [1,2,3,4,5].forEach(w=>[[4,3,5],[12,5,13],[24,7,25]].forEach(([a,b,h])=>{ if(!lt_r21aero(Q(2*w),x)) return; const k=qd(sub_r21aero(x,Q(w)),Q(a)), d=qm(k,Q(b)), r=qm(k,Q(h)); if(d.q===1&&nice(r)&&qf(r)<=5000) o.push({w,d,r}); }));
    return o.length?pk(o):null; },
  p=>'that is the lift of a flat kite held still in a steady wind; its weight is '+p.w+' newton'+(p.w===1?'':'s')+' and its drag '+qs(p.d)+' newtons, and its line pulls exactly against the sum of lift, drag and weight, lift less weight upward and drag downwind, so the pull is the root of the sum of their squares (18a4): find the line’s pull in newtons',
  (p,x)=>p.r,
  (p,x)=>V3_r21aero(p.r,[[qa(sub_r21aero(x,Q(p.w)),p.d),'the two parts are added as they stand, not as squares under a root'],[sub_r21aero(x,Q(p.w)),'the drag is left out'],[x,'the pull is taken to be the lift alone'],[qa(x,p.d),'the weight is left out and the parts added as they stand']]));
/* tow-point: centimetres of front bridle leg to centimetres from the nose where the ring's square meets the spine */
T('21·aero.tow','21·aero','centimetres','centimetres','the tow-point technique',
  (q,c)=>{ const x=q.v; if(!(x.p>0)) return null; const o=[[80,75],[80,60],[60,45],[40,30],[50,40],[60,50],[100,75]].filter(([s,b])=>{ const a=qf(x); if(!(a+b>s&&a<s+b&&b<a+s)) return false;
      const v=qd(qa(sub_r21aero(qm(x,x),Q(b*b)),Q(s*s)),Q(2*s)); return nice(v)&&qf(v)>0&&qf(v)<s; }); const c0=pk(o); return c0?{s:c0[0],b:c0[1]}:null; },
  p=>'that is the front leg of a flat kite’s two-leg bridle, tied at the nose; the back leg is '+p.b+' cm, tied '+p.s+' cm down the spine, and the legs meet at the ring; by the cosine-side rule (21h2) the square from the ring meets the spine (front² − back² + '+p.s+'²) ÷ (2 × '+p.s+') from the nose, and the kite settles where its push centre lies there: find that distance in centimetres',
  (p,x)=>qd(qa(sub_r21aero(qm(x,x),Q(p.b*p.b)),Q(p.s*p.s)),Q(2*p.s)),
  (p,x)=>{ const n=qa(sub_r21aero(qm(x,x),Q(p.b*p.b)),Q(p.s*p.s)), r=qd(n,Q(2*p.s)); return V3_r21aero(r,[[sub_r21aero(Q(p.s),r),'the distance is measured from the back leg’s point, not from the nose'],[qd(n,Q(p.s)),'the 2 under the line is left out'],[qd(qa(qa(qm(x,x),Q(p.b*p.b)),Q(p.s*p.s)),Q(2*p.s)),'the back leg’s square is added, not taken away'],[qd(qa(sub_r21aero(x,Q(p.b)),Q(p.s)),Q(2)),'the lengths are used where their squares belong']]); });
//@src
S('21·aero.s_wing','21·aero','square metres','a wing to fit a tail to',()=>{ const n=pk([12,15,16,18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' draws a wing for a small aircraft at '+AT()+': its area is '+n+' square metres.'}; });
S('21·aero.s_kite','21·aero','newtons','a kite’s lift',()=>{ const n=pk([10,12,14,16,17,20,22,27]), w=pk(WHO); return {v:Q(n),story:w+' hangs a flat kite from a spring balance in a steady wind at '+AT()+' and reads its lift: '+n+' newtons.'}; });
S('21·aero.s_leg','21·aero','centimetres','a bridle leg',()=>{ const n=pk([40,50,60,70]), w=pk(WHO); return {v:Q(n),story:w+' ties the front leg of a kite’s bridle at '+AT()+': it is '+n+' centimetres long.'}; });
