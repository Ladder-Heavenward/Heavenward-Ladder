/* 46·crypt5 How Does the Internet Catch a Forged Sender? (cryptography). Techniques: first-fit, remember-nothing, size-ratio,
   blind-guess, published-sender, line-up. Numbers only from the page: slots kept 30 seconds, 100 000 forged first messages a second
   (3 000 000 held); the starting number b of 5 + 3 + 24 bits; 60-byte questions, 3000-byte answers (50 times), 1 megabit a second
   becoming 50; first messages padded to 1200 bytes, replies before proof at most 3 times (3600); a 16-bit query number and a 16-bit port,
   chance 2⁻ᵇ a forged answer and about n · 2⁻ᵇ for n; letters of a name in a random mix of capitals; allowed senders 192.0.2.0/24.
   Smaller rates, bit counts and other question and answer sizes are made-up cases.
   No link: first-fit decides by the order of rules, not by an amount; line-up compares domains, not numbers. */
//@nl
const W_r46crypt5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* remember-nothing: slots held = first messages a second times seconds each is kept */
nl('46·crypt5.slots',{cite:'the remember-nothing technique',mk:()=>({r:pick([5,10,20,25,30])}),
  say:(p,x,nm)=>'a server sets aside a slot for every first message of a handshake and keeps it '+nm+' seconds waiting for the third; forged first messages come '+p.r+' a second; give the slots held at any moment',
  f:(x,p)=>{ const t=wh(x); return t&&t>=2&&p.r*t<=999?Q(p.r*t):null; },
  w:(x,p)=>{ const t=wh(x); return W_r46crypt5(Q(p.r*t),[['the rate is divided by the time',Q(p.r,t)],['the rate and the time are added',p.r+t],['only one second’s messages are counted',p.r]]); },
  ln:(x,p,r)=>p.r+' · '+qs(x)+' = '+r});
/* size-ratio: the bytes of an answer over the bytes of the request */
nl('46·crypt5.ratio',{cite:'the size-ratio technique',mk:()=>({a:pick([3000,1200,600,2400,4000])}),
  say:(p,x,nm)=>'a service answers a question of '+nm+' bytes with '+p.a.toLocaleString('en-US')+' bytes, to whatever source number the question gives; give its size ratio',
  f:(x,p)=>{ const b=wh(x); if(!b||b<20||b>=p.a) return null; const v=Q(p.a,b); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const b=wh(x); return W_r46crypt5(Q(p.a,b),[['the ratio is turned over',Q(b,p.a)],['the extra bytes are divided by the question',Q(p.a-b,b)],['the cap of 3 for a caller not yet proved is given',3]]); },
  ln:(x,p,r)=>p.a+' ÷ '+qs(x)+' = '+r});
/* blind-guess: b unpredictable bits and n forged answers give about n · 2⁻ᵇ, one in 2ᵇ/n */
nl('46·crypt5.blind',{cite:'the blind-guess technique',mk:()=>({n:pick([1,2,4,8])}),
  say:(p,x,nm)=>'a forger who cannot see a question must guess '+nm+' unpredictable bits of it, and races the true answer with '+p.n+(p.n===1?' forged answer':' forged answers')+'; give the chance one lands, as about one in how many',
  f:(x,p)=>{ const b=wh(x); if(!b||b<4||b>12) return null; const v=Q(Math.pow(2,b),p.n); return v.q===1&&v.p>=2&&v.p<=999?v:null; },
  w:(x,p)=>{ const b=wh(x), t=Math.pow(2,b); return W_r46crypt5(Q(t,p.n),[['one forged answer is counted',t],['the answers multiply the odds against',t*p.n],['the bits are taken as the odds',b],['one bit too few is counted',Q(t,2*p.n)]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' ÷ '+p.n+' = '+r});
/* blind-guess: a 16-bit query number, a 16-bit random port, and a bit for each letter whose case is mixed */
nl('46·crypt5.mix',{cite:'the blind-guess technique',mk:()=>({}),
  say:(p,x,nm)=>'a name request has a random 16-bit query number, goes out from a random 16-bit port, and writes the '+nm+' letters of the name in a random mix of capitals and small letters; give the bits a blind forger must guess',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(32+n):null; },
  w:x=>{ const n=wh(x); return W_r46crypt5(Q(32+n),[['the port is taken as fixed',16+n],['the case mix is left out',32],['the letters are counted, not the bits',n],['the case mix is taken to multiply the bits',32*n]]); },
  ln:(x,p,r)=>'16 + 16 + '+qs(x)+' = '+r});
/* published-sender: a block of 2ᶠ numbers is written with a slash and 32 − f, the count of leading bits fixed */
nl('46·crypt5.prefix',{cite:'the published-sender technique',mk:()=>({}),
  say:(p,x,nm)=>'a domain lists its allowed senders as one block of '+nm+' numbers, written with a slash and the count of leading bits that are fixed out of 32; give that count',
  f:x=>{ const n=wh(x); if(!n||n<2||n>1024) return null; let f=0; while((1<<f)<n) f++; return (1<<f)===n?Q(32-f):null; },
  w:x=>{ const n=wh(x); let f=0; while((1<<f)<n&&f<11) f++; return W_r46crypt5(Q(32-f),[['the free bits are given, not the fixed ones',f],['one bit too many is fixed',33-f],['one bit too few is fixed',31-f],['the numbers are taken off 32, not the bits',32-n]]); },
  ln:(x,p,r)=>qs(x)+' = 2^'+(32-Number(r))+', so 32 − '+(32-Number(r))+' = '+r});
sd('46·crypt5.counts','46·crypt5','seconds, bits, letters and request sizes',()=>pick([pick([8,16,32,64,128,256,512]),pick([5,6,7,8,9,10,12]),pick([30,40,50,60,100,120])]));
//@st
const OK_r46crypt5=v=>!!v&&v.p>0&&v.q===1&&v.p<=60000;
const V_r46crypt5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r46crypt5(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* size-ratio: a forger's stream of questions to the traffic that lands on the owner of the forged number, times answer over question */
T('46·crypt5.amplify','46·crypt5','kilobits a second','kilobits a second','the size-ratio technique',
  q=>{ const c=pk([[3000,60],[500,50],[1200,60],[4000,40],[600,60],[2400,80]].filter(([A,R])=>{ const v=qd(qm(q.v,Q(A)),Q(R)); return OK_r46crypt5(v)&&V_r46crypt5(v,[[qd(qm(q.v,Q(R)),Q(A)),''],[qd(qm(q.v,Q(A-R)),Q(R)),''],[q.v,'']]).length===3; })); return c?{A:c[0],R:c[1]}:null; },
  p=>'that is a stream of questions sent with a forged source number to a service that answers each '+p.R+'-byte question with '+p.A.toLocaleString('en-US')+' bytes, all landing on the owner of the forged number: find the traffic that lands there, in kilobits a second',
  (p,x)=>qd(qm(x,Q(p.A)),Q(p.R)),
  (p,x)=>V_r46crypt5(qd(qm(x,Q(p.A)),Q(p.R)),[[qd(qm(x,Q(p.R)),Q(p.A)),'the size ratio is turned over'],[qd(qm(x,Q(p.A-p.R)),Q(p.R)),'only the bytes added by the answer are counted'],[x,'the service is taken to add nothing']]));
/* size-ratio: a caller's first message to the most a server sends before the caller proves its number, three times, padded to 1200 */
T('46·crypt5.cap','46·crypt5','bytes','bytes','the size-ratio technique',
  (q,c)=>{ const b=q.v; if(b.q!==1||b.p<100||b.p>20000) return null; const r=Q(3*Math.max(b.p,1200)); const w=b.p<1200?[[Q(3*b.p),''],[Q(1200),''],[b,'']]:[[b,''],[Q(b.p+3),''],[Q(3*b.p+1200),'']]; return V_r46crypt5(r,w).length===3?{}:null; },
  ()=>'that is the size of a caller’s first message under a newer handshake, which must be padded to at least 1200 bytes; until the caller proves its number the server sends at most three times the bytes it has been sent: find the most bytes it may send back',
  (p,x)=>Q(3*Math.max(x.p,1200)),
  (p,x)=>V_r46crypt5(Q(3*Math.max(x.p,1200)),x.p<1200?[[Q(3*x.p),'the padding is forgotten'],[Q(1200),'the padded size is taken as the cap'],[x,'the reply is capped at the request as sent']]:[[x,'the reply is capped at the request'],[Q(x.p+3),'the 3 is added, not multiplied'],[Q(3*x.p+1200),'the padding is added on top of a message already past it']]));
//@src
S('46·crypt5.s_flood','46·crypt5','kilobits a second','a stream of forged questions',()=>{ const n=pk([100,200,250,500,1000]), w=pk(WHO); return {v:Q(n),story:w+' logs a stream of questions with a forged source number reaching a service at '+AT()+': '+n.toLocaleString('en-US')+' kilobits a second.'}; });
