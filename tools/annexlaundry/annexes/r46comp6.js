/* 46·comp6 How Does a Message Find Its Way Across a Network? (computing). Techniques: neighbour-shout, referral, three-address,
   ask-when-needed, flood-search, wrapping, crawl. Numbers only from the page: a neighbour-table line kept a few minutes; www.example.org
   in 3 asks, mail.example.org in 1 with the referral kept; a tree of depth d, two branches a split: d · 2ᵈ crossings one copy each,
   2ᵈ⁺¹ − 2 along the group tree (24 and 14 at depth 3); a request flooded once per sensor, the reply one message a hop; d neighbours
   and hop limit h, 4 + 4 · 3 + … + 4 · 3⁶ = 4 · 1093; a size limit of 1500 bytes less 20 + 8 + 32 outer and 40 inner headers;
   10 000 pages at one second a call, 10 000 s, about 2.8 hours. Minutes kept, sensor counts and page counts are made-up cases.
   All techniques linked. */
//@nl
const W_r46comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* neighbour-shout: each line is kept k minutes, so steady traffic shouts once every k minutes */
nl('46·comp6.shouts',{cite:'the neighbour-shout technique',mk:()=>({k:pick([2,4,5,10,20])}),
  say:(p,x,nm)=>'a laptop sends to one printer on its wire steadily for '+nm+' minutes, and keeps each neighbour-table line for '+p.k+' minutes, shouting again when it runs out; give the shouts it makes',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(Math.ceil(n/p.k)):null; },
  w:(x,p)=>{ const n=wh(x), r=Math.ceil(n/p.k); return W_r46comp6(Q(r),[['the line is taken to be kept for ever',1],['the shouts and their answers are counted together',2*r],['one shout a minute is taken',n],['the count is rounded down, leaving out the first shout of the last stretch',Math.floor(n/p.k)]]); },
  ln:(x,p,r)=>qs(x)+' minutes in stretches of '+p.k+': '+r});
/* referral: a name of L levels with the top k levels' referrals kept takes L − k asks */
nl('46·comp6.asks',{cite:'the referral technique',mk:()=>({k:pick([1,2])}),
  say:(p,x,nm)=>'a name has '+nm+' levels below the root, like www.example.org with 3, and the resolver has kept the referral for the top '+(p.k===1?'level':p.k+' levels')+' but nothing below; give the asks it makes',
  f:(x,p)=>{ const L=wh(x); return L&&L>p.k&&L<=12?Q(L-p.k):null; },
  w:(x,p)=>{ const L=wh(x); return W_r46comp6(Q(L-p.k),[['the lookup is started at the root, as if nothing were kept',L],['the kept levels are counted as asks',p.k],['one ask too few, as if the last referral gave the number',L-p.k-1]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r});
/* three-address: one copy to each of the 2ᵈ listeners at depth d crosses d links each */
nl('46·comp6.copies',{cite:'the three-address technique',mk:()=>({}),
  say:(p,x,nm)=>'a stream goes to the listeners at the leaves of a full tree of links, two branches at each split, '+nm+' levels deep; give the link crossings when each listener is sent its own copy',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=7?Q(d*Math.pow(2,d)):null; },
  w:x=>{ const d=wh(x); return W_r46comp6(Q(d*Math.pow(2,d)),[['the group tree’s count is given',Math.pow(2,d+1)-2],['each copy is taken to cross one link',Math.pow(2,d)],['the listeners are taken as 2d',2*d*d]]); },
  ln:(x,p,r)=>qs(x)+' · 2^'+qs(x)+' = '+r});
/* three-address: along the group tree each of its 2ᵈ⁺¹ − 2 links carries one copy */
nl('46·comp6.group',{cite:'the three-address technique',mk:()=>({}),
  say:(p,x,nm)=>'a stream is sent once to a group number, and routers copy it only where a full tree of links, two branches at each split and '+nm+' levels deep, branches; give the link crossings',
  f:x=>{ const d=wh(x); return d&&d>=1&&d<=8?Q(Math.pow(2,d+1)-2):null; },
  w:x=>{ const d=wh(x); return W_r46comp6(Q(Math.pow(2,d+1)-2),[['one copy for each listener on every link of its path is counted',d*Math.pow(2,d)],['only the links to the listeners are counted',Math.pow(2,d)],['the root is counted as a link',Math.pow(2,d+1)-1]]); },
  ln:(x,p,r)=>'2 + 4 + … + 2^'+qs(x)+' = 2^'+(wh(x)+1)+' − 2 = '+r});
/* ask-when-needed: one discovery is a broadcast from every node and the reply one message a hop */
nl('46·comp6.discover',{cite:'the ask-when-needed technique',mk:()=>({h:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a radio network of '+nm+' sensors floods a route request, each sensor rebroadcasting it once, and the target replies along a path of '+p.h+' hops; give the messages the discovery costs',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.h&&n+p.h<=999?Q(n+p.h):null; },
  w:(x,p)=>{ const n=wh(x); return W_r46comp6(Q(n+p.h),[['the reply is left out',n],['the request is taken to cross the path twice',n+2*p.h],['every sensor is taken to reply too',2*n]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.h+' = '+r});
/* flood-search: d + d(d − 1) + … + d(d − 1)^(h − 1) messages a question */
nl('46·comp6.flood',{cite:'the flood-search technique',mk:()=>({d:pick([3,4,5])}),
  say:(p,x,nm)=>'each machine of a network knows '+p.d+' others, and a question is passed to every neighbour but the one it came from, with a hop limit of '+nm+'; give the most messages it costs, where no two paths meet',
  f:(x,p)=>{ const h=wh(x), d=p.d; if(!h||h<2||h>12) return null; const v=d*(Math.pow(d-1,h)-1)/(d-2); return v<=999?Q(v):null; },
  w:(x,p)=>{ const h=wh(x), d=p.d; return W_r46comp6(Q(d*(Math.pow(d-1,h)-1)/(d-2)),[['the last hop alone is counted',d*Math.pow(d-1,h-1)],['each machine is taken to ask all its neighbours, the sender too',Math.pow(d,h)],['one hop fewer is counted',d*(Math.pow(d-1,h-1)-1)/(d-2)],['the neighbours are taken once a hop',d*h]]); },
  ln:(x,p,r)=>p.d+' · ('+(p.d-1)+'^'+qs(x)+' − 1)/('+(p.d-2)+') = '+r});
sd('46·comp6.counts','46·comp6','depths, hop limits and minutes',()=>pick([2,3,4,5,6,7,10,20,30,60]));
//@st
const OK_r46comp6=(v,raw)=>{ if(!v||!(v.p>0)||!nice(v)) return false; let f=qf(v); if(!isFinite(f)) return false; if(raw) return f<=99999&&Math.abs(f*10-Math.round(f*10))<1e-9; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-9; };
const V_r46comp6=(r,c,raw)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46comp6(v,raw)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r46comp6=(a,b)=>qa(a,qn(b));
/* wrapping: a link's size limit to the largest inner packet, less the outer headers */
T('46·comp6.inner','46·comp6','bytes','bytes','the wrapping technique',
  (q,c)=>{ const k=pk([[60,'an outer header of 20 bytes, its port header of 8 and the lock’s 32'],[28,'an outer header of 20 bytes and its port header of 8'],[20,'an outer header of 20 bytes']].filter(([h])=>q.v.q===1&&q.v.p>=500&&q.v.p<=9000&&OK_r46comp6(sub_r46comp6(q.v,Q(h)),1))); return k?{h:k[0],s:k[1]}:null; },
  p=>'that is the size limit of a link that a tunnel crosses, and each inner packet travels as the load of an outer packet with '+p.s+': find the largest inner packet that fits whole, in bytes',
  (p,x)=>sub_r46comp6(x,Q(p.h)),
  (p,x)=>V_r46comp6(sub_r46comp6(x,Q(p.h)),[[x,'the outer headers are taken to cost nothing'],[qa(x,Q(p.h)),'the outer headers are added to the limit'],[sub_r46comp6(x,Q(2*p.h)),'the outer headers are taken off twice, once at each end'],[sub_r46comp6(x,Q(p.h+40)),'the inner packet’s own headers are taken off too']],1),{par:1});
/* crawl: the wait between calls to one host to the hours its pages take, whatever the machine */
T('46·comp6.crawl','46·comp6','seconds','hours','the crawl technique',
  q=>{ const P=pk([1800,3600,7200,9000,18000,36000].filter(P=>{ const v=qd(qm(q.v,Q(P)),Q(3600)); return OK_r46comp6(v,1)&&qf(v)<=999&&V_r46comp6(v,[[qd(qm(q.v,Q(P)),Q(60)),''],[qd(qm(q.v,Q(P)),Q(6000)),''],[qd(qm(q.v,Q(P)),Q(1000)),'']],1).length>=2; })); return P?{P}:null; },
  p=>'that is the wait a crawler keeps between calls to one host, which has '+p.P.toLocaleString('en-US')+' pages, one call a page; an hour is 3,600 seconds, and no faster machine can shorten it: find the hours its pages take',
  (p,x)=>qd(qm(x,Q(p.P)),Q(3600)),
  (p,x)=>V_r46comp6(qd(qm(x,Q(p.P)),Q(3600)),[[qd(qm(x,Q(p.P)),Q(60)),'the seconds are divided by 60 only, giving minutes'],[qd(qm(x,Q(p.P)),Q(6000)),'an hour is taken as 100 minutes'],[qd(qm(x,Q(p.P)),Q(1000)),'an hour is taken as 1,000 seconds'],[qd(Q(p.P),qm(x,Q(3600))),'the pages are divided by the wait']],1));
//@src
S('46·comp6.s_limit','46·comp6','bytes','a link’s size limit',()=>{ const n=pk([1500,1500,1280,9000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads a link’s settings at '+AT()+': its size limit is '+n.toLocaleString('en-US')+' bytes.'}; });
S('46·comp6.s_wait','46·comp6','seconds','a host’s rule for crawlers',()=>{ const n=pk([1,2,3,5,10]), w=pk(WHO); return {v:Q(n),story:w+' reads a host’s rules for crawlers at '+AT()+': wait '+n+' second'+(n===1?'':'s')+' between calls.'}; });
