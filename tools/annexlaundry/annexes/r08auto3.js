/* 8·auto3 How Much Earth Can a Fleet Move in a Day? (road vehicles, rung 8). Techniques: state, pass, round, match, rolling.
   Numbers only from the page: a cubic metre of earth is 2.0 t in the bank, 1.6 t loose, 2.2 t packed; bucket drops 2.0 m³ loose a pass,
   20 s a pass, 40 s to swap trucks; truck 24 t, 16 m³ heaped; haul 1.5 km at 18 km/h loaded and 22.5 km/h back, 1 minute to tip and turn,
   3 minutes to load; drum 2.1 m with 0.1 m overlap, four fifths of the time rolling, layers 0.25 m, 6 passes, a roller 200 m³ an hour.
   Other trucks, roads and rollers are made-up cases, said as cases. All techniques linked. */
//@nl
const W3_r08auto3=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* match: trucks times the time to load one, over the truck’s round */
nl('8·auto3.match',{cite:'the match technique',mk:()=>pick([{l:3,r:13},{l:3,r:12},{l:2,r:9},{l:4,r:11},{l:3,r:10},{l:5,r:12}]),
  say:(p,x,nm)=>'a digger loads a truck in '+p.l+' minutes and each truck’s round is '+p.r+' minutes; with '+nm+' trucks, give the match',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=12?Q(n*p.l,p.r):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08auto3(Q(n*p.l,p.r),[['the match is turned upside down',Q(p.r,n*p.l)],['the trucks are left out, as if one truck ran',Q(p.l,p.r)],['the round is set over the loading time, as for the trucks needed',Q(n*p.r,p.l)],['the trucks are set over the round',Q(n,p.r)]]); },
  ln:(x,p,r)=>'match = '+qs(x)+' × '+p.l+' ÷ '+p.r+' = '+r});
/* rolling: rollers needed are the packed fill arriving over one roller’s output, rounded up */
nl('8·auto3.rollers',{cite:'the rolling technique',mk:()=>({R:pick([150,200,240])}),
  say:(p,x,nm)=>'trucks bring fill of '+nm+' packed cubic metres an hour, and one roller finishes '+p.R+' packed cubic metres an hour; give the rollers needed',
  f:(x,p)=>{ const n=wh(x); return n&&n>=20&&n<=999?Q(Math.ceil(n/p.R)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.R); return W3_r08auto3(Q(r),[['the count is rounded down, so the fill outruns the rollers',Q(Math.floor(n/p.R))],['a spare roller is added though the count already keeps up',Q(r+1)],['the share is given as it stands, not as whole rollers',qd(x,Q(p.R))],['the output is set over the fill',Q(Math.ceil(p.R/n))]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.R+', rounded up = '+r});
sd('8·auto3.counts','8·auto3','trucks and fill arriving',()=>pick([pick([3,4,5,6]),pick([150,170,187,200,300,450])]));
//@st
const V3_r08auto3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* state: cubic metres of earth in one state to another, through the mass, density in the first over density in the second */
T('8·auto3.state','8·auto3','cubic metres','cubic metres','the state technique',
  (q,c)=>{ const G='as it lies in the ground', L='heaped loose in a truck', P='rolled hard in a fill', S=[[G,Q(2),L,Q(8,5)],[G,Q(2),P,Q(11,5)],[L,Q(8,5),G,Q(2)],[L,Q(8,5),P,Q(11,5)],[P,Q(11,5),G,Q(2)]], D={'2':'2.0','8/5':'1.6','11/5':'2.2'};
    const m=pk(S.filter(s=>{ const v=qm(q.v,qd(s[1],s[3])); return nice(v)&&qf(v)<=60000; })); return m?{a:m[0],da:m[1],b:m[2],db:m[3],sa:D[qs(m[1])],sb:D[qs(m[3])]}:null; },
  p=>'that is a volume of earth '+p.a+', where a cubic metre of it has a mass of '+p.sa+' t; a cubic metre '+p.b+' has '+p.sb+' t, and digging and rolling keep the mass: find its volume '+p.b+', in cubic metres',
  (p,x)=>qm(x,qd(p.da,p.db)),
  (p,x)=>V3_r08auto3(qm(x,qd(p.da,p.db)),[[qm(x,qd(p.db,p.da)),'the densities are set the wrong way up'],[x,'the volume is taken to stay the same'],[qm(x,p.da),'the mass in tonnes is given as the volume']]));
SING['bucket passes']='bucket pass';
/* pass: tonnes a truck may carry to the bucket passes that fill it, the lesser load over a pass, rounded down */
T('8·auto3.passes','8·auto3','tonnes','bucket passes','the pass technique',
  (q,c)=>{ if(qf(q.v)<8||qf(q.v)>60) return null; const t=qf(q.v); const m=pk([[16,2],[12,2],[20,2],[16,3],[20,3],[12,3]].filter(([V,P])=>{ const a=t/1.6, n=Math.floor(Math.min(a,V)/P+1e-9), o=Math.floor(Math.max(a,V)/P+1e-9); return n>=2&&n!==o; })); return m?{V:m[0],P:m[1]}:null; },
  p=>'that is the weight a truck may carry; its body holds '+p.V+' m³ heaped, a cubic metre of loose earth is 1.6 t, and each bucket pass drops '+p.P+' m³ loose, the last pass not taking the truck over either limit: find the passes that fill it',
  (p,x)=>Q(Math.floor(Math.min(qf(x)/1.6,p.V)/p.P+1e-9)),
  (p,x)=>{ const a=qf(x)/1.6, L=Math.min(a,p.V), r=Math.floor(L/p.P+1e-9); return V3_r08auto3(Q(r),[[Q(Math.floor(Math.max(a,p.V)/p.P+1e-9)),'the other limit is used, the one reached later'],[Q(Math.ceil(L/p.P-1e-9)),'the passes are rounded up, taking the truck over its limit'],[Q(Math.floor(qf(x)/p.P+1e-9)),'the tonnes are taken as cubic metres'],[Q(r+1),'one more pass is counted to heap it'],[Q(r-1),'the last pass is left off though it fits']]); },{par:1});
/* pass: bucket passes to seconds to load a truck, passes times the cycle plus the swap */
T('8·auto3.load','8·auto3','bucket passes','seconds','the pass technique',
  (q,c)=>q.v.q===1&&q.v.p>=1&&q.v.p<=15?pk([{c:20,s:40},{c:25,s:40},{c:30,s:40},{c:20,s:10}]):null,
  p=>'that is the bucket passes that fill one truck, each pass, dig, swing, dump and swing back, taking '+p.c+' s, and swapping one truck for the next taking '+p.s+' s'+(p.s===10?' with trucks parked on both sides':'')+': find the seconds to load a truck',
  (p,x)=>qa(qm(x,Q(p.c)),Q(p.s)),
  (p,x)=>V3_r08auto3(qa(qm(x,Q(p.c)),Q(p.s)),[[qm(x,Q(p.c)),'the swap is left out'],[qm(x,Q(p.c+p.s)),'the swap is counted for every pass'],[qa(qm(qa(x,Q(1)),Q(p.c)),Q(p.s)),'one pass too many is counted'],[qa(qm(x,Q(p.c)),Q(2*p.s)),'the swap is counted twice, once for each truck']]),{par:1});
/* round: kilometres of haul road one way to minutes for a truck’s round, fixed times plus each leg over its speed */
T('8·auto3.round','8·auto3','kilometres','minutes','the round technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=20)) return null; const m=pk([[18,Q(45,2),3],[20,Q(30),3],[15,Q(30),4],[12,Q(24),3],[18,Q(45,2),4]].filter(([a,b])=>nice(qm(q.v,qa(Q(60,a),qd(Q(60),b)))))); return m?{u:m[0],d:m[1],l:m[2]}:null; },
  p=>'that is the length of a haul road, one way; a truck loads in '+p.l+' minutes, climbs it loaded at '+p.u+' km/h, tips and turns in 1 minute, and comes back empty at '+(qe(p.d,Q(45,2))?'22.5':qs(p.d))+' km/h: find its round in minutes',
  (p,x)=>qa(Q(p.l+1),qm(x,qa(Q(60,p.u),qd(Q(60),p.d)))),
  (p,x)=>{ const t=qm(x,qa(Q(60,p.u),qd(Q(60),p.d))); return V3_r08auto3(qa(Q(p.l+1),t),[[t,'only the haul and the return are counted'],[qa(Q(p.l+1),qm(x,Q(120,p.u))),'the way back is timed at the loaded speed'],[qa(Q(p.l+1),qm(x,Q(60,p.u))),'the empty return is left out'],[qa(Q(p.l+1),qm(x,qa(Q(1,p.u),qd(Q(1),p.d)))),'the hours are not turned into minutes']]); },{par:1});
/* match: minutes of a truck’s round to the trucks one digger needs, the round over the time to load one */
T('8·auto3.trucks','8·auto3','minutes','trucks','the match technique',
  (q,c)=>{ if(!(qf(q.v)>=4&&qf(q.v)<=60)) return null; const l=pk([2,3,4,5].filter(l=>nice(qd(q.v,Q(l)))&&qf(q.v)>l)); return l?{l}:null; },
  p=>'that is a truck’s round, from the start of one loading to the start of the next, and the digger loads a truck every '+p.l+' minutes, so the count may come out between two whole numbers: find the trucks it needs',
  (p,x)=>qd(x,Q(p.l)),
  (p,x)=>V3_r08auto3(qd(x,Q(p.l)),[[qd(Q(p.l),x),'the time to load is set over the round'],[qd(qa(x,Q(-p.l)),Q(p.l)),'the loading is left out of the round'],[qm(x,Q(p.l)),'the round is multiplied by the loading time']]));
/* rolling: kilometres an hour of a roller to packed cubic metres finished in an hour */
T('8·auto3.roll','8·auto3','kilometres an hour','cubic metres','the rolling technique',
  (q,c)=>{ if(!(qf(q.v)>0&&qf(q.v)<=12)) return null; const m=pk([[Q(1,4),6],[Q(1,4),8],[Q(1,5),4],[Q(3,10),6],[Q(1,4),4]].filter(([h,n])=>nice(qm(q.v,Q(1600*h.p,h.q*n))))); return m?{h:m[0],n:m[1]}:null; },
  p=>'that is the speed of a roller whose drum is 2.1 m wide, each run overlapping the last by 0.1 m, rolling four fifths of the time; the trial strip asks for '+p.n+' passes in layers '+(p.h.p/p.h.q)+' m thick when packed: find the packed cubic metres it finishes in an hour',
  (p,x)=>qm(x,Q(1600*p.h.p,p.h.q*p.n)),
  (p,x)=>V3_r08auto3(qm(x,Q(1600*p.h.p,p.h.q*p.n)),[[qm(x,Q(1680*p.h.p,p.h.q*p.n)),'the overlap is not taken off the width'],[qm(x,Q(1600*p.h.p,p.h.q)),'the passes are forgotten'],[qm(x,Q(2000*p.h.p,p.h.q*p.n)),'the turning time is not taken off']]));
//@src
S('8·auto3.s_truck','8·auto3','tonnes','a dump truck’s limit',()=>{ const n=pk([18,20,24,30,36]), w=pk(WHO); return {v:Q(n),story:w+' reads the plate on a dump truck at '+AT()+': it may carry '+n+' tonnes.'}; });
S('8·auto3.s_cut','8·auto3','cubic metres','earth to cut from a hill',()=>{ const n=pk([400,800,1000,1200,2000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads from the plans at '+AT()+' that a cutting takes '+n.toLocaleString('en-US')+' cubic metres of earth from the hill, as it lies in the ground.'}; });
S('8·auto3.s_road','8·auto3','kilometres','a haul road',()=>{ const n=pk([[Q(1),'1 kilometre'],[Q(3,2),'1.5 kilometres'],[Q(2),'2 kilometres'],[Q(3),'3 kilometres']]), w=pk(WHO); return {v:n[0],story:w+' paces out the haul road from a cutting to a fill at '+AT()+': '+n[1]+' one way.'}; });
