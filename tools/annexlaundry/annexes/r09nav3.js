/* 9·nav3 How Do You Measure a Speed by the Clock? (navigation). Techniques: timed-run, both-ways, mean-of-means, speed-table.
   Numbers only from the page: a sea mile of 1852 m; 3 min 20 s gives 18 knots; 4 min gives 15; mean of speeds 16.5, of times 16.4;
   the stream 1.0, 1.5, 2.0 with speeds 17.5, 15.0, 18.5; the speed table 120 turns 10.0 knots, 150 turns 12.4 knots; a 23-mile run,
   11.5 knots wanted, the stream 1.5 against. Teaching cases, said as cases: other runs and streams.
   No number link: every technique here takes and gives an amount with a unit (seconds, knots, turns, sea miles, hours). */
//@st
/* timed-run: seconds over a marked course to knots */
T('9·nav3.timed','9·nav3','seconds','knots','the timed-run technique',
  (q,c)=>{ if(q.v.q!==1||qf(q.v)<60||qf(q.v)>1800) return null; const d=pk([1,2].filter(d=>nice(qd(Q(3600*d),q.v)))); return d?{d}:null; },
  p=>'that is the time a boat takes to run square across two lines of posts '+(p.d===1?'one sea mile':p.d+' sea miles')+' apart, a sea mile being 1852 m and a knot a sea mile an hour: find its speed in knots',
  (p,x)=>qd(Q(3600*p.d),x),
  (p,x)=>[[qd(Q(1852*p.d),x),'the metres are divided by the seconds, which gives metres a second'],[qd(Q(60*p.d),x),'the seconds are turned into minutes, not hours'],[qd(qm(Q(1),x),Q(3600*p.d)),'the time is divided by the distance, which gives hours a sea mile']]);
/* both-ways: the speed one way, and the other way at the same setting, to the speed through the water */
T('9·nav3.both','9·nav3','knots','knots','the both-ways technique',
  (q,c)=>{ if(q.v.q>2||qf(q.v)>40) return null; const k=pk([1,2,3,4].filter(k=>qf(q.v)-k>=4)); return k?{k}:null; },
  p=>'that is a ship’s speed over a marked mile with the stream behind it; run back the other way at the same engine setting it makes '+p.k+' knots less: find its speed through the water in knots',
  (p,x)=>qa(x,qn(Q(p.k,2))),
  (p,x)=>{ const y=qa(x,qn(Q(p.k))); return [[qd(qm(Q(2),qm(x,y)),qa(x,y)),'the two times are averaged instead of the two speeds'],[Q(p.k,2),'half the difference is given, which is the stream'],[qa(x,y),'the two speeds are added and not halved']]; });
/* mean-of-means: three runs, the middle counting twice */
T('9·nav3.means','9·nav3','knots','knots','the mean-of-means technique',
  (q,c)=>{ if(q.v.q>4||qf(q.v)<6||qf(q.v)>40) return null; const c2=pk([[Q(5,2),Q(1)],[Q(3),Q(1)],[Q(2),Q(1,2)],[Q(3),Q(2)]]); return {a:c2[0],b:c2[1]}; },
  p=>'that is a ship’s speed on the first of three runs over a marked mile, evenly spaced in time and alternating in direction, on a tide that strengthens steadily; the second run, against the stream, is '+String(qf(p.a))+' knots slower than the first, and the third, with it, '+String(qf(p.b))+' knots faster than the first: find the speed through the water by the mean of means, in knots',
  (p,x)=>{ const s2=qa(x,qn(p.a)), s3=qa(x,p.b); return qd(qa(qa(x,qm(Q(2),s2)),s3),Q(4)); },
  (p,x)=>{ const s2=qa(x,qn(p.a)), s3=qa(x,p.b); return [[qd(qa(qa(x,s2),s3),Q(3)),'the plain mean of the three is taken, so the middle run counts once'],[qd(qa(x,s2),Q(2)),'only the first two runs are averaged'],[qd(qa(s2,s3),Q(2)),'only the last two runs are averaged']]; });
/* speed-table: a wanted speed to the engine setting, on the straight line between two rows */
T('9·nav3.table','9·nav3','knots','turns a minute','the speed-table technique',
  (q,c)=>{ const v=qf(q.v); const r=pk([[120,Q(10),150,Q(62,5),1],[60,Q(5),90,Q(8),0],[100,Q(8),140,Q(12),0]].filter(([t1,v1,t2,v2])=>v>qf(v1)&&v<qf(v2)&&nice(qa(Q(t1),qm(qa(q.v,qn(v1)),qd(Q(t2-t1),qa(v2,qn(v1)))))))); return r?{t1:r[0],v1:r[1],t2:r[2],v2:r[3],pg:r[4]}:null; },
  p=>'that is the speed '+(p.pg?'a ferry':'a boat')+' wants through the water; its speed table'+(p.pg?'':', as a case,')+' gives '+String(qf(p.v1))+' knots at '+p.t1+' turns a minute and '+String(qf(p.v2))+' knots at '+p.t2+', and between the rows the setting is read on the straight line through them: find the setting in turns a minute',
  (p,x)=>qa(Q(p.t1),qm(qa(x,qn(p.v1)),qd(Q(p.t2-p.t1),qa(p.v2,qn(p.v1))))),
  (p,x)=>[[qa(Q(p.t1),qm(qa(x,qn(p.v1)),Q(p.t2-p.t1))),'the knots past the lower row are multiplied by the '+(p.t2-p.t1)+' turns, not by the share of the way'],[qm(x,qd(Q(p.t1),p.v1)),'the line is drawn through nothing at nothing, as if the lower row’s turns a knot held all the way'],[qa(Q(p.t2),qn(qm(qa(x,qn(p.v1)),qd(Q(p.t2-p.t1),qa(p.v2,qn(p.v1)))))),'the share of the way is measured down from the upper row']]);
/* speed-table: a passage over the ground, the water speed plus the stream, signed */
T('9·nav3.passage','9·nav3','nautical miles','hours','the speed-table technique',
  q=>{ const c=pk([[Q(23,2),Q(-3,2)],[Q(33,2),Q(3,2)],[Q(10),Q(2)],[Q(12),Q(-2)]].filter(([v,s])=>nice(qd(q.v,qa(v,s))))); return c?{v:c[0],s:c[1]}:null; },
  p=>'that is the length of a ferry’s passage; it makes '+String(qf(p.v))+' knots through the water, with a stream of '+String(Math.abs(qf(p.s)))+' knots '+(((p.s).p>0)?'behind it':'against it')+' all the way: find the time over the ground in hours',
  (p,x)=>qd(x,qa(p.v,p.s)),
  (p,x)=>[[qd(x,p.v),'the stream is left out, so the water speed is used'],[qd(x,qa(p.v,qn(p.s))),'the stream is added with the wrong sign'],[qd(qa(p.v,p.s),x),'the speed is divided by the distance']]);
//@src
S('9·nav3.s_trial','9·nav3','seconds','a timed run over a marked mile',()=>{ const n=pk([180,200,225,240,300]), w=pk(WHO); return {v:Q(n),story:w+' times a new boat over the marked sea mile off '+AT()+': '+n+' seconds.'}; });
S('9·nav3.s_pass','9·nav3','nautical miles','a ferry’s passage',()=>{ const n=pk([10,12,20,23,30,46]), w=pk(WHO); return {v:Q(n),story:w+' plans a ferry passage from '+AT()+' of '+n+' sea miles.'}; });
//@rg
/* the speed table: two trial rows, a straight line between them, read for a setting */
K({id:'9·nav3.tableread',step:'9·nav3',title:'reading the speed table',make(){
  const s=pk([10.4,10.8,11.2,11.6,12]), right=String(Math.round(120+12.5*(s-10))), zs=[...new Set([Math.round(12*s),Math.round(150*s/12.4)].map(String))].filter(z=>z!==right);
  const o=four(right,[String(Math.round(12*s)),String(Math.round(120+30*(s-10))),String(Math.round(150-12.5*(s-10))),String(Math.round(150*s/12.4))]); if(!o) return null;
  return card(this,{ix:String(s),fig:plot({x:[110,160],y:[9,13],sx:10,sy:1,xl:'engine setting, turns a minute',yl:'speed through the water, knots',parts:[{t:'line',pts:[[120,10],[150,12.4]]},{t:'dots',pts:[[120,10],[150,12.4]]}]},'water speed against engine setting from two trials'),
    ask:'Two trials gave 10.0 knots at 120 turns a minute and 12.4 knots at 150. Read the straight line between them: what setting gives '+s+' knots?',right,opts:o,
    why:'Speed-table technique: '+s+' knots is ('+s+' − 10.0)/(12.4 − 10.0) of the way from the lower row to the upper, and that share of the 30 turns is added to 120, giving '+right+'. '+(zs.length?zs.join(' and ')+(zs.length>1?' draw':' draws')+' a line through nothing at nothing; ':'')+'the table is read only between its rows.'}); }});
