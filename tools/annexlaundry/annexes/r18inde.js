/* 18·inde How High Should a Bench Be, and How Far Should a Worker Reach? (ergonomics). Techniques: work-point, reach, height-stack, screen.
   Numbers from the page: light assembly 10 to 15 cm below the elbow point (12 used), fine work 5 to 10 above, heavy 15 to 40 below; a part
   6 cm tall; elbow points 95 to 120 cm, so a fixed bench at 102 cm and a platform of 120 − e; seated thigh tops 13 and 19 cm above the seat,
   a desk 3 cm thick with 2 cm clear; a sight line 15° down falls about 0.27 for each unit it runs; screens 50 to 75 cm away.
   Reaches and joint heights are stated cases from whole right triangles (the page's 32 and 10 give no whole radius), and so are the other
   part heights and work kinds. Platforms in steps of 5 cm give the number link. */
//@nl
/* work-point: platforms come in steps of 5 cm; the number of steps to make up a gap */
nl('18·inde.steps',{cite:'the work-point technique',mk:()=>({}),
  say:(p,x,nm)=>'a user’s elbow point is '+nm+' cm below the one a fixed bench is set for, and platforms come in steps of 5 cm; give how many steps the platform needs, at least that gap',
  f:x=>wh(x)&&x.p>=1&&x.p<=40?Q(Math.ceil(x.p/5)):null,
  w:x=>[['the steps are rounded down, leaving the user short',x.p%5?Q(Math.floor(x.p/5)):Q(x.p/5+1)],['the gap is taken as the number of steps',x],['the gap is multiplied by 5',qm(x,Q(5))]],
  ln:(x,p,r)=>qs(x)+' ÷ 5, rounded up to a whole step = '+r});
sd('18·inde.gaps','18·inde','gaps under a user’s elbow point, in cm',()=>pick([3,7,10,12,15,18,22,25]));
//@st
/* work-point: the elbow point to the bench top, the work point less the part's height; not walked back */
T('18·inde.bench','18·inde','centimetres','centimetres','the work-point technique',
  (q,c)=>{ if(!isInt(q.v)||qf(q.v)<85||qf(q.v)>130) return null; const k=pk([[-12,'light assembly, with the hands 12 cm below the elbow point'],[5,'fine work watched closely, with the hands 5 cm above the elbow point'],[-20,'heavy work pressing down, with the hands 20 cm below the elbow point']]), h=pk([6,4,10]); return {o:k[0],t:k[1],h}; },
  p=>'that is the elbow point of a standing user, the height of the elbow above the floor with the upper arm hanging; the bench is for '+p.t+', on a part '+p.h+' cm tall: find the height of the bench top in cm',
  (p,x)=>qa(x,Q(p.o-p.h)),
  (p,x)=>[[qa(x,Q(p.o)),'the part’s height is left out: the work point is taken as the bench top'],[qa(x,Q(p.o+p.h)),'the part’s height is added, not taken away'],[qa(x,Q(-p.o-p.h)),'the work point is set on the wrong side of the elbow point']],{par:1});
/* work-point: a user's elbow point to the platform under a fixed bench set for an elbow point of 120 cm; not walked back */
T('18·inde.platform','18·inde','centimetres','centimetres','the work-point technique',
  (q,c)=>isInt(q.v)&&qf(q.v)>=85&&qf(q.v)<=119?{}:null,
  ()=>'that is a user’s elbow point at a fixed bench set for the tallest, whose elbow point is 120 cm; a platform raises the floor under the user until the elbow points match: find the platform’s height in cm',
  (p,x)=>qa(Q(120),qn(x)),
  (p,x)=>[[qa(x,Q(-95)),'the height is measured up from the smallest user’s elbow point'],[qa(Q(126),qn(x)),'the part’s 6 cm is added to the platform'],[qa(Q(114),qn(x)),'the part’s 6 cm is taken off the platform'],[qa(Q(102),qn(x)),'the bench top is taken for the tallest elbow point'],[qa(x,Q(-102)),'the height is measured up from the fixed bench top']].filter(a=>a[0].p>0).slice(0,3),{par:1});
/* reach: a hand's reach from a joint to the radius it reaches on the bench, root of R² − h²; not walked back */
T('18·inde.reach','18·inde','centimetres','centimetres','the reach technique',
  (q,c)=>{ if(!isInt(q.v)) return null; const R=q.v.p, c2=pk([[50,30,40],[50,40,30],[61,11,60],[25,7,24],[65,25,60],[65,33,56],[34,16,30],[41,9,40],[37,12,35],[29,20,21],[52,20,48],[39,15,36],[26,10,24],[30,18,24],[40,24,32],[45,27,36],[60,36,48],[35,21,28],[58,42,40]].filter(a=>a[0]===R)); return c2?{h:c2[1],r:c2[2]}:null; },
  p=>'that is how far a hand reaches from a joint that sits '+p.h+' cm above a bench top; the hand meets the bench on a circle about the point under the joint, of radius the root of the reach squared less the height squared: find that radius in cm',
  (p,x)=>Q(p.r),
  (p,x)=>[[x,'the arm’s reach is taken as the reach on the bench'],[qa(x,Q(-p.h)),'the height is taken away before squaring'],[Q(x.p*x.p-p.h*p.h),'the root is left off']]);
/* height-stack: a seat's height to the lowest desk top over the thighs, seat + thigh + 2 clear + 3 thick; not walked back */
T('18·inde.desk','18·inde','centimetres','centimetres','the height-stack technique',
  (q,c)=>{ if(!isInt(q.v)||qf(q.v)<35||qf(q.v)>65) return null; const t=pk([[19,'the 95 mark of men'],[13,'the 5 mark of women']]); return {t:t[0],w:t[1]}; },
  p=>'that is a seat’s height, and the top of the thigh of '+p.w+' sits '+p.t+' cm above the seat; a desk 3 cm thick must leave 2 cm clear above the thigh: find the lowest height of the desk top in cm',
  (p,x)=>qa(x,Q(p.t+5)),
  (p,x)=>[[qa(x,Q(p.t)),'the clearance and the desk’s thickness are left out'],[qa(x,Q(p.t+2)),'the desk’s thickness is left out'],[qa(x,Q(p.t+3)),'the clearance is left out']],{par:1});
/* screen: the distance from the eye to how far the screen's centre sits below the eye, the fall of a 15° sight line, about 0.27 */
T('18·inde.screen','18·inde','centimetres','centimetres','the screen technique',
  q=>qf(q.v)>=30&&qf(q.v)<=100&&nice(qm(q.v,Q(27,100)))&&nice(qm(q.v,Q(27,200)))?{}:null,
  ()=>'that is how far a screen stands from the eye, and its centre sits on a sight line about 15° below the level, which falls about 0.27 for each unit it runs: find how far the centre sits below the eye, in cm',
  (p,x)=>qm(x,Q(27,100)),
  (p,x)=>[[qm(x,Q(1,2)),'the 60° turn is halved only once, and the 30° turn’s second number, 1/2, is taken as the fall'],[qm(x,Q(15,100)),'the 15 degrees are read as 15 hundredths'],[qm(x,Q(27,200)),'the fall is halved again with the angle']]);
//@src
S('18·inde.s_elbow','18·inde','centimetres','a worker’s elbow point',()=>{ const n=pk([96,98,100,104,105,108,110,112]), w=pk(WHO); return {v:Q(n),story:w+' measures a worker’s elbow point at '+AT()+', standing in work shoes with the upper arm hanging: '+n+' cm above the floor.'}; });
S('18·inde.s_reach','18·inde','centimetres','a reach from a joint',()=>{ const n=pk([25,29,34,37,41,50,52,61,65]), w=pk(WHO); return {v:Q(n),story:w+' reads from a body table at '+AT()+' that a worker’s hand reaches '+n+' cm from the joint it swings about.'}; });
//@rg
/* the bench top and the platform against the user's elbow point, light assembly with a 6 cm part */
K({id:'18·inde.benchline',step:'18·inde',title:'setting a bench from the elbow',make(){
  const e=pk([95,100,105,110,115]), plat=R()<0.5, right=String(plat?120-e:e-18);
  const o=four(right,(plat?[e-95,102-e,126-e,e-18]:[e-12,e-6,e,120-e]).filter(v=>v>0).map(String)); if(!o) return null;
  return card(this,{ix:e+(plat?'p':'b'),fig:plot({x:[90,125],y:[0,110],sx:5,sy:20,xl:'elbow point, cm',yl:'height, cm',key:[['a','adjustable bench top'],['b','platform under the fixed bench']],parts:[{t:'fn',f:x=>x-18,from:90,to:125,k:'a'},{t:'fn',f:x=>120-x,from:90,to:120,k:'b'},{t:'dots',pts:[[120,102],[120,0]]}]},'bench top and platform height against the elbow point'),
    ask:plat?'For light assembly on a 6 cm part, a fixed bench is set at 102 cm for an elbow point of 120 cm. Reading the platform line, how high a platform does a user with an elbow point of '+e+' cm stand on, in cm?':'For light assembly on a 6 cm part, reading the adjustable bench line, how high is the bench top for a user with an elbow point of '+e+' cm, in cm?',right,opts:o,
    why:plat?'Work-point technique: a floor can be raised under a short user but never lowered under a tall one, so the fixed bench suits an elbow point of 120 cm and each user stands on 120 − e: 120 − '+e+' = '+right+' cm.':'Work-point technique: light work sits 12 cm below the elbow point and the bench top a further 6 cm below for the part: '+e+' − 12 − 6 = '+right+' cm.'}); }});
