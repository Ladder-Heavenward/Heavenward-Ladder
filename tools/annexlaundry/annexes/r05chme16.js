/* 5·chme16 How Is Petrol Blended to Its Octane? (chemical engineering, rung 5: whole numbers only).
   Techniques: blend, vapour-pressure, isomerization, alkylation, ring-extraction, cracking, cold-train. Numbers only from the page:
   blending octanes reformate 98, cracked petrol 92, alkylate 95, isomerate 88, light naphtha 70, target 95, half and half;
   each pass bends half the straight chains (a third or a quarter are stated cases); isobutane fed at 8 : 1 (6, 10 and 12 to 1 are
   stated cases); 3 tenths reformate at 4% benzene gives 1.2% (other shares are stated cases); 0.3 kg of steam a kilogram of ethane;
   65% of the ethane breaks each pass, 80% of what breaks becomes ethylene.
   No link: the vapour-pressure technique blends through an index read from a table, and its shares (about 2% and 10%) never come out
   whole. */
//@nl
const W_r05chme16=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* blend: equal volumes of two components, one from the refinery's table: the volume-weighted mean */
nl('5·chme16.mean',{cite:'the blend technique',mk:()=>pick([{h:98,hn:'reformate'},{h:95,hn:'alkylate'},{h:92,hn:'cracked petrol'},{h:88,hn:'isomerate'}]),
  say:(p,x,nm)=>'a blender mixes equal volumes of '+p.hn+', blending octane '+p.h+', and a component whose blending octane is '+nm+'; give the blend’s octane, the mean weighted by volume',
  f:(x,p)=>{ const n=wh(x); return n&&n>=50&&n<=100&&n!==p.h&&(n+p.h)%2===0?Q((p.h+n)/2):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05chme16(Q((p.h+n)/2),[['the two octanes are added and not shared',Q(p.h+n)],['the higher octane is taken for the blend',Q(Math.max(p.h,n))],['the lower octane is taken for the blend',Q(Math.min(p.h,n))],['the gap is halved but not added to the lower',Q(Math.abs(p.h-n)/2)]]); },
  ln:(x,p,r)=>p.h+' × ½ + '+qs(x)+' × ½ = '+r});
/* isomerization: fresh feed n, each pass bends 1 in k of the straight chains reaching it; all are bent in the end, so the recycle is (k − 1)n */
nl('5·chme16.recycle',{cite:'the isomerization technique',mk:()=>({k:pick([2,2,3,4])}),
  say:(p,x,nm)=>'an isomerization unit takes a fresh feed of '+nm+' parts of straight chains, every one bent in the end, and each pass bends '+(p.k===2?'half':p.k===3?'a third':'a quarter')+' of the straight chains that reach it; give the parts sent back round',
  f:(x,p)=>{ const n=wh(x); return n&&n<=5000?Q((p.k-1)*n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r05chme16(Q((p.k-1)*n),[['the reactor feed is given, not the recycle',Q(p.k*n)],['the recycle is taken as the fresh feed',p.k===2?null:Q(n)],['the fresh feed is added to the reactor feed, not taken off it',Q(p.k*n+n)],['nothing is taken to be sent back',null],['the fresh feed is taken off twice',p.k>2?Q((p.k-2)*n):Q(2*n)],['one pass’s bent chains are taken as the recycle',n%p.k===0?Q(n/p.k):null]]); },
  ln:(x,p,r)=>'reactor feed = '+qs(x)+' × '+p.k+' = '+(wh(x)*p.k)+'; recycle = '+(wh(x)*p.k)+' − '+qs(x)+' = '+r});
sd('5·chme16.counts','5·chme16','blending octanes and fresh feeds',()=>pick([pick([70,88,92,90,80,94,96]),pick([70,88,92]),pick([50,100,200,300])]));
//@st
const V_r05chme16=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* blend: litres of a two-part blend to litres of the higher component, from the shares adding to the whole and the octanes to the target */
T('5·chme16.share','5·chme16','litres','litres','the blend technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<2||q.v.p>99999) return null; const k=pk([[98,'reformate',92,'cracked petrol',95],[98,'reformate',70,'light naphtha',91],[98,'reformate',88,'isomerate',93],[95,'alkylate',70,'light naphtha',90],[98,'reformate',88,'isomerate',96]].filter(([h,hn,l,ln,t])=>(q.v.p*(t-l))%(h-l)===0)); return k?{h:k[0],hn:k[1],l:k[2],ln:k[3],t:k[4]}:null; },
  p=>'that is a blend of '+p.hn+', blending octane '+p.h+', and '+p.ln+', blending octane '+p.l+', mixed to '+p.t+', the blend’s octane being the mean weighted by volume: find the '+p.hn+' in it, in litres',
  (p,x)=>Q(x.p*(p.t-p.l),p.h-p.l),
  (p,x)=>V_r05chme16(Q(x.p*(p.t-p.l),p.h-p.l),[[Q(x.p*(p.h-p.t),p.h-p.l),'the share of the other component is given'],[Q(x.p,2),'the two are taken half and half whatever the target'],[x,'the blend is taken as all '+p.hn],[Q(x.p*(p.t-p.l),p.h),'the gap is divided by the higher octane, not the gap between the two']]));
/* alkylation: moles of light pieces an hour to moles of isobutane sent back round, the excess times the fresh feed */
T('5·chme16.excess','5·chme16','moles','moles','the alkylation technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<1) return null; const r=pk([8,8,6,10,12].filter(r=>q.v.p*(r-1)<=60000)); return r?{r}:null; },
  p=>'that is the amount of light pieces with a double bond fed to an alkylation reactor, all of them joined one for one to isobutane, and isobutane is fed at '+p.r+' to 1 so the pieces meet isobutane and not each other: find the isobutane the column sends back round, in moles',
  (p,x)=>qm(x,Q(p.r-1)),
  (p,x)=>V_r05chme16(qm(x,Q(p.r-1)),[[qm(x,Q(p.r)),'the isobutane fed to the reactor is given, not the recycle'],[x,'the isobutane used is given'],[qm(x,Q(p.r+1)),'the isobutane used is added to the feed, not taken off'],[Q(p.r-1),'the fresh pieces are left out']]));
/* ring-extraction: litres of petrol to litres of benzene, the reformate's share times its benzene share */
T('5·chme16.benzene','5·chme16','litres','litres','the ring-extraction technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<10) return null; const k=pk([[3,4],[2,5],[5,2],[4,3],[1,4]].filter(([s,b])=>(q.v.p*s*b)%1000===0&&(q.v.p*b)%100===0&&(q.v.p*s)%10===0)); return k?{s:k[0],b:k[1]}:null; },
  p=>'that is a petrol blend that is '+p.s+' tenth'+(p.s===1?'':'s')+' reformate, and the reformate is '+p.b+' parts benzene in every 100: find the benzene in the blend, in litres',
  (p,x)=>Q(x.p*p.s*p.b,1000),
  (p,x)=>V_r05chme16(Q(x.p*p.s*p.b,1000),[[Q(x.p*p.b,100),'the reformate’s share is left out, as if the blend were all reformate'],[Q(x.p*p.s,10),'the reformate is given, not its benzene'],[Q(x.p,100),'the 1% limit is taken for the benzene'],[Q(x.p*p.s*p.b,100),'the shares are multiplied but the tenths left as whole parts']]));
/* cracking: kilograms of ethane to kilograms of steam mixed with it, 0.3 kg a kilogram */
T('5·chme16.steam','5·chme16','kilograms','kilograms','the cracking technique',
  (q,c)=>q.v.q===1&&q.v.p>=10&&q.v.p<=60000&&q.v.p%10===0?{}:null,
  ()=>'that is the ethane fed to a cracking furnace, thinned with about 3 kilograms of steam for every 10 kilograms of ethane: find the steam, in kilograms',
  (p,x)=>qm(x,Q(3,10)),
  (p,x)=>V_r05chme16(qm(x,Q(3,10)),[[qm(x,Q(3)),'3 for every 10 is read as 3 for every 1'],[qm(x,Q(13,10)),'the ethane is added to the steam'],[qm(x,Q(10,3)),'the ethane is divided by the share, not multiplied'],[qm(x,Q(7,10)),'the share left after the steam is taken']]));
/* cold-train: tonnes of fresh ethane to tonnes of ethylene with the unbroken ethane sent round, 80% of all that breaks */
T('5·chme16.ethylene','5·chme16','tonnes','tonnes','the cold-train technique',
  (q,c)=>q.v.q===1&&q.v.p>=5&&q.v.p<=60000&&q.v.p%5===0?{}:null,
  ()=>'that is the fresh ethane fed to a cracker; each pass breaks 65 parts in every 100 of the ethane entering the furnace, 80 parts in every 100 of what breaks becomes ethylene, and the unbroken ethane is sent back round until all of it breaks: find the ethylene made, in tonnes',
  (p,x)=>qm(x,Q(4,5)),
  (p,x)=>V_r05chme16(qm(x,Q(4,5)),[[qm(x,Q(52,100)),'only one pass is counted, as if nothing were sent round'],[qm(x,Q(65,100)),'the share broken each pass is taken as the ethylene'],[x,'all the ethane is taken to become ethylene'],[qm(x,Q(1,5)),'the part that does not become ethylene is given']]));
//@src
S('5·chme16.s_tank','5·chme16','litres','a tank of blended petrol',()=>{ const n=pk([1000,2000,5000,10000,20000,50000]), w=pk(WHO); return {v:Q(n),story:w+' reads the meter on a blend header at a tank farm at '+AT()+': '+n.toLocaleString('en-US')+' litres of petrol.'}; });
S('5·chme16.s_ethane','5·chme16','tonnes','ethane for a cracker',()=>{ const n=pk([50,100,200,250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads the fresh ethane piped to a cracker at '+AT()+' in a day: '+n.toLocaleString('en-US')+' tonnes.'}; });
