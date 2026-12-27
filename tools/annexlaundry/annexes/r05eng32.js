/* 5·eng32 How Is a Field Led Where It Is Needed? (engineering, rung 5). Techniques: field-loop, short-gap, pole, shunt.
   Numbers only from the page (made-up teaching values there): iron 1000 times easier than air, an iron path of 200 mm is 0.2 mm of
   air, two gaps of 0.5 mm, total 1.2 mm, gaps' share 1/1.2; gaps of 0.1 mm make the total 0.4 mm, 3 times the field; a face of
   400 mm² at 0.4 tesla squeezed to tips of 100 mm², 1.6 tesla; iron fills at about 2 tesla; a gap of air length 1 mm beside a
   bridge of 0.25 mm takes 1/5 of the field. Other eases (500, 2000) and areas are stated cases.
   New unit: tesla (field count over area); it leads out again to percent of the strength at which iron fills.
   All techniques linked (the keeper and the thin sheets of the pole and shunt techniques have nothing to count). */
//@nl
const W_r05eng32=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r05eng32=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* field-loop: the gaps' share of a coil's push, their air length over the loop's total */
nl('5·eng32.share',{cite:'the field-loop technique',mk:()=>({g:pick([Q(1),Q(2),Q(1,2),Q(1,5)])}),
  say:(p,x,nm)=>'a field’s loop runs through iron whose air length is '+nm+' mm and across gaps whose air lengths add to '+qs(p.g)+' mm; give the share of the coil’s push the gaps take',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(100))?OK_r05eng32(qd(p.g,qa(x,p.g))):null,
  w:(x,p)=>W_r05eng32(qd(p.g,qa(x,p.g)),[['the iron’s share is given, not the gaps’',qd(x,qa(x,p.g))],['the gaps are set over the iron, not over the whole loop',qd(p.g,x)],['each stretch is taken to take an equal share',Q(1,2)],['the iron’s air length is left out of the total',Q(1)]]),
  ln:(x,p,r)=>'gaps’ share = gaps ÷ total = '+qs(p.g)+' ÷ ('+qs(x)+' + '+qs(p.g)+') = '+r});
/* shunt: two paths round, the field splits in inverse proportion to their air lengths */
nl('5·eng32.shunt',{cite:'the shunt technique',mk:()=>({b:pick([Q(1,4),Q(1,2),Q(1),Q(2)])}),
  say:(p,x,nm)=>'a field has two ways round, a gap of air length '+nm+' mm and an iron bridge of air length '+qs(p.b)+' mm, and it splits between them in inverse proportion to their air lengths; give the share that crosses the gap',
  f:(x,p)=>qpos(x)&&x.q<=12&&qlt(x,Q(50))?OK_r05eng32(qd(p.b,qa(x,p.b))):null,
  w:(x,p)=>W_r05eng32(qd(p.b,qa(x,p.b)),[['the field is split in proportion to the air lengths, not in inverse proportion',qd(x,qa(x,p.b))],['the ratio of the two paths is given, not the gap’s share of the whole',qd(p.b,x)],['the field is taken to split evenly',Q(1,2)]]),
  ln:(x,p,r)=>'gap’s share = (1/'+qs(x)+') ÷ (1/'+qs(x)+' + 1/'+qs(p.b)+') = '+qs(p.b)+' ÷ ('+qs(x)+' + '+qs(p.b)+') = '+r});
sd('5·eng32.lengths','5·eng32','air lengths in mm',()=>pick([Q(1,5),Q(1,2),Q(1,4),1,2,3,Q(6,5)]));
//@st
const V_r05eng32=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r05eng32=(a,b)=>qa(a,qm(b,Q(-1)));
SING['tesla']='tesla';
/* field-loop: millimetres of iron path to millimetres of air length, its length over its ease */
T('5·eng32.air','5·eng32','millimetres','millimetres','the field-loop technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)<10||qf(q.v)>2000) return null; const e=pk([500,1000,2000].filter(e=>nice(qd(q.v,Q(e))))); return e?{e}:null; },
  p=>'that is the length of an iron path in a field’s loop, and the iron passes the field '+p.e.toLocaleString('en-US')+' times as easily as air; each stretch counts as its length over that ease: find the iron’s air length in millimetres',
  (p,x)=>qd(x,Q(p.e)),
  (p,x)=>V_r05eng32(qd(x,Q(p.e)),[[qm(x,Q(p.e)),'the length is multiplied by the ease, not divided'],[x,'the iron is counted as if it were air'],[qd(x,Q(p.e/10)),'a nought is lost from the '+p.e.toLocaleString('en-US')]]));
/* short-gap: a loop's total air length before and after the gaps are shortened; the field goes in inverse proportion */
T('5·eng32.gap','5·eng32','millimetres','times','the short-gap technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>20) return null; const t=pk([Q(1,5),Q(2,5),Q(1,2),Q(1),Q(2)].filter(t=>qf(t)<qf(q.v)&&nice(qd(q.v,t))&&qf(q.v)/qf(t)<=100)); return t?{t}:null; },
  p=>'that is the total air length round a field’s loop, and the gaps are filed shorter until the total is '+qs(p.t)+' mm, with the same push from the coil; the field goes in inverse proportion to the total: find how many times as strong it becomes',
  (p,x)=>qd(x,p.t),
  (p,x)=>V_r05eng32(qd(x,p.t),[[qd(p.t,x),'the old total is put over the new, upside down'],[SUB_r05eng32(x,p.t),'the millimetres saved are given, not the ratio'],[qm(x,p.t),'the two totals are multiplied']]));
/* pole: square millimetres of the tips to tesla there, the same field count squeezed in inverse proportion to the area */
T('5·eng32.pole','5·eng32','square millimetres','tesla','the pole technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[400,Q(2,5)],[200,Q(1,2)],[300,Q(1,2)],[600,Q(1,5)],[50,Q(2,5)],[20,Q(1,2)]].filter(([A,B])=>qf(q.v)<A&&nice(qd(qm(Q(A),B),q.v))&&qf(qm(Q(A),B))/qf(q.v)<=2)); return m?{A:m[0],B:m[1]}:null; },
  p=>'that is the area of the tips two tapered pole pieces squeeze a field into, the same field count that crossed a face of '+p.A+' square millimetres at '+qs(p.B)+' tesla; the strength goes in inverse proportion to the area: find it at the tips in tesla',
  (p,x)=>qd(qm(Q(p.A),p.B),x),
  (p,x)=>V_r05eng32(qd(qm(Q(p.A),p.B),x),[[qd(qm(x,p.B),Q(p.A)),'the strength is taken to go in proportion to the area, not inversely'],[p.B,'the strength is taken to stay as it was at the face'],[qd(Q(p.A),x),'the area ratio is given and the face’s strength left out']]));
/* pole: tesla in iron to percent of the about 2 tesla at which iron fills */
T('5·eng32.fill','5·eng32','tesla','percent','the pole technique',
  (q,c)=>q.v.p>0&&qf(q.v)<=2&&nice(qm(q.v,Q(50)))?{}:null,
  ()=>'that is a field’s strength in iron, which fills at about 2 tesla and past that passes the field no better than air: find what percent of the filling strength it is',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V_r05eng32(qm(x,Q(50)),[[qm(x,Q(100)),'the share is taken of 1 tesla, not 2'],[qd(x,Q(2)),'the share is left as a fraction, not made a percent'],[qd(Q(200),x),'the filling strength is put over the field']]));
//@src
S('5·eng32.s_iron','5·eng32','millimetres','an iron path round a coil',()=>{ const n=pk([100,200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' measures the iron path round a coil at '+AT()+': '+n+' mm from one end of the gap, round the core, to the other.'}; });
S('5·eng32.s_face','5·eng32','tesla','a magnet’s face',()=>{ const n=pk([Q(1,5),Q(2,5),Q(1,2),Q(1),Q(3,2)]), w=pk(WHO); return {v:n,story:w+' holds a field meter to the face of a magnet at '+AT()+': it reads '+qs(n)+' tesla.'}; });
S('5·eng32.s_tip','5·eng32','square millimetres','tapered pole pieces',()=>{ const n=pk([80,100,160,200]), w=pk(WHO); return {v:Q(n),story:w+' bolts tapered pole pieces onto a magnet at '+AT()+': each tip is '+n+' square millimetres.'}; });
