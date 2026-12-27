/* 7·marine How Are Boats Built Plank by Plank? (boats and ships). Techniques: lapped-plank, edge-to-edge, glued-strip, moulded-hull,
   rig-naming, square-rig. Numbers only from the page: planks 140 mm with a 20 mm lap show 120 mm; a girth of 1,200 mm in 10 strakes;
   a rivet every 80 mm, 50 on a 4 m lap, nine laps each side; frames every 300 mm on 9 m, 31 frames; 2,400 mm in 16 planks of 150 mm;
   two fastenings per plank per frame; 16 seams of 9 m each side; moulds every 250 mm on 5 m, 19 between the ends; 78 glued edges of 5 m;
   3 kg of glass at 30% (10 kg, 7 of resin) and 60% (5 kg, 2 of resin); sails 25 + 15 and 20 + 12 + 8 square metres; three masts of five
   square sails, 1,500 square metres, 100 each. Other lengths, girths and shares are teaching cases.
   New unit: planks, a count of planking runs (strakes, planks or strips: one unit for the count, the kind said in the sentence); it leads
   in from millimetres and out to metres. Counts of frames, rivets and fastenings go as number links.
   All techniques linked. */
//@nl
const W3_r07marine=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=1?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* edge-to-edge and glued-strip: frames every k mm with one at each end are spaces + 1; moulds between fixed end pieces are spaces − 1 */
nl('7·marine.frames',{cite:'the edge-to-edge technique',mk:()=>({k:pick([250,300,400,500]),m:pick([0,1])}),
  say:(p,x,nm)=>'a hull '+nm+' m long is set up on its keel with '+(p.m?'frames every '+p.k+' mm from bow to stern, one standing at each end as well; give how many frames it takes':'temporary moulds every '+p.k+' mm, the stem and stern pieces standing at the two ends; give how many moulds stand between the ends'),
  f:(x,p)=>{ if(!qpos(x)) return null; const s=qm(x,Q(1000,p.k)); if(s.q!==1||s.p<4||s.p>990) return null; return Q(p.m?s.p+1:s.p-1); },
  w:(x,p)=>{ const s=qm(x,Q(1000,p.k)); if(s.q!==1) return []; const n=s.p, r=p.m?n+1:n-1; return W3_r07marine(Q(r),[['the spaces are counted, not the '+(p.m?'frames':'moulds'),n],[p.m?'the frame at one end is forgotten':'the stem and stern pieces are counted as moulds',p.m?n:n+1],[p.m?'a frame is taken off for the ends, as if they held none':'one end piece is counted as a mould',p.m?n-1:n],[p.m?'a frame is added at each end on top of the spaces':'one is taken off for each end twice over',p.m?n+2:n-2]]); },
  ln:(x,p,r)=>qs(x)+' m = '+qs(qm(x,Q(1000)))+' mm, ÷ '+p.k+' = '+qs(qm(x,Q(1000,p.k)))+' spaces, '+(p.m?'+ 1':'− 1')+' = '+r});
/* lapped-plank: n strakes each side make n − 1 laps each side, a rivet every 80 mm along each lap */
nl('7·marine.rivets',{cite:'the lapped-plank technique',mk:()=>pick([{L:'2.4',k:30},{L:'3.2',k:40},{L:'4',k:50},{L:'4.8',k:60}]),
  say:(p,x,nm)=>'a lapped hull has '+nm+' strakes each side from keel to top edge, each strake riveted to the one below through a lap '+p.L+' m long with a copper rivet every 80 mm; give the rivets in the whole hull, both sides',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=3&&(n-1)*2*p.k<=999?Q((n-1)*2*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07marine(Q((n-1)*2*p.k),[['a lap is counted for every strake, not between strakes',n*2*p.k],['one side is counted only',(n-1)*p.k],['the laps are counted, not the rivets along them',(n-1)*2],['a rivet is added at the start of every lap',(n-1)*2*(p.k+1)]]); },
  ln:(x,p,r)=>'('+qs(x)+' − 1) laps × 2 sides × '+p.k+' rivets = '+r});
/* edge-to-edge: n planks each side, F frames, two fastenings per plank per frame, one side */
nl('7·marine.fasten',{cite:'the edge-to-edge technique',mk:()=>({F:pick([11,13,16,21,31])}),
  say:(p,x,nm)=>'a smooth-planked hull has '+nm+' planks each side, keel to top edge, each running its full length across '+p.F+' frames and fastened with two fastenings to every frame it crosses; give the fastenings on one side',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=2&&n*p.F*2<=999?Q(n*p.F*2):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W3_r07marine(Q(n*p.F*2),[['one fastening is taken per plank per frame',n*p.F],['both sides are counted',n*p.F*4],['the spaces between frames are counted, not the frames',n*(p.F-1)*2],['the frames are added, not multiplied',(n+p.F)*2]]); },
  ln:(x,p,r)=>qs(x)+' × '+p.F+' × 2 = '+r});
sd('7·marine.counts','7·marine','strakes, planks and hull lengths',()=>pick([pick([4,5,6,9]),pick([5,6,8,10,12,16])]));
//@st
const D3_r07marine=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r07marine=(a,b)=>qa(a,qn(b));
SING['planks']='plank';
/* lapped-plank: a plank's width to the width it shows, the lap hidden under the next strake */
T('7·marine.shown','7·marine','millimetres','millimetres','the lapped-plank technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<60||q.v.p>400) return null; const L=pk([15,20,25]); return {L}; },
  p=>'that is the width of a plank for a lapped hull, and each strake overlaps the one below by a lap of '+p.L+' mm, hidden under the next strake: find the width each strake shows, in millimetres',
  (p,x)=>SUB_r07marine(x,Q(p.L)),
  (p,x)=>D3_r07marine(SUB_r07marine(x,Q(p.L)),[[qa(x,Q(p.L)),'the lap is added, not taken away'],[SUB_r07marine(x,Q(2*p.L)),'the lap is taken off at both edges'],[x,'the lap is left out']]),{par:1});
/* lapped-plank and edge-to-edge: the width a plank shows to the planks each side, girth ÷ width shown */
T('7·marine.strakes','7·marine','millimetres','planks','the lapped-plank technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const G=pk([900,1000,1200,1500,1800,2400].filter(G=>G%q.v.p===0&&G/q.v.p>=3&&G/q.v.p<=40)); return G?{G}:null; },
  p=>'that is the width each plank shows on a planked hull, and the hull’s girth from keel to top edge is '+p.G.toLocaleString('en-US')+' mm: find how many planks, each a run from bow to stern, it takes each side',
  (p,x)=>Q(p.G/x.p),
  (p,x)=>D3_r07marine(Q(p.G/x.p),[[Q(p.G/x.p+1),'one is added, as if counting the edges, not the planks'],[Q(2*p.G/x.p),'both sides are counted'],[Q(p.G/x.p-1),'the laps are counted, not the strakes']]));
/* edge-to-edge: planks each side to metres of seam to caulk, both sides, each plank the hull's full length */
T('7·marine.seam','7·marine','planks','metres','the edge-to-edge technique',
  q=>{ if(q.v.q!==1||q.v.p<2||q.v.p>60) return null; const L=pk([6,8,9,10,12]); return {L}; },
  p=>'that is how many planks a smooth-planked hull has each side, keel to top edge, each running the hull’s full '+p.L+' m, and each plank’s lower edge is a seam to caulk, against the plank below or the keel: find the metres of seam to caulk on both sides',
  (p,x)=>qm(x,Q(2*p.L)),
  (p,x)=>D3_r07marine(qm(x,Q(2*p.L)),[[qm(x,Q(p.L)),'one side is counted only'],[qm(x,Q(2)),'the length of the hull is left out'],[qm(SUB_r07marine(x,Q(1)),Q(2*p.L)),'the seam against the keel is forgotten']]));
/* glued-strip: strips across the whole hull, each glued to the one before, to metres of glued edge */
T('7·marine.glued','7·marine','planks','metres','the glued-strip technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<3||q.v.p>200) return null; const L=pk([4,5,6]); return {L}; },
  p=>'that is how many narrow strips run across a strip-built hull from one top edge to the other, each '+p.L+' m long and glued edge to edge to the one before: find the metres of glued edge',
  (p,x)=>qm(SUB_r07marine(x,Q(1)),Q(p.L)),
  (p,x)=>D3_r07marine(qm(SUB_r07marine(x,Q(1)),Q(p.L)),[[qm(x,Q(p.L)),'every strip is counted as a glued edge, the first too'],[qm(SUB_r07marine(x,Q(1)),Q(2*p.L)),'the edges are counted on both sides, though the strips already run right across'],[SUB_r07marine(x,Q(1)),'the strips’ length is left out']]));
/* moulded-hull: kilograms of glass to the whole hull's kilograms at a glass share of s percent */
T('7·marine.whole','7·marine','kilograms','kilograms','the moulded-hull technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk([30,40,60].filter(s=>nice(qm(q.v,Q(100,s)))&&qf(q.v)<=600)); return s?{s}:null; },
  p=>'that is the weight of glass fibre laid into a hull mould, and the glass makes '+p.s+'% of the finished hull’s weight, the rest resin: find the weight of the whole hull in kilograms',
  (p,x)=>qm(x,Q(100,p.s)),
  (p,x)=>D3_r07marine(qm(x,Q(100,p.s)),[[qm(x,Q(p.s,100)),'the share is multiplied in, not divided'],[qm(x,Q(100-p.s,p.s)),'the resin is found, not the whole'],[qm(x,Q(100,100-p.s)),'the resin’s share is used as the glass share'],[qa(x,Q(p.s)),'the share is added as kilograms']]));
/* moulded-hull: kilograms of glass to kilograms of resin, the rest of the whole */
T('7·marine.resin','7·marine','kilograms','kilograms','the moulded-hull technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const s=pk([30,40,60].filter(s=>nice(qm(q.v,Q(100-s,s)))&&qf(q.v)<=600)); return s?{s}:null; },
  p=>'that is the weight of glass fibre laid into a hull mould, and the glass makes '+p.s+'% of the finished hull’s weight, the rest resin: find the weight of resin in kilograms',
  (p,x)=>qm(x,Q(100-p.s,p.s)),
  (p,x)=>D3_r07marine(qm(x,Q(100-p.s,p.s)),[[qm(x,Q(100,p.s)),'the whole hull is given, not the resin'],[qm(x,Q(100-p.s,100)),'the resin share is taken of the glass'],[qm(x,Q(p.s,100-p.s)),'the glass and resin shares are swapped']]));
/* rig-naming: the largest sail's square metres to its share of all the sail, in percent */
T('7·marine.share','7·marine','square metres','percent','the rig-naming technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>200) return null; const c2=pk([[15,'a jib of 15 square metres'],[20,'a jib and a mizzen of 20 square metres together'],[10,'a jib of 10 square metres'],[30,'a jib and a mizzen of 30 square metres together']].filter(([R])=>{ const v=qm(qd(q.v,qa(q.v,Q(R))),Q(100)); return nice(v)&&qf(q.v)>R/2; })); return c2?{R:c2[0],t:c2[1]}:null; },
  p=>'that is the area of the largest sail of a fore-and-aft rig, and besides it the rig sets '+p.t+': find the largest sail’s share of all the sail, in percent',
  (p,x)=>qm(qd(x,qa(x,Q(p.R))),Q(100)),
  (p,x)=>D3_r07marine(qm(qd(x,qa(x,Q(p.R))),Q(100)),[[qm(qd(Q(p.R),qa(x,Q(p.R))),Q(100)),'the other sails’ share is given'],[qm(qd(x,Q(p.R)),Q(100)),'the largest sail is set over the rest, not over all the sail'],[qd(x,qa(x,Q(p.R))),'the share is left as a fraction, not turned into percent']]));
/* square-rig: a ship's whole sail area to the average area of one square sail, masts × sails a mast */
T('7·marine.square','7·marine','square metres','square metres','the square-rig technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const c2=pk([[2,4],[2,5],[3,4],[3,5],[3,6],[4,5]].filter(([m,k])=>{ const v=qd(q.v,Q(m*k)); return nice(v)&&qf(v)>=10&&qf(v)<=300; })); return c2?{m:c2[0],k:c2[1]}:null; },
  p=>'that is the whole area of the square sails of a ship with '+p.m+' masts, '+p.k+' square sails hung from yards on each mast: find the area of one sail on the average, in square metres',
  (p,x)=>qd(x,Q(p.m*p.k)),
  (p,x)=>D3_r07marine(qd(x,Q(p.m*p.k)),[[qd(x,Q(p.m)),'the area is shared among the masts only'],[qd(x,Q(p.k)),'the sails of one mast are taken as all the sails'],[qd(x,Q(p.m+p.k)),'the masts and sails a mast are added, not multiplied']]));
//@src
S('7·marine.s_plank','7·marine','millimetres','a plank for a hull',()=>{ const n=pk([100,120,140,150,160,200]), w=pk(WHO); return {v:Q(n),story:w+' cuts a plank for a small wooden hull at '+AT()+': it is '+n+' mm wide.'}; });
S('7·marine.s_glass','7·marine','kilograms','glass for a moulded hull',()=>{ const n=pk([3,6,9,12,15,24]), w=pk(WHO); return {v:Q(n),story:w+' weighs out the glass fibre for one moulded hull at '+AT()+': '+n+' kilograms.'}; });
S('7·marine.s_strips','7·marine','planks','strips across a canoe',()=>{ const n=pk([64,79,80,96,100]), w=pk(WHO); return {v:Q(n),story:w+' counts the planks of a strip-built canoe at '+AT()+', narrow cedar strips glued edge to edge across the hull: '+n+' planks.'}; });
S('7·marine.s_sail','7·marine','square metres','a ship’s square sails',()=>{ const n=pk([600,900,1200,1500,1800]), w=pk(WHO); return {v:Q(n),story:w+' reads the sail plan of a sail-training ship at '+AT()+': its square sails come to '+n.toLocaleString('en-US')+' square metres.'}; });
