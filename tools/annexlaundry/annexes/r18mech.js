/* 18·mech How Do You Choose Which Way to Make a Part? (mechanical engineering, rung 18). Techniques: screening, break-even,
   flow, tool-path, quiet-speed, dissolving, energy. Numbers only from the page or textbook constants: costs 38n, 1500 + 20n and
   15,000 + 6n (break-even at the tooling difference over the difference a part); a bead 0.45 mm wide, layers 0.2 mm, 80 mm/s
   (7.2 mm³ a second), a hot end melting 12 mm³ a second, 30,000 mm³ of plastic; a cutter of radius r offsets Ax + By = C by r times
   the length of (A, B) (3x − 4y = −25 for r = 5); a four-toothed cutter ringing at 800 Hz runs quiet near 60 × 800/(4k) turns a
   minute (12,000, 6000, 4000); iron leaves short of two electrons, 55.8 g a mole, 85 per cent of the charge useful; melting steel
   takes about 9 J a cubic millimetre. Other beads, speeds, tooth counts and costs a part are made-up cases.
   New unit: cubic millimetres (the page's own unit of volume removed and printed; no unit of the web holds it), left by the
   flow link to seconds and by both links' walks back, to joules and from seconds. No link: the screening technique (pass or reject by ranges: a judgement, not an amount). */
//@nl
const W3_r18mech=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OKN_r18mech=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999;
/* break-even: two routes cost the same at the tooling difference over the difference in cost for each part */
nl('18·mech.even',{cite:'the break-even technique',mk:()=>{ const [a,b]=pick([[38,20],[20,6],[38,6],[30,12],[25,10],[40,16],[24,9]]); return {a,b}; },
  say:(p,x,nm)=>'one route to make a part needs tooling that costs '+nm+' more than another’s, and then costs '+p.b+' a part where the other costs '+p.a+': give the batch at which the two routes cost the same',
  f:(x,p)=>{ if(!(x.p>0)||x.q<1) return null; const r=qd(x,Q(p.a-p.b)); return OKN_r18mech(r)?r:null; },
  w:(x,p)=>W3_r18mech(qd(x,Q(p.a-p.b)),[['the tooling is shared by the dearer route’s cost a part',qd(x,Q(p.a))],['the tooling is shared by the cheaper route’s cost a part',qd(x,Q(p.b))],['the costs a part are added, not taken one from the other',qd(x,Q(p.a+p.b))]]),
  ln:(x,p,r)=>'n = '+qs(x)+' ÷ ('+p.a+' − '+p.b+') = '+r});
/* tool-path: a cutter of radius r runs on Ax + By = C moved by r times the length of (A, B) */
nl('18·mech.offset',{cite:'the tool-path technique',mk:()=>pick([{A:3,B:4,L:5},{A:5,B:12,L:13},{A:4,B:3,L:5},{A:6,B:8,L:10},{A:8,B:15,L:17}]),
  say:(p,x,nm)=>'a cutter of radius '+nm+' mm mills along the straight edge '+p.A+'x − '+p.B+'y = C, its centre on the parallel line a radius out: give how much C changes for the centre’s line',
  f:(x,p)=>x.p>0&&x.q>=1&&OKN_r18mech(qm(x,Q(p.L)))?qm(x,Q(p.L)):null,
  w:(x,p)=>W3_r18mech(qm(x,Q(p.L)),[['the length of (A, B) is left out',x],['the parts of (A, B) are added, not squared under a root',qm(x,Q(p.A+p.B))],['the square of the length is used',qm(x,Q(p.L*p.L))]]),
  ln:(x,p,r)=>'|('+p.A+', −'+p.B+')| = '+p.L+', so C moves by '+qs(x)+' × '+p.L+' = '+r});
sd('18·mech.sizes','18·mech','cutter radii and tooling costs',()=>pick([2,3,4,5,6,8,10,1500,1800,2400,3600]));
//@st
const B_r18mech=BigInt, PR_r18mech=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9]], BS_r18mech={joules:[-9,9],watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],'watt-hours':[0,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
const OK_r18mech=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r18mech){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r18mech[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000; const [lo,hi]=BS_r18mech[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r18mech(Math.round(v.p)), d=B_r18mech(v.q); if(k>=0) n*=B_r18mech(10)**B_r18mech(k); else d*=B_r18mech(10)**B_r18mech(-k); if(n%d!==B_r18mech(0)) continue; const t=n/d; if(t>=B_r18mech(10)&&t<B_r18mech(10000)) return true; } return false; };
const V_r18mech=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r18mech(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const DC_r18mech=v=>String(+(v.p/v.q).toFixed(4));
const F_r18mech=v=>v.p/v.q;
SING['cubic millimetres']='cubic millimetre';
/* flow: a part's plastic in cubic millimetres to the least print time, volume over layer × bead × speed (walked back too) */
T('18·mech.flow','18·mech','cubic millimetres','seconds','the flow technique',
  q=>{ if(!(q.v.p>0)||F_r18mech(q.v)>500000) return null; const m=pk([[Q(1,5),Q(9,20),80],[Q(1,5),Q(2,5),100],[Q(1,4),Q(2,5),100],[Q(1,5),Q(1,2),60],[Q(3,10),Q(2,5),100],[Q(3,10),Q(1,2),80],[Q(1,4),Q(1,2),80]].filter(([h,w,v])=>OK_r18mech(qd(q.v,qm(qm(h,w),Q(v))),'seconds'))); return m?{h:m[0],w:m[1],v:m[2],fl:qm(qm(m[0],m[1]),Q(m[2]))}:null; },
  p=>'that is the plastic a printed part holds; the head lays a bead '+DC_r18mech(p.w)+' mm wide in layers '+DC_r18mech(p.h)+' mm high at '+p.v+' mm/s, so its flow is the three multiplied, '+DC_r18mech(p.fl)+' cubic millimetres a second, no more than the 12 the hot end can melt: find the least print time in seconds',
  (p,x)=>qd(x,p.fl),
  (p,x)=>V_r18mech(qd(x,p.fl),[[qd(x,Q(12)),'the hot end’s cap is used, though the head lays less'],[qd(x,qm(p.h,p.w)),'the head speed is left out of the flow'],[qm(x,p.fl),'the volume is multiplied by the flow'],[qd(x,qm(p.w,Q(p.v))),'the layer height is left out of the flow']],'seconds'));
/* quiet-speed: a cutter's ringing rate to a quiet spindle speed, 60 × ringing ÷ (teeth × k) turns a minute */
T('18·mech.quiet','18·mech','hertz','turns a minute','the quiet-speed technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18mech(q.v)<20||F_r18mech(q.v)>5000) return null; const m=pk([[4,1],[4,2],[4,3],[2,1],[3,1],[3,2],[2,2]].filter(([t,k])=>{ const r=qd(qm(q.v,Q(60)),Q(t*k)); return r.q===1&&r.p<=60000; })); return m?{t:m[0],k:m[1]}:null; },
  p=>'that is the ringing rate a tap test finds for a '+p.t+'-toothed cutter; it runs quiet near the spindle speed at which the ringing rate is '+(p.k===1?'equal to':p.k+' times')+' the tooth rate, the turns a second times the teeth: find that speed in turns a minute',
  (p,x)=>qd(qm(x,Q(60)),Q(p.t*p.k)),
  (p,x)=>{ const r=qd(qm(x,Q(60)),Q(p.t*p.k)), o=[]; [[qd(qm(x,Q(60)),Q(p.k)),'the teeth are left out'],[qd(x,Q(p.t*p.k)),'the turns a second are not turned into turns a minute'],[qd(qm(x,Q(60*p.t)),Q(p.k)),'the teeth multiply the speed instead of dividing it'],[qd(qm(x,Q(60*p.k)),Q(p.t)),'the whole number multiplies the speed']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
/* quiet-speed: a spindle speed to its tooth rate in hertz, turns a second times teeth */
T('18·mech.tooth','18·mech','turns a minute','hertz','the quiet-speed technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18mech(q.v)>60000) return null; const t=pk([2,3,4,6].filter(t=>OK_r18mech(qd(qm(q.v,Q(t)),Q(60)),'hertz'))); return t?{t}:null; },
  p=>'that is the speed of a spindle carrying a cutter with '+p.t+' teeth, every tooth striking once each turn: find the tooth rate in hertz',
  (p,x)=>qd(qm(x,Q(p.t)),Q(60)),
  (p,x)=>V_r18mech(qd(qm(x,Q(p.t)),Q(60)),[[qm(x,Q(p.t)),'the minute is not turned into seconds'],[qd(x,Q(60)),'the teeth are left out'],[qd(x,Q(60*p.t)),'the speed is divided by the teeth']],'hertz'));
/* dissolving: moles of electrons passed to grams of iron removed, ÷ 2 × 55.8 × the useful share */
T('18·mech.ecm','18·mech','moles','grams','the dissolving technique',
  (q,c)=>{ if(!(q.v.p>0)||F_r18mech(q.v)>200) return null; const s=pk([Q(1),Q(17,20)].filter(s=>OK_r18mech(qm(qm(q.v,Q(279,10)),s),'grams'))); return s?{s}:null; },
  p=>'that is the charge passed from a hardened steel part to a copper tool in salt water, counted in moles of electrons; each iron atom leaves short of two electrons, iron is 55.8 grams a mole, and '+(qe(p.s,Q(1))?'all':'85 per cent')+' of the charge dissolves metal: find the iron removed, in grams',
  (p,x)=>qm(qm(x,Q(279,10)),p.s),
  (p,x)=>V_r18mech(qm(qm(x,Q(279,10)),p.s),[[qm(qm(x,Q(279,5)),p.s),'the two electrons each atom gives are left out'],[qm(qm(x,Q(279,20)),p.s),'the moles are halved twice'],[qe(p.s,Q(1))?qm(x,Q(279,5)):qm(x,Q(279,10)),qe(p.s,Q(1))?'each atom is taken to give one electron':'every bit of the charge is taken to dissolve metal'],[qd(qm(x,Q(279,10)),Q(787,100)),'the mass is divided by iron’s density, giving cubic centimetres']],'grams'));
/* energy: joules into a spark gap to the most steel it can remove, at about 9 joules a cubic millimetre (walked back too) */
T('18·mech.melt','18·mech','joules','cubic millimetres','the energy technique',
  q=>{ if(!(q.v.p>0)||F_r18mech(q.v)>99999) return null; const r=qd(q.v,Q(9)); return r.q<=12&&r.p<=60000&&F_r18mech(r)>=1?{}:null; },
  ()=>'that is the energy a spark machine puts into its gap; to be flushed away, steel must at least be warmed and melted, about 9 joules for each cubic millimetre: find the most steel it could remove, in cubic millimetres',
  (p,x)=>qd(x,Q(9)),
  (p,x)=>{ const r=qd(x,Q(9)), o=[]; [[qm(x,Q(9)),'the energy is multiplied by the joules a cubic millimetre'],[qd(x,Q(1160)),'the page’s 1,160 joules for a gram are taken as the joules for a cubic millimetre'],[qd(qm(x,Q(787)),Q(100)),'the energy is multiplied by iron’s density instead of shared by the joules a cubic millimetre'],[qd(x,Q(18)),'the 9 joules are counted twice, once to warm and once to melt']].forEach(([v,why])=>{ if(v.p>0&&v.q<=12&&v.p<=60000&&!qe(v,r)&&!o.some(z=>qe(z[0],v))) o.push([v,why]); }); return o.slice(0,3); });
//@src
S('18·mech.s_part','18·mech','cubic millimetres','a part to print',()=>{ const n=pk([6000,9000,12000,18000,24000,30000]), w=pk(WHO); return {v:Q(n),story:w+' slices a bracket for printing at '+AT()+': it holds '+n.toLocaleString('en-US')+' cubic millimetres of plastic.'}; });
S('18·mech.s_tap','18·mech','hertz','a tap test',()=>{ const n=pk([600,720,800,900,1200,1600]), w=pk(WHO); return {v:Q(n),story:w+' taps a milling cutter with a small hammer at '+AT()+', and a microphone hears it ring at '+n.toLocaleString('en-US')+' hertz.'}; });
