/* 5·inde4 How Should a Control Room Show an Operator What Matters? (industrial engineering, rung 5: fractions allowed). Techniques:
   legibility, layout, alarm-rate, alarm-rank. Numbers only from the page: a reading ratio of at least 1 to 200, 1 to 150 for comfort
   (3000 mm ÷ 200 = 15 mm, 6000 ÷ 150 = 40 mm); strokes a sixth to an eighth of the height dark on light, an eighth to a tenth light on
   dark; letters three fifths as wide as tall; a sight line from an eye at 1.2 m to a wall edge at 0.9 m, 6 m off, falling 0.05 m each
   metre, screens 0.75 m out; a twelve-hour shift is 72 spans of ten minutes, 1440 alarms is 20 a span; aim about 5% high, 15% medium
   and 80% low (400 alarms: 20, 60, 320). Other shifts, distances and lines are stated cases.
   No link: the contact counts between positions (40, 25, 15, 6) only rank which pairs sit nearest, with nothing to compute; the cure
   of chattering alarms is a gap between set points (85% and 80%), a setting, not a sum. */
//@nl
const W_r05inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* layout: a sight line falls at a steady rate, so its fall at the screens is its whole fall times the screens' share of the way */
nl('5·inde4.fall',{cite:'the layout technique',mk:()=>pick([{D:6,s:Q(3,4)},{D:6,s:Q(1)},{D:5,s:Q(1)},{D:4,s:Q(1)},{D:8,s:Q(1)},{D:4,s:Q(1,2)}]),
  say:(p,x,nm)=>'a sight line from a seated eye to the lower edge of a shared wall '+p.D+' m off falls '+nm+' cm on the way, the same amount for each metre, and the console screens stand '+qs(p.s)+' m out from the eye; give how far the line has fallen at the screens, in centimetres',
  f:(x,p)=>qpos(x)&&x.p<=200*x.q?qm(x,qd(p.s,Q(p.D))):null,
  w:(x,p)=>W_r05inde4(qm(x,qd(p.s,Q(p.D))),[['the fall over one metre is given, not over the distance to the screens',qd(x,Q(p.D))],['the distances are put the wrong way up',qm(x,qd(Q(p.D),p.s))],['the fall still to come beyond the screens is given',qm(x,qsub(Q(1),qd(p.s,Q(p.D))))],['the whole fall is taken at the screens',x]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.D+' × '+qs(p.s)+' = '+r});
/* alarm-rate: alarms in a shift to alarms in each span of ten minutes */
nl('5·inde4.rate',{cite:'the alarm-rate technique',mk:()=>({H:pick([8,12,12])}),
  say:(p,x,nm)=>'one operator’s console raises '+nm+' alarms over a '+p.H+'-hour shift; give the alarms in each span of ten minutes',
  f:(x,p)=>{ const n=wh(x); return n&&n>0&&n<=20000?Q(n,6*p.H):null; },
  w:(x,p)=>W_r05inde4(Q(wh(x),6*p.H),[['the alarms are counted an hour, not a ten-minute span',Q(wh(x),p.H)],['the alarms are counted a minute',Q(wh(x),60*p.H)],['each hour is taken as ten spans',Q(wh(x),10*p.H)],['the spans are taken as twelve an hour',Q(wh(x),12*p.H)]]),
  ln:(x,p,r)=>p.H+' h = '+(6*p.H)+' spans of 10 min: '+qs(x)+' ÷ '+(6*p.H)+' = '+r});
/* alarm-rank: the aim of about 5% high, 15% medium and 80% low; or the share of a plant's alarms marked top rank, as a percent */
nl('5·inde4.rank',{cite:'the alarm-rank technique',mk:()=>pick([{r:'high',s:Q(1,20)},{r:'medium',s:Q(3,20)},{r:'low',s:Q(4,5)},{T:400},{T:200},{T:1000}]),
  say:(p,x,nm)=>p.T?'of a plant’s '+p.T+' alarms, '+nm+' are marked top rank; give the share marked top rank, as a percent, to set against the aim of about 5%':'a plant has '+nm+' alarms set up, and the ranking aim is about 5% high, 15% medium and 80% low; give how many should be '+p.r,
  f:(x,p)=>{ const n=wh(x); if(!n) return null; if(p.T) return n>=1&&n<p.T?qm(Q(n,p.T),Q(100)):null; if(n<20) return null; const v=qm(x,p.s); return v.q===1?v:null; },
  w:(x,p)=>p.T?W_r05inde4(qm(Q(wh(x),p.T),Q(100)),[['the share is not turned into a percent',Q(wh(x),p.T)],['the share is turned upside down',qm(Q(p.T,wh(x)),Q(100))],['the top-rank alarms are counted as the percent',x],['the aim of 5% is taken off the share',qsub(qm(Q(wh(x),p.T),Q(100)),Q(5))]])
    :W_r05inde4(qm(x,p.s),[['the high share is used',qm(x,Q(1,20))],['the medium share is used',qm(x,Q(3,20))],['the low share is used',qm(x,Q(4,5))],['5% is read as a fifth',qm(x,Q(1,5))]]),
  ln:(x,p,r)=>p.T?qs(x)+' ÷ '+p.T+' × 100 = '+r+'%':qs(x)+' × '+(qe(p.s,Q(1,20))?'5%':qe(p.s,Q(3,20))?'15%':'80%')+' = '+r});
sd('5·inde4.counts','5·inde4','alarm counts and fall of a sight line',()=>pick([pick([1440,720,480,960,240,144,288]),pick([400,200,600,100,1000,300]),pick([30,24,36,12,20,60])]));
//@st
const V_r05inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* legibility: the reading distance to the letter height, at 1 to 200 or 1 to 150 */
T('5·inde4.letter','5·inde4','metres','millimetres','the legibility technique',
  q=>{ const k=pk([200,150].filter(k=>qf(q.v)>=1/2&&qf(q.v)<=60&&nice(qm(q.v,Q(1000,k))))); return k?{k}:null; },
  p=>'that is how far a label is read from, and a letter’s height is to be at least 1/'+p.k+' of its reading distance'+(p.k===150?', the ratio for comfortable reading':'')+': find the letter height, in millimetres',
  (p,x)=>qm(x,Q(1000,p.k)),
  (p,x)=>{ const o=p.k===200?150:200; return V_r05inde4(qm(x,Q(1000,p.k)),[[qd(x,Q(p.k)),'the metres are not turned into millimetres'],[qm(x,Q(1000,o)),'the ratio 1 to '+o+' is used instead of 1 to '+p.k],[qm(x,Q(p.k)),'the distance is multiplied by '+p.k+', not divided']]); });
/* legibility: a letter's height to its stroke or its width */
const LG_r05inde4=[['dark letters on a light ground, with strokes a sixth of the height','stroke',Q(1,6)],['dark letters on a light ground, with strokes an eighth of the height','stroke',Q(1,8)],['light letters on a dark ground, drawn thinner, with strokes a tenth of the height','stroke',Q(1,10)],['letters about three fifths as wide as they are tall','width',Q(3,5)]];
T('5·inde4.stroke','5·inde4','millimetres','millimetres','the legibility technique',
  (q,c)=>{ const m=pk(LG_r05inde4.filter(m=>qf(q.v)>=2&&qf(q.v)<=300&&nice(qm(q.v,m[2])))); return m?{s:m[0],k:m[1],r:m[2]}:null; },
  p=>'that is the height of the letters on a control-room label, '+p.s+': find the '+(p.k==='stroke'?'stroke width':'width of a letter')+', in millimetres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r05inde4(qm(x,p.r),[[qd(x,p.r),'the height is divided by the share, not multiplied'],[p.k==='stroke'?qm(x,Q(3,5)):qm(x,Q(1,6)),p.k==='stroke'?'the letter’s width share is used for its stroke':'the stroke share is used for the width'],[qe(p.r,Q(1,10))?qm(x,Q(1,6)):p.k==='stroke'?qm(x,Q(1,10)):qm(x,Q(5,3)),qe(p.r,Q(1,10))?'light letters on dark are drawn as thick as dark on light':p.k==='stroke'?'the thinner stroke for light letters on dark is used':'the width is taken as five thirds of the height'],[x,'the stroke is taken as the whole height']]));
//@src
S('5·inde4.s_tag','5·inde4','metres','a label read from afar',()=>{ const [n,s]=pk([[3,'a valve tag read from the walkway'],[6,'the shared wall read from a console'],[9,'a tank number read across a yard'],[12,'a sign on the far wall of a pump house']]), w=pk(WHO); return {v:Q(n),story:w+' paces out '+s+' at '+AT()+': '+n+' metres.'}; });
