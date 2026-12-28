/* 17·bio15 Why Do Nerves and Memory Run on Logarithms? (animals, rung 17). Techniques: adding, flicker, sameness, stored-example,
   straightening, filled-pause, chunk, pointing. Numbers only from the page: brightness times time fixed at 500 up to an adding time of
   100 ms (10 ms needs 50, 20 needs 25, 100 needs 5), flat at 5 past it; fusion rate 30 + 12 log₁₀ of the brightness (1, 10, 100 give 30, 42,
   54); confusion chances that multiply as mind-distances add along a line (0.37 and 0.37 give 0.135); puzzle times falling by one factor
   for each doubling of tries (60, 48, 38, 31: about 4/5); recall 80 in 100 falling to 8 in 100 over 15 seconds of a filled pause;
   bits = log₂ of the things a chunk could be, seven chunks to a span; pointing time 0.1 s + 0.1 s a bit, difficulty log₂(2D/W).
   Other products, factors, recall shares, chunk sets and target sizes are made-up cases; a filled pause's fall is read in halvings.
   No link: the stored-example technique scores likeness as e to minus a distance, which never comes out exact. */
//@nl
const W_r17bio15=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* sameness: along a line the mind-distances add, so the chances of confusion multiply */
nl('17·bio15.same',{cite:'the sameness technique',mk:()=>({c:pick([Q(1,2),Q(1,3),Q(2,3),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'three whistles lie on a line of mind-distance, B between A and C; a dog takes A for B a share '+nm+' of the time and B for C a share '+qs(p.c)+'; each chance is e to the minus the distance, and distances add along the line: give the share of the time it takes A for C',
  f:(x,p)=>qpos(x)&&qlt(x,Q(1))?qm(x,p.c):null,
  w:(x,p)=>W_r17bio15(qm(x,p.c),[['the chances are added, not the distances',qlt(qa(x,p.c),Q(1))?qa(x,p.c):null],['the chances are averaged',qd(qa(x,p.c),Q(2))],['the nearer pair’s chance is taken for the far pair',qlt(x,p.c)?p.c:x],['the far pair is taken as confused as often as A and B',x],['the first pair’s chance is squared, as if both steps matched it',qm(x,x)]]),
  ln:(x,p,r)=>'e^−(d₁ + d₂) = '+qs(x)+' × '+qs(p.c)+' = '+r});
/* chunk: a span of chunks, each one of 2ᵇ equally likely things, carries b bits a chunk */
nl('17·bio15.chunk',{cite:'the chunk technique',mk:()=>({b:pick([1,3,4,5,8,10])}),
  say:(p,x,nm)=>'a memory span holds '+nm+' chunks, each one of '+Math.pow(2,p.b).toLocaleString('en-US')+' equally likely things; give the bits the span carries',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=20?Q(n*p.b):null; },
  w:(x,p)=>{ const n=wh(x); return W_r17bio15(Q(n*p.b),[['the things are counted, not the bits',n*Math.pow(2,p.b)],['the bits are added to the chunks',n+p.b],['one chunk’s bits are given',p.b],['the chunks are taken as the bits',n]]); },
  ln:(x,p,r)=>qs(x)+' × log₂ '+Math.pow(2,p.b)+' = '+qs(x)+' × '+p.b+' = '+r});
sd('17·bio15.counts','17·bio15','chunks and shares of confusion',()=>pick([pick([5,6,7,8,9,4]),pick([Q(1,2),Q(1,3),Q(3,4),Q(2,3)])]));
//@st
const F_r17bio15=a=>a.p/a.q;
const SI_r17bio15=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; for(const E of [9,6,3,0,-3,-6,-9]){ const k=1-E; let n=v.p, d=v.q; if(k>=0) n=n*Math.pow(10,k); else d=d*Math.pow(10,-k); if(n%d===0){ const t=n/d; if(t>=10&&t<10000) return true; } } return false; };
const OK_r17bio15=v=>!!v&&v.p>0&&v.q>=1&&nice(v)&&SI_r17bio15(v);
const V_r17bio15=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17bio15(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const D_r17bio15=v=>{ for(let k=0;k<=4;k++){ const n=v.p*Math.pow(10,k); if(n%v.q===0) return (v.p/v.q).toFixed(k); } return qs(v); };
const P10_r17bio15=v=>{ if(!v||v.q!==1) return null; let n=v.p, k=0; while(n>=10&&n%10===0){ n/=10; k++; } return n===1&&k<=5?k:null; };
const G_r17bio15=(g,n)=>{ let a=Q(1); for(let i=0;i<n;i++) a=qm(a,g); return a; };
const T0_r17bio15=T;
{ /* stations dealt only when three slips survive */
const T=(id,step,i,o,cite,mk,say,f,w,ex)=>T0_r17bio15(id,step,i,o,cite,mk.length>1?(q,c)=>{ const p=mk(q,c); return p&&w(p,q.v).length>=3?p:null; }:q=>{ const p=mk(q); return p&&w(p,q.v).length>=3?p:null; },say,f,w,ex);
/* adding: a flash's length to the brightness it needs, the product fixed up to the adding time and flat past it */
const L_r17bio15=(a,b)=>a.p*b.q<b.p*a.q;
const R_r17bio15=(p,x)=>L_r17bio15(Q(p.k),x)?Q(p.P,p.k):qd(Q(p.P),x);
T('17·bio15.add','17·bio15','milliseconds','units of brightness','the adding technique',
  (q,c)=>{ if(!OK_r17bio15(q.v)||F_r17bio15(q.v)>500) return null; const m=pk([[500,100],[1000,100],[400,80],[200,50]].filter(([P,k])=>OK_r17bio15(R_r17bio15({P,k},q.v)))); return m?{P:m[0],k:m[1]}:null; },
  p=>'that is the length of a faint flash; the eye adds light up to an adding time of '+p.k+' ms, so up to it the brightness seen half the time times the time stays at '+p.P+', and past it the brightness needed stays at '+(p.P/p.k)+': find the brightness the flash needs',
  (p,x)=>R_r17bio15(p,x),
  (p,x)=>V_r17bio15(R_r17bio15(p,x),[[L_r17bio15(Q(p.k),x)?qd(Q(p.P),x):Q(p.P,p.k),L_r17bio15(Q(p.k),x)?'the product rule is kept past the knee':'the flat level past the knee is used below it'],[qm(x,Q(p.P,p.k*p.k)),'a longer flash is taken to need more light, not less'],[qa(R_r17bio15(p,x),Q(p.P,p.k)),'the flat level past the knee is added on to the reading']]));
/* flicker: a lamp's brightness, a power of ten, to the fusion rate, 30 + 12 for each tenfold */
T('17·bio15.fuse','17·bio15','units of brightness','hertz','the flicker technique',
  (q,c)=>{ const k=P10_r17bio15(q.v); return k===null?null:{k}; },
  p=>'that is the brightness of a lamp flashing on and off; flicker fuses at 30 flashes a second for a brightness of 1, and each tenfold of brightness adds 12: find the fusion rate, in flashes a second',
  (p,x)=>Q(30+12*p.k),
  (p,x)=>V_r17bio15(Q(30+12*p.k),[[Q(12*p.k),'the start of 30 is left off'],[Q(30*Math.pow(2,p.k)),'the rate is taken to double for each tenfold'],[Q(42+12*p.k),'the tenfolds are counted from 1 as one step'],[Q(30+p.k),'each tenfold is taken to add 1']]));
/* straightening: the time on the first try to the time at try 2ⁿ, one factor for each doubling of tries */
T('17·bio15.practice','17·bio15','seconds','seconds','the straightening technique',
  (q,c)=>{ if(!OK_r17bio15(q.v)||F_r17bio15(q.v)>600) return null; const m=pk([[Q(4,5),1],[Q(4,5),2],[Q(4,5),3],[Q(9,10),2],[Q(1,2),2],[Q(3,4),2],[Q(3,5),2]].filter(([g,n])=>OK_r17bio15(qm(q.v,G_r17bio15(g,n))))); return m?{g:m[0],n:m[1],G:G_r17bio15(m[0],m[1])}:null; },
  p=>'that is the time taken on the first try at a kind of puzzle; it falls on a straight line on log-log paper, by the same factor, '+D_r17bio15(p.g)+', for each doubling of tries: find the time at try '+Math.pow(2,p.n)+', in seconds',
  (p,x)=>qm(x,p.G),
  (p,x)=>V_r17bio15(qm(x,p.G),[[qm(x,p.g),'the factor is used once only'],[qm(x,qa(Q(1),qm(Q(-p.n),qa(Q(1),qm(p.g,Q(-1)))))),'the drops are taken as equal seconds, not equal factors'],[qm(x,G_r17bio15(p.g,Math.pow(2,p.n)-1)),'the factor is used at every try, not at every doubling'],[qd(x,p.G),'the time is taken to grow by the factor']]));
/* filled-pause: a pause over which recall falls by 2ⁿ to the half-time of recall, the pause over the halvings */
T('17·bio15.pause','17·bio15','seconds','seconds','the filled-pause technique',
  (q,c)=>{ if(!OK_r17bio15(q.v)||F_r17bio15(q.v)>120) return null; const m=pk([[80,3],[80,2],[60,2],[96,5],[88,3],[72,3]].filter(([a,n])=>OK_r17bio15(qd(q.v,Q(n))))); return m?{a:m[0],n:m[1],b:m[0]/Math.pow(2,m[1])}:null; },
  p=>'that is the length of a filled pause, counting backwards so nothing is rehearsed, over which recall of three letters falls from '+p.a+' in 100 to '+p.b+' in 100; read as decay: find the half-time of recall, in seconds',
  (p,x)=>qd(x,Q(p.n)),
  (p,x)=>V_r17bio15(qd(x,Q(p.n)),[[qd(x,Q(Math.pow(2,p.n))),'the fall itself is used, not its halvings'],[qd(x,Q(2)),'the pause is simply halved'],[qm(x,Q(p.n)),'the pause is multiplied by the halvings'],[qd(x,Q(p.n+1)),'the halvings are counted one over']]));
/* pointing: a target's distance to the time to reach it, a fixed start plus a cost per bit of log₂(2D/W) */
const B_r17bio15=(x,W)=>{ const r=qd(qm(Q(2),x),Q(W)); if(r.q!==1) return null; let n=r.p, b=0; while(n>1&&n%2===0){ n/=2; b++; } return n===1&&b>=1&&b<=8?b:null; };
T('17·bio15.point','17·bio15','millimetres','seconds','the pointing technique',
  (q,c)=>{ if(!OK_r17bio15(q.v)||F_r17bio15(q.v)>1000) return null; const m=pk([[1,0.1,0.1],[2,0.1,0.1],[4,0.1,0.1],[5,0.1,0.1],[10,0.2,0.1],[2,0.05,0.15],[20,0.1,0.1],[25,0.1,0.1]].filter(([W])=>B_r17bio15(q.v,W)!==null)); if(!m) return null; return {W:m[0],a:m[1],c:m[2],b:B_r17bio15(q.v,m[0])}; },
  p=>'that is how far a target on a screen sits from where a tap starts, and the target is '+p.W+' mm wide; the time is '+p.a+' s plus '+p.c+' s for each bit of difficulty, log₂ of twice the distance over the width: find the time, in seconds',
  (p,x)=>Q(Math.round((p.a+p.c*p.b)*100),100),
  (p,x)=>V_r17bio15(Q(Math.round((p.a+p.c*p.b)*100),100),[[qa(Q(Math.round(p.a*100),100),qm(Q(Math.round(p.c*100),100),qd(qm(Q(2),x),Q(p.W)))),'the ratio is used, not its log'],[Q(Math.round((p.a+p.c*(p.b-1))*100),100),'the 2 is left out of the difficulty'],[Q(Math.round(p.c*p.b*100),100),'the fixed start is left off'],[Q(Math.round((p.a+p.c*(p.b+1))*100),100),'the width is halved as well']]));
}
//@src
S('17·bio15.s_flash','17·bio15','milliseconds','a faint flash',()=>{ const n=pk([5,10,20,25,50,100,200]), w=pk(WHO); return {v:Q(n),story:w+' times a faint flash in a dark room at '+AT()+': it lasts '+n+' milliseconds.'}; });
S('17·bio15.s_lamp','17·bio15','units of brightness','a flickering lamp',()=>{ const n=pk([1,10,100,1000]), w=pk(WHO); return {v:Q(n),story:w+' sets a flickering lamp at '+AT()+' to a brightness of '+n.toLocaleString('en-US')+' unit'+(n===1?'':'s')+'.'}; });
