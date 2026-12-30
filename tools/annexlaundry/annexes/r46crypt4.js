/* 46·crypt4 How Do You Hide Who Is Talking to Whom? (cryptography). Techniques: layered-path, both-ends, batch, timing, nesting,
   outer-name, hidden-tag. Numbers only from the page: 100 relays, 5 of them a watcher's, both ends with chance 1/400 a path; 1000
   users each sending with chance one half, about 1 + 999 · (1/2)ᵏ left after k hours; cover blocks double the traffic (500 real, 1000
   sent); a link limit of 1500 bytes, inner headers 20 + 20, a tunnel's 20 + 8 + 16 + 16 = 60, data 1400 against 1460, the inner limit
   1440; a check of b bits matches by chance 1 in 2ᵇ. Layer counts above one and other limits are made-up cases.
   No link: layered-path and outer-name decide who sees which address or name, not an amount; the batch keeps a crowd as large as the
   batch, which returns the count unchanged. */
//@nl
const W_r46crypt4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* both-ends: a watcher running w of N relays catches one path at both ends with chance (w/N)², one in (N/w)² */
nl('46·crypt4.ends',{cite:'the both-ends technique',mk:()=>({w:pick([1,2,4,5])}),
  say:(p,x,nm)=>'a watcher runs '+p.w+(p.w===1?' relay':' relays')+' of '+nm+' open to anyone, and a sender draws the first and last relay of a path at random; give the chance the watcher holds both ends, as one in how many',
  f:(x,p)=>{ const N=wh(x); if(!N||N%p.w!==0) return null; const k=N/p.w; return k>=3&&k*k<=999?Q(k*k):null; },
  w:(x,p)=>{ const N=wh(x), k=N/p.w; return W_r46crypt4(Q(k*k),[['one end is counted, not both',k],['the chances of the two ends are added',Q(k,2)],['the relays are squared, not the share',Math.floor(N*N/p.w)===N*N/p.w?N*N/p.w:null],['the two ends are counted as twice one end',2*k]]); },
  ln:(x,p,r)=>'('+qs(x)+' ÷ '+p.w+')² = '+r});
/* timing: about 1 + (N − 1)(1/2)ᵏ senders left after k rounds in which the receiver got mail */
nl('46·crypt4.left',{cite:'the timing technique',mk:()=>({k:pick([1,2,3])}),
  say:(p,x,nm)=>'a crowd of '+nm+' people use the relays, each sending in any hour with chance one half; a watcher keeps only those sending in '+(p.k===1?'the one hour':'each of the '+p.k+' hours')+' a receiver got mail; give about how many are left',
  f:(x,p)=>{ const N=wh(x); if(!N||N<3) return null; const v=qa(Q(1),Q(N-1,Math.pow(2,p.k))); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const N=wh(x), d=Math.pow(2,p.k); return W_r46crypt4(qa(Q(1),Q(N-1,d)),[['the sender is not kept apart from the rest',Q(N,d)],['the sender is left out',Q(N-1,d)],['the crowd is halved once, not once an hour',qa(Q(1),Q(N-1,2))],['the halving is taken as dividing by twice the hours',qa(Q(1),Q(N-1,2*p.k))]]); },
  ln:(x,p,r)=>'1 + ('+qs(x)+' − 1) · (1/2)^'+p.k+' = '+r});
/* timing: cover blocks an hour when everyone sends one block and each has something to say with chance q */
nl('46·crypt4.cover',{cite:'the timing technique',mk:()=>pick([{a:1,b:2},{a:1,b:4},{a:3,b:4},{a:1,b:3},{a:1,b:5}]),
  say:(p,x,nm)=>'a crowd of '+nm+' people each send one block every hour, a cover block when they have nothing to say, and each has something real to say in a given hour with chance '+p.a+'/'+p.b+'; give about how many cover blocks are sent an hour',
  f:(x,p)=>{ const N=wh(x); if(!N||N<p.b||N%p.b!==0) return null; const v=Q(N*(p.b-p.a),p.b); return v.p<=999?v:null; },
  w:(x,p)=>{ const N=wh(x); return W_r46crypt4(Q(N*(p.b-p.a),p.b),[['the real blocks are given',Q(N*p.a,p.b)],['every block sent is counted',N],['the cover blocks are taken as matching the real ones, twice the real traffic in all',Q(2*N*p.a,p.b)]]); },
  ln:(x,p,r)=>qs(x)+' · (1 − '+p.a+'/'+p.b+') = '+r});
/* hidden-tag: an ordinary field matches a check of b bits by chance 1 in 2ᵇ */
nl('46·crypt4.tag',{cite:'the hidden-tag technique',mk:()=>({}),
  say:(p,x,nm)=>'a router checks a tag of '+nm+' bits in the random field of every handshake that passes; give the chance an ordinary handshake matches by luck, as one in how many',
  f:x=>{ const b=wh(x); return b&&b>=2&&b<=9?Q(Math.pow(2,b)):null; },
  w:x=>{ const b=wh(x); return W_r46crypt4(Q(Math.pow(2,b)),[['the bits are doubled, not two raised to them',2*b],['the bits are squared',b*b],['one bit too few is counted',Math.pow(2,b-1)],['the count is taken from zero',Math.pow(2,b)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' = '+r});
sd('46·crypt4.counts','46·crypt4','relays, crowds and check bits',()=>pick([pick([20,40,50,60,100,120]),pick([3,5,9,17,33,65,101]),pick([4,5,6,7,8])]));
//@st
const OK_r46crypt4=v=>!!v&&v.p>0&&v.q===1&&v.p<=60000;
const V_r46crypt4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46crypt4(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const sub_r46crypt4=(a,b)=>qa(a,qn(b));
/* nesting: a link's size limit to the data each packet carries, less inner headers (40) and 60 bytes for each wrapping */
T('46·crypt4.data','46·crypt4','bytes','bytes','the nesting technique',
  (q,c)=>{ if(q.v.q!==1) return null; const k=pk([1,1,2,3].filter(k=>q.v.p>40+60*k+100&&V_r46crypt4(sub_r46crypt4(q.v,Q(40+60*k)),[[sub_r46crypt4(q.v,Q(40)),''],[sub_r46crypt4(q.v,Q(60*k)),''],[sub_r46crypt4(q.v,Q(40+60*(k+1))),'']]).length===3)); return k?{k}:null; },
  p=>'that is a link’s size limit for each packet; a packet’s own number and connection headers take 40 bytes, and it travels inside '+(p.k===1?'one wrapping':p.k+' wrappings, one inside another,')+' that each add 60 bytes of headers: find the bytes of data each packet can carry',
  (p,x)=>sub_r46crypt4(x,Q(40+60*p.k)),
  (p,x)=>V_r46crypt4(sub_r46crypt4(x,Q(40+60*p.k)),[[sub_r46crypt4(x,Q(40)),'the wrapping is left out'],[sub_r46crypt4(x,Q(60*p.k)),'the inner headers are left out'],[p.k>1?sub_r46crypt4(x,Q(100)):sub_r46crypt4(x,Q(160)),p.k>1?'only one wrapping is counted':'the wrapping is counted twice']]),{par:1});
/* nesting: a link's size limit to the limit the tunnel sets for the machines inside it, less its 60 bytes */
T('46·crypt4.inner','46·crypt4','bytes','bytes','the nesting technique',
  (q,c)=>q.v.q===1&&q.v.p>=300&&q.v.p<=60000?{}:null,
  ()=>'that is a link’s size limit for each packet, and a tunnel wraps whole packets in 60 bytes of its own headers; if a wrapped packet is too big it is split or dropped: find the limit the tunnel sets for the machines inside it, in bytes',
  (p,x)=>sub_r46crypt4(x,Q(60)),
  (p,x)=>V_r46crypt4(sub_r46crypt4(x,Q(60)),[[x,'the inner limit is left at the link’s'],[sub_r46crypt4(x,Q(100)),'the inner packet’s own headers are taken off as well'],[qa(x,Q(60)),'the wrapping is added, not taken off']]),{par:1});
//@src
S('46·crypt4.s_link','46·crypt4','bytes','a link’s size limit',()=>{ const n=pk([1500,1500,1280,9000,4000,1492]), w=pk(WHO); return {v:Q(n),story:w+' sets up a tunnel from a café at '+AT()+': the link’s size limit is '+n.toLocaleString('en-US')+' bytes a packet.'}; });
