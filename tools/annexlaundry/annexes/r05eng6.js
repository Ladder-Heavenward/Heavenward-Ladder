/* 5·eng6 How Does a Small Source Meet a Large Peak? (engineering, rung 5). Techniques: average, store, store-choice, buffer.
   Numbers only from the page: hoses 30 litres a minute for 10 minutes an hour, pump 5 a minute, 1/6 of the peak; steam 40 kg a
   minute for 15 of 60 minutes, boiler 10, store (40 − 10) × 15 = 450, 1/4 of the peak; a cold store of 4,800 kJ leaking 200 kJ an
   hour lasts 24 hours; loaves 8 a minute for 20 minutes against an oven of 2, shelf 120. Other rates and cycles are stated cases.
   No new units. All techniques linked. */
//@nl
const W_r05eng6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||qe(q,r)||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const OK_r05eng6=v=>v&&v.p>0&&v.p<=999&&v.q<=12?v:null;
/* average: the steady source as a share of the peak rate is the busy minutes over the whole cycle */
nl('5·eng6.share',{cite:'the average technique',mk:()=>({c:pick([30,60,120])}),
  say:(p,x,nm)=>'a demand runs at its peak rate for '+nm+' minutes of every '+p.c+'-minute cycle and draws nothing in between; give the share of the peak rate a steady source needs',
  f:(x,p)=>qpos(x)&&qlt(x,Q(p.c))?OK_r05eng6(qd(x,Q(p.c))):null,
  w:(x,p)=>W_r05eng6(qd(x,Q(p.c)),[['the busy minutes are set over the quiet ones, not the whole cycle',qd(x,qsub(Q(p.c),x))],['the quiet share of the cycle is given',qsub(Q(1),qd(x,Q(p.c)))],['the cycle is put over the busy minutes',qd(Q(p.c),x)]]),
  ln:(x,p,r)=>'source ÷ peak = busy ÷ cycle = '+qs(x)+' ÷ '+p.c+' = '+r});
/* buffer: a shelf holds the excess rate times the rush's length */
nl('5·eng6.shelf',{cite:'the buffer technique',mk:()=>({r:pick([1,2,3]),t:pick([10,20,30])}),
  say:(p,x,nm)=>'in a rush a shop sells '+nm+' loaves a minute for '+p.t+' minutes while its oven bakes '+p.r+' a minute; give how many loaves the shelf must hold',
  f:(x,p)=>qpos(x)&&qlt(Q(p.r),x)&&x.q<=12?OK_r05eng6(qm(qsub(x,Q(p.r)),Q(p.t))):null,
  w:(x,p)=>W_r05eng6(qm(qsub(x,Q(p.r)),Q(p.t)),[['the shelf is sized for the whole rush, though the oven keeps baking',qm(x,Q(p.t))],['the oven’s loaves are added, not taken off',qm(qa(x,Q(p.r)),Q(p.t))],['the excess rate is not multiplied by the rush’s length',qsub(x,Q(p.r))]]),
  ln:(x,p,r)=>'(rush − oven) × length = ('+qs(x)+' − '+p.r+') × '+p.t+' = '+r});
sd('5·eng6.counts','5·eng6','busy minutes and rates',()=>pick([5,6,8,10,12,15,20,30]));
//@st
const V_r05eng6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r05eng6=(a,b)=>qa(a,qm(b,Q(-1)));
/* average: litres a minute of a peak draw to litres a minute of the steady pump, the draw over the whole cycle */
T('5·eng6.avg','5·eng6','litres a minute','litres a minute','the average technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; if(qf(q.v)>5000) return null; const m=pk([[10,60],[15,60],[20,60],[5,30],[10,30],[30,120]].filter(([b,cy])=>nice(qd(qm(q.v,Q(b)),Q(cy))))); return m?{b:m[0],c:m[1]}:null; },
  p=>'that is the draw of hoses that run for '+p.b+' minutes in each cycle of '+p.c+' minutes and draw nothing between; a steady pump filling a tank need give only the average, all the draw over the cycle divided by its length: find the pump’s rate in litres a minute',
  (p,x)=>qd(qm(x,Q(p.b)),Q(p.c)),
  (p,x)=>V_r05eng6(qd(qm(x,Q(p.b)),Q(p.c)),[[x,'the pump is sized for the peak'],[qm(x,Q(p.b)),'the cycle’s total is not divided by its length'],[qd(qm(x,Q(p.b)),Q(p.c-p.b)),'the quiet minutes alone are used for the cycle']]));
/* store: litres a minute of a steady source to litres of store, the excess rate times the peak's length */
T('5·eng6.store','5·eng6','litres a minute','litres','the store technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const m=pk([[20,30],[30,10],[40,15],[60,10],[50,20],[100,5],[200,3],[500,2],[10,30],[5,60]].filter(([D,t])=>qf(q.v)<D&&nice(qm(SUB_r05eng6(Q(D),q.v),Q(t))))); return m?{D:m[0],t:m[1]}:null; },
  p=>'that is the rate of a steady pump filling a tank, and the demand draws '+p.D+' litres a minute for '+p.t+' minutes at its longest peak while the pump keeps running; the tank covers only what the demand takes beyond the pump: find the store it needs, in litres',
  (p,x)=>qm(SUB_r05eng6(Q(p.D),x),Q(p.t)),
  (p,x)=>V_r05eng6(qm(SUB_r05eng6(Q(p.D),x),Q(p.t)),[[Q(p.D*p.t),'the store is sized for the whole peak, though the pump keeps running'],[qm(x,Q(p.t)),'the pump’s own share is counted, not the excess'],[qm(qa(Q(p.D),x),Q(p.t)),'the pump is added to the demand']]));
/* store-choice: kilojoules in a store to hours it lasts, its contents over its draw */
T('5·eng6.last','5·eng6','kilojoules','hours','the store-choice technique',
  (q,c)=>{ if(!(q.v.p>0)) return null; const L=pk([5,10,20,50,100,200,250,400,500].filter(L=>nice(qd(q.v,Q(L)))&&qf(q.v)/L<=200&&qf(q.v)/L>=1/2)); return L?{L}:null; },
  p=>'that is the cold a container’s frozen walls store, and heat leaks in at '+p.L+' kilojoules an hour; a full store left to serve alone lasts its contents over its draw: find how long it keeps the load cold, in hours',
  (p,x)=>qd(x,Q(p.L)),
  (p,x)=>V_r05eng6(qd(x,Q(p.L)),[[qd(Q(p.L),x),'the draw is put over the contents'],[qm(qd(x,Q(p.L)),Q(60)),'the hours are turned into minutes by mistake'],[SUB_r05eng6(x,Q(p.L)),'one hour’s leak is taken off the store']]));
//@src
S('5·eng6.s_hose','5·eng6','litres a minute','hoses in a market garden',()=>{ const n=pk([20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+'’s hoses at '+AT()+' draw '+n+' litres a minute while they run.'}; });
S('5·eng6.s_wash','5·eng6','litres a minute','a wash bay’s hoses',()=>{ const n=pk([12,24,36,48,90]), w=pk(WHO); return {v:Q(n),story:w+' times the hoses of a wash bay at '+AT()+': while they run they draw '+n+' litres a minute.'}; });
S('5·eng6.s_cold','5·eng6','kilojoules','a container with frozen walls',()=>{ const n=pk([1200,2400,3600,4800,6000]), w=pk(WHO); return {v:Q(n),story:w+' freezes the walls of a food container at '+AT()+'; they store '+n.toLocaleString('en-US')+' kilojoules of cold.'}; });
