/* 5·eng23 How Is Room Left for Heat to Grow? (engineering, rung 5). Techniques: growth, anchor, joint, match.
   Numbers only from the page: growth shares of about 12 millionths a degree for steel, 23 for aluminium, 10 for concrete; a 20 m rail
   warmed 40 degrees grows 9.6 mm; an anchor in the middle halves the largest move, 4.8 mm; a 60 m wall swinging 30 degrees grows
   18 mm, ten lengths take 1.8 mm a joint; aluminium on steel, 23 − 12 = 11, 0.5 m warmed 50 degrees, 0.275 mm. Other lengths,
   swings and counts are stated cases. Every technique linked; the push of a part held at both ends is told in words only, with no
   number to find. */
//@st
const V_r05eng23=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>12||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const M_r05eng23=[['steel',12],['aluminium',23],['concrete',10]];
/* growth: a part's length in metres to its growth in millimetres, length × share × degrees, a metre being 1,000 mm */
T('5·eng23.growth','5·eng23','metres','millimetres','the growth technique',
  (q,c)=>{ if(qf(q.v)>200||(q.sub&&!M_r05eng23.some(z=>z[0]===q.sub))) return null; const all=[]; M_r05eng23.filter(z=>!q.sub||z[0]===q.sub).forEach(([m,s])=>[20,30,40,50].forEach(d=>{ if(nice(qm(q.v,Q(s*d,1000)))) all.push({m,s,d,sub:m,dealt:!q.sub}); })); return all.length?pk(all):null; },
  p=>'that is the length of a '+p.m+' part, and '+p.m+' grows by about '+p.s+' millionths of its length for each degree it warms; it warms '+p.d+' degrees: find how much it grows, in millimetres',
  (p,x)=>qm(x,Q(p.s*p.d,1000)),
  (p,x)=>V_r05eng23(qm(x,Q(p.s*p.d,1000)),[[qm(x,Q(p.s,1000)),'the degrees are left out'],...M_r05eng23.filter(z=>z[0]!==p.m).map(([m,s])=>[qm(x,Q(s*p.d,1000)),m+'’s share is used instead']),[qm(x,Q(p.s*p.d,100)),'the millionths are slipped by a place'],[qm(x,Q(p.d,1000)),'the share is left out, as if one millionth a degree']]));
/* anchor: the far end's move with the anchor at one end to the largest move with the anchor in the middle */
T('5·eng23.anchor','5·eng23','millimetres','millimetres','the anchor technique',
  q=>qf(q.v)<=500&&nice(qd(q.v,Q(2)))?{}:null,
  ()=>'that is how far the far end of a long part moves as it warms when it is held fast at one end and free to slide elsewhere; each point moves by its distance from the anchor, and the anchor is moved to the middle: find the largest move now, in millimetres',
  (p,x)=>qd(x,Q(2)),
  (p,x)=>V_r05eng23(qd(x,Q(2)),[[x,'the anchor’s place is taken not to matter'],[qm(x,Q(2)),'the move is doubled, as if each half grew the whole part’s growth'],[qd(x,Q(4)),'the move is halved twice, once for each end']]));
/* joint: a long run's whole growth to the growth each joint takes, the run broken into equal lengths */
T('5·eng23.joint','5·eng23','millimetres','millimetres','the joint technique',
  q=>{ const n=pk([4,5,6,8,10,12].filter(n=>qf(q.v)<=500&&nice(qd(q.v,Q(n))))); return n?{n}:null; },
  p=>'that is how much a long run, a wall, a pipe or a rail, grows from end to end, and it is broken into '+p.n+' equal lengths, each with its own growth joint: find the growth each joint takes, in millimetres',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r05eng23(qd(x,Q(p.n)),[[x,'one joint is taken to take the whole run’s growth'],[qm(x,Q(p.n)),'the growth is multiplied by the lengths instead of shared'],[qd(x,Q(2)),'the anchor rule is used, halving the growth whatever the lengths']]));
/* match: the length of two joined strips to the mismatch, length × difference of shares × degrees */
T('5·eng23.match','5·eng23','metres','millimetres','the match technique',
  (q,c)=>{ if(qf(q.v)>50) return null; const all=[]; [[1,0],[1,2],[0,2]].forEach(([i,j])=>[20,30,40,50].forEach(d=>{ const a=M_r05eng23[i], b=M_r05eng23[j]; if((!q.sub||q.sub===a[0]||q.sub===b[0])&&nice(qm(q.v,Q((a[1]-b[1])*d,1000)))) all.push({a,b,d}); })); return all.length?pk(all):null; },
  p=>'that is the length of a strip of '+p.a[0]+', '+p.a[1]+' millionths a degree, glued along a strip of '+p.b[0]+', '+p.b[1]+' millionths a degree, and both warm '+p.d+' degrees: find the mismatch torn across the glue, in millimetres',
  (p,x)=>qm(x,Q((p.a[1]-p.b[1])*p.d,1000)),
  (p,x)=>V_r05eng23(qm(x,Q((p.a[1]-p.b[1])*p.d,1000)),[[qm(x,Q((p.a[1]+p.b[1])*p.d,1000)),'the two shares are added, not taken one from the other'],[qm(x,Q(p.a[1]*p.d,1000)),'only the '+p.a[0]+'’s growth is counted'],[qm(x,Q(p.a[1]-p.b[1],1000)),'the degrees are left out'],[qm(x,Q(p.b[1]*p.d,1000)),'only the '+p.b[0]+'’s growth is counted']]));
//@src
S('5·eng23.s_rail','5·eng23','metres','a long part that warms',()=>{ const [n,s,m]=pk([[10,'a steel rail','steel'],[20,'a steel rail','steel'],[25,'a steel guide bar','steel'],[30,'a run of steel pipe','steel'],[60,'a concrete garden wall','concrete'],[6,'a strip of aluminium trim','aluminium']]), w=pk(WHO); return {v:Q(n),sub:m,story:w+' measures '+s+' at '+AT()+': it is '+n+' metres long.'}; });
S('5·eng23.s_grow','5·eng23','millimetres','growth of a long run',()=>{ const n=pk([6,10,12,18,24]), w=pk(WHO); return {v:Q(n),story:w+' marks the end of a long run of pipe at '+AT()+' and finds that between a cold night and a hot afternoon it has grown '+n+' mm.'}; });
