/* 23·nav2 How Do the Stars Give North and Longitude? (navigation, rung 23). Techniques: never-set, Cross, late-noon, pole-star
   correction, shared-event. Numbers only from the page: a star's pole distance 90° − δ, top crossing south of overhead 90° − φ + δ,
   bottom crossing φ + δ − 90°, the two crossings of a never-setting star averaging to φ (80° and 24° give 52°); the Cross's long axis
   about 6°, extended 4½ times; the late-noon correction going as the square of the time from noon; the pole star p = 40′ off the pole,
   first piece p cos H with H = 60°, cos 60° = ½; 15° an hour, four minutes a degree (132 min gives 33°).
   δ of 10°, 20°, 30° and 46° and the other times and angles are made-up cases.
   No link: the late-noon correction's size, cos φ cos δ H²/(2 sin z), and the pole star's second piece hold cosines and tangents that
   are not exact; the links use only how they scale and the cos 60° = ½ case. */
//@nl
const W_r23nav2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r23nav2=v=>v&&v.p>0&&v.q>=1&&v.p<=999&&v.q<=12;
/* never-set: the two crossings of a never-setting star, both from the north horizon, average to the latitude */
nl('23·nav2.mid',{cite:'the never-set technique',mk:()=>({d:pick([20,28,30,36,40,44])}),
  say:(p,x,nm)=>'a star that never sets is measured at both its crossings of the north-south line, from the north horizon and over the top if need be: the top crossing at '+nm+' degrees and the bottom at '+p.d+' degrees; the two sit the same distance above and below the pole: give the latitude in degrees',
  f:(x,p)=>{ const t=wh(x); return t&&t>p.d&&t<180&&(t+p.d)%2===0&&(t+p.d)/2<90?Q((t+p.d)/2):null; },
  w:(x,p)=>{ const t=wh(x); return W_r23nav2(Q((t+p.d)/2),[['the gap between the crossings is halved, which is the star’s distance from the pole',(t-p.d)/2],['the crossings are added and not halved',t+p.d],['the top crossing is read as 90° − φ + δ with δ dropped',90-t>0?90-t:null]]); },
  ln:(x,p,r)=>'('+qs(x)+' + '+p.d+') ÷ 2 = '+r});
/* late-noon: the correction goes as the square of the time from noon */
nl('23·nav2.late',{cite:'the late-noon technique',mk:()=>pick([{m:2,s:'twice'},{m:3,s:'three times'},{m:Q(1,2),s:'half'}]),
  say:(p,x,nm)=>'a sun sight taken a few minutes from noon reads low by '+nm+' minutes of arc; give the correction for a sight '+p.s+' as far from noon on the same day and place, in minutes of arc',
  f:(x,p)=>{ if(!qpos(x)) return null; const k=Q(p.m), v=qm(x,qm(k,k)); return OK_r23nav2(v)?v:null; },
  w:(x,p)=>{ const k=Q(p.m); return W_r23nav2(qm(x,qm(k,k)),[['the correction is taken to grow as the time, not its square',qm(x,k)],['the correction is taken as fixed, a few minutes any time',x],['the square is divided, not multiplied',qd(x,qm(k,k))]]); },
  ln:(x,p,r)=>qs(x)+' × '+qs(Q(p.m))+'² = '+r});
/* pole-star correction: the first piece p cos H, at hour turn 60° or 300°, cos H = ½ */
nl('23·nav2.pole',{cite:'the pole-star correction technique',mk:()=>({H:pick([60,300])}),
  say:(p,x,nm)=>'a pole star stands '+nm+' minutes of arc from the pole of the sky, at hour turn '+p.H+'° since its top crossing, where cos H = ½; give the first piece of the correction, p cos H, in minutes of arc',
  f:x=>qpos(x)&&x.p<=999?qm(x,Q(1,2)):null,
  w:x=>W_r23nav2(qm(x,Q(1,2)),[['the whole distance from the pole is taken, as at the top crossing',x],['the cosine is taken as 2, not ½',qm(x,Q(2))],['the piece is halved twice, as if the second piece were the first',qm(x,Q(1,4))]]),
  ln:(x,p,r)=>qs(x)+' × cos '+p.H+'° = '+qs(x)+' × ½ = '+r});
sd('23·nav2.counts','23·nav2','crossings and corrections',()=>pick([pick([80,70,64,76,60,56]),pick([1,2,4,8,6,12]),pick([40,30,36,48])]));
//@st
const SI_r23nav2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OKS_r23nav2=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r23nav2(v);
const V_r23nav2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OKS_r23nav2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* shared-event: minutes between two local times of one eclipse contact to degrees of longitude, four minutes a degree */
T('23·nav2.eclipse','23·nav2','minutes','degrees of angle','the shared-event technique',
  q=>{ const v=qd(q.v,Q(4)); return qf(q.v)<=720&&OKS_r23nav2(v)?{}:null; },
  ()=>'that is the difference between two local sun times of one contact of an eclipse of the moon, seen at one instant by all; the earth turns 15° an hour, a degree every four minutes, the later time lying east: find the difference of longitude in degrees',
  (p,x)=>qd(x,Q(4)),
  (p,x)=>V_r23nav2(qd(x,Q(4)),[[qm(x,Q(4)),'the minutes are multiplied by four, not divided'],[qd(x,Q(15)),'the minutes are divided by 15, as if they were hours'],[qm(x,Q(15)),'the 15 degrees an hour is put on the minutes']]));
/* never-set: the latitude to the height of a star's top crossing, south of overhead, 90° − φ + δ */
T('23·nav2.top','23·nav2','degrees of angle','degrees of angle','the never-set technique',
  (q,c)=>{ const f=q.v; if(f.q!==1||f.p<20||f.p>70) return null; const d=pk([10,20,30,46].filter(d=>d<f.p&&90-f.p+d<90)); return d?{d}:null; },
  p=>'that is the latitude north of a place, and a star whose δ is '+p.d+'° crosses the north-south line south of overhead; its top crossing stands 90° − φ + δ above the south horizon: find that height in degrees',
  (p,x)=>qa(Q(90+p.d),qn(x)),
  (p,x)=>V_r23nav2(qa(Q(90+p.d),qn(x)),[[qa(Q(90-p.d),qn(x)),'the δ is taken off, 90° − φ − δ'],[qa(x,Q(p.d-90)),'the bottom crossing, φ + δ − 90°, is found'],[qa(Q(90),qn(x)),'the star’s δ is left out']]),{par:1});
/* Cross: the long axis of the Cross to how far past its foot the south pole of the sky lies, about 4½ times */
T('23·nav2.cross','23·nav2','degrees of angle','degrees of angle','the Cross technique',
  q=>{ const v=qm(q.v,Q(9,2)); return qf(q.v)<=20&&OKS_r23nav2(v)?{}:null; },
  ()=>'that is the long axis of the Cross, from its top star to its foot; the south pole of the sky lies about four and a half times that length on past the foot: find how far past the foot, in degrees',
  (p,x)=>qm(x,Q(9,2)),
  (p,x)=>V_r23nav2(qm(x,Q(9,2)),[[qm(x,Q(4)),'the half is dropped'],[qm(x,Q(11,2)),'the axis itself is counted in, from the top star'],[qd(x,Q(9,2)),'the axis is divided by four and a half']]));
//@src
S('23·nav2.s_eclipse','23·nav2','minutes','an eclipse timed in two places',()=>{ const n=pk([48,60,92,120,132,180,200]), w=pk(WHO); return {v:Q(n),story:w+' times a contact of an eclipse of the moon by local sun time at '+AT()+', and a friend far to the west times the same contact: the times differ by '+n+' minutes.'}; });
S('23·nav2.s_cross','23·nav2','degrees of angle','the Cross measured by eye',()=>{ const n=pk([5,6,6,7,8]), w=pk(WHO); return {v:Q(n),story:w+' sails in the far south and, from '+AT()+', judges the long axis of the Cross, from its top star to its foot, at about '+n+' degrees.'}; });
