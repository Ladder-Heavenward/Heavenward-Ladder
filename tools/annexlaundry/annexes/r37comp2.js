/* 37·comp2 How Does a Machine Squeeze and Hear a Voice? (computing, rung 37). Techniques: step-coding, guessing, codebook, buzz-search,
   rate-trade, listener-score, self-match, log-spectrum, lining-up, glued-speech.
   Numbers only from the page: six decibels a bit (13 dB saving about 2 bits); 1024 entries for 10 bits, b/n bits a number; 54 bits a
   22.5 ms frame giving 2400 bits a second, 80 bits a 10 ms frame giving 8000; 456 bits every 20 ms, 244 or 95 to speech; talking four
   tenths of the time; a peak at lag 64 at 8000 samples a second giving 125 Hz; the log-spectrum peak at 1/125 s = 8 ms; three errors
   in ten words scoring 30%; 40² = 1600 pieces; a period laid down at 6.4 of 8 ms raising the pitch by 5/4. Other cases are made up.
   No link: step-coding’s steepest climb 2πfA has π in it; the listener score’s interval needs √24 and a table value, neither exact;
   the pauses’ 220 bits a second does not give a small exact average, so the average link counts pauses as sending nothing. */
//@nl
const W_r37comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r37comp2=n=>{ if(!(n>=2)||(n&(n-1))!==0) return null; let k=0; while(Math.pow(2,k)<n) k++; return k; };
/* rate-trade: protection bits = 456 − speech bits */
nl('37·comp2.protect',{cite:'the rate-trade technique',mk:()=>({}),
  say:(p,x,nm)=>'a radio channel carries 456 bits every 20 ms, and '+nm+' of them carry speech; give the bits left for protection',
  f:x=>{ const n=wh(x); return n&&n>0&&n<456?Q(456-n):null; },
  w:x=>{ const n=wh(x); return W_r37comp2(Q(456-n),[['the speech bits are added to the frame',456+n],['the speech bits are given',n],['the bits left are shared between speech and protection',Q(456-n,2)]]); },
  ln:(x,p,r)=>'456 − '+qs(x)+' = '+r});
/* rate-trade: the average rate is the weighted average over the kinds of frame, pauses here taken as sending nothing */
nl('37·comp2.average',{cite:'the rate-trade technique',mk:()=>({s:pick([Q(2,5),Q(1,2),Q(3,5),Q(1,4),Q(3,4)])}),
  say:(p,x,nm)=>'a coder sends '+nm+' kilobits a second while someone talks, a share '+qs(p.s)+' of the time, and next to nothing in the pauses: give its average rate in kilobits a second, the pauses counted as nothing',
  f:(x,p)=>x&&x.p>0?qm(x,p.s):null,
  w:(x,p)=>W_r37comp2(qm(x,p.s),[['the pauses are left out of the time',x],['the shares are swapped',qm(x,qsub(Q(1),p.s))],['talking and pausing are given equal weight',qd(x,Q(2))]]),
  ln:(x,p,r)=>qs(p.s)+' × '+qs(x)+' + '+qs(qsub(Q(1),p.s))+' × 0 = '+r});
/* codebook: a book of 2^b entries needs b bits an index */
nl('37·comp2.book',{cite:'the codebook technique',mk:()=>({}),
  say:(p,x,nm)=>'a codebook of '+nm+' typical blocks is kept at both ends of a line; give the bits needed to send the number of one entry',
  f:x=>{ const k=wh(x), b=k?LG_r37comp2(k):null; return b?Q(b):null; },
  w:x=>{ const k=wh(x), b=LG_r37comp2(k); return W_r37comp2(Q(b),[['the entries are halved',Q(k,2)],['one bit is added for the entry numbered 0',b+1],['each entry is given its own bit',k],['the entries are counted in eights, as bytes',Q(k,8)]]); },
  ln:(x,p,r)=>'2^'+r+' = '+qs(x)+', so '+r+' bits'});
/* codebook: b bits for a block of n numbers is b/n bits a number */
nl('37·comp2.pernum',{cite:'the codebook technique',mk:()=>({n:pick([2,4,5,8,10])}),
  say:(p,x,nm)=>'a block of '+p.n+' numbers is sent as the index of its nearest codebook entry, '+nm+' bits; give the bits spent on each number',
  f:(x,p)=>{ const b=wh(x); return b&&b>0&&b<=40?Q(b,p.n):null; },
  w:(x,p)=>{ const b=wh(x); return W_r37comp2(Q(b,p.n),[['the index is sent once for each number',b*p.n],['the numbers are put over the bits',Q(p.n,b)],['the index bits are taken as each number’s',b]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' = '+r});
/* lining-up: error rate = changes ÷ words in the right text, in percent */
nl('37·comp2.wer',{cite:'the lining-up technique',mk:()=>({n:pick([10,20,25,50,40])}),
  say:(p,x,nm)=>'lining a transcript up with the right text of '+p.n+' words takes '+nm+' words changed, dropped or added; give its error rate in percent',
  f:(x,p)=>{ const e=wh(x); return e&&e>0?Q(100*e,p.n):null; },
  w:(x,p)=>{ const e=wh(x); return W_r37comp2(Q(100*e,p.n),[['the share is not made a percent',Q(e,p.n)],['the errors are put over the transcript’s words, the added ones counted in',Q(100*e,p.n+e)],['the words right are counted, not the errors',e<p.n?Q(100*(p.n-e),p.n):null],['the errors are given as the percent',e]]); },
  ln:(x,p,r)=>qs(x)+' ÷ '+p.n+' × 100 = '+r});
/* glued-speech: pieces from the middle of one sound to the middle of the next, n² of them */
nl('37·comp2.pieces',{cite:'the glued-speech technique',mk:()=>({}),
  say:(p,x,nm)=>'a talking clock’s language has '+nm+' sounds, and it is recorded in pieces from the middle of one sound to the middle of the next: give the most pieces needed',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=31?Q(n*n):null; },
  w:x=>{ const n=wh(x); return W_r37comp2(Q(n*n),[['each sound is taken to pair with one other',2*n],['only pairs of different sounds, in one order, are counted',n*(n-1)/2],['a sound is not allowed to follow itself',n*(n-1)]]); },
  ln:(x,p,r)=>qs(x)+'² = '+r});
/* glued-speech: periods laid down at a share k of their spacing raise the pitch by 1/k */
nl('37·comp2.tune',{cite:'the glued-speech technique',mk:()=>({k:pick([Q(4,5),Q(2,3),Q(3,4),Q(5,4),Q(3,2)])}),
  say:(p,x,nm)=>'a recorded piece has a pitch of '+nm+' Hz, and its windowed pitch periods are laid down again at '+qs(p.k)+' of their old spacing: give its new pitch in hertz',
  f:(x,p)=>x&&x.p>0?qd(x,p.k):null,
  w:(x,p)=>W_r37comp2(qd(x,p.k),[['the pitch is multiplied by the share, as the spacing is',qm(x,p.k)],['the pitch is taken to stay, since each piece keeps its shape',x],['the spacing’s change is added to the pitch',qa(x,qm(x,qsub(Q(1),p.k)))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+qs(p.k)+' = '+r});
sd('37·comp2.counts','37·comp2','bits, entries, errors, sounds and pitches',()=>pick([pick([54,80,95,244,200]),pick([16,64,128,256,512]),pick([2,3,4,5,8]),pick([20,25,30,12]),pick([125,100,200,120]),pick([10,12,6,8])]));
//@st
const D_r37comp2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let m=v.p/v.q; if(!isFinite(m)) return false; while(m>=1000) m/=1000; while(m<1) m*=1000; return Math.abs(m*10-Math.round(m*10))<1e-7; };
const V_r37comp2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!D_r37comp2(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* guessing: decibels taken from the miss to bits a sample saved, six decibels a bit */
const GW_r37comp2=x=>V_r37comp2(qd(x,Q(6)),[[qd(x,Q(3)),'three decibels, a halving of power, are taken as a bit'],[qd(x,Q(10)),'ten decibels are taken as a bit'],[qm(x,Q(6)),'the decibels are multiplied by six'],[qd(x,Q(20)),'twenty decibels, a tenfold amplitude, are taken as a bit']]);
T('37·comp2.miss','37·comp2','decibels','bits a sample','the guessing technique',
  q=>{ const v=qd(q.v,Q(6)); return qf(q.v)>=6&&qf(q.v)<=60&&nice(v)&&D_r37comp2(v)&&GW_r37comp2(q.v).length===3?{}:null; },
  ()=>'that is how much quieter the miss of a guess from past samples is than the voice itself, and every six decibels of energy the guess takes away saves about one bit a sample: find the bits a sample saved',
  (p,x)=>qd(x,Q(6)),
  (p,x)=>GW_r37comp2(x));
/* buzz-search: bits a frame to kilobits a second, divided by the frame’s length in milliseconds */
const FW_r37comp2=(x,m)=>V_r37comp2(qd(x,m),[[qm(x,m),'the bits are multiplied by the frame’s length'],[qd(qm(x,Q(1000)),m),'bits a second are written as kilobits'],[qd(x,qm(m,Q(8))),'the bits are taken as bytes and divided by eight'],[qd(x,qm(m,Q(2))),'the frame is taken as twice as long']]);
T('37·comp2.frame','37·comp2','bits','kilobits a second','the buzz-search technique',
  (q,c)=>{ if(q.v.q!==1||q.v.p<20||q.v.p>2000) return null; const m=pk([Q(10),Q(20),Q(25),Q(45,2)].filter(m=>{ const v=qd(q.v,m); return nice(v)&&D_r37comp2(v)&&FW_r37comp2(q.v,m).length===3; })); return m?{m}:null; },
  p=>'that many bits make one frame of '+qs(p.m)+' ms in a voice coder that sends a filter and a buzz each frame: find its rate in kilobits a second',
  (p,x)=>qd(x,p.m),
  (p,x)=>FW_r37comp2(x,p.m));
/* self-match: the lag of the best match, in samples, to the pitch in hertz */
const SW_r37comp2=(x,r)=>V_r37comp2(qd(Q(r),x),[[qd(Q(r),qm(x,Q(2))),'the peak at twice the period is taken, an octave low'],[qd(Q(2*r),x),'the lag is taken as half a period'],[qd(x,Q(r)),'the lag is divided by the sampling rate, a period in seconds'],[qd(Q(1000),x),'the lag is taken as milliseconds']]);
T('37·comp2.pitch','37·comp2','samples','hertz','the self-match technique',
  (q,c)=>{ if(q.v.q!==1) return null; const r=pk([8000,16000].filter(r=>{ const L=q.v.p*8000/r; if(L<20||L>160) return false; const v=qd(Q(r),q.v); return nice(v)&&D_r37comp2(v)&&SW_r37comp2(q.v,r).length===3; })); return r?{r}:null; },
  p=>'that is the lag, in samples, at which a stretch of a voice sampled '+p.r.toLocaleString('en-US')+' times a second best matches a shifted copy of itself, the smallest lag whose peak is nearly the highest: find the pitch in hertz',
  (p,x)=>qd(Q(p.r),x),
  (p,x)=>SW_r37comp2(x,p.r));
/* log-spectrum: a pitch in hertz to where the buzz’s peak sits, one over the pitch, in milliseconds */
const LW_r37comp2=x=>V_r37comp2(qd(Q(1000),x),[[qd(x,Q(1000)),'the pitch is put over a thousand'],[qd(Q(500),x),'the peak is put at half the period'],[qd(Q(2000),x),'the peak is put at two periods'],[qd(Q(1),x),'one over the pitch is left in seconds']]);
T('37·comp2.period','37·comp2','hertz','milliseconds','the log-spectrum technique',
  (q,c)=>{ const v=qd(Q(1000),q.v); return qf(q.v)>=50&&qf(q.v)<=500&&nice(v)&&D_r37comp2(v)&&LW_r37comp2(q.v).length===3?{}:null; },
  ()=>'that is the pitch of a voiced slice of speech; the transform of the log of its spectrum puts the slow hills of the tube near 0 and the buzz as a peak at one over the pitch: find where that peak sits, in milliseconds',
  (p,x)=>qd(Q(1000),x),
  (p,x)=>LW_r37comp2(x));
//@src
S('37·comp2.s_frame','37·comp2','bits','a voice coder’s frame',()=>{ const n=pk([54,80,95,244,160,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet of a voice coder at '+AT()+': each frame is '+n+' bits.'}; });
S('37·comp2.s_lag','37·comp2','samples','a voice matched against itself',()=>{ const n=pk([40,50,64,80,100,125,160]), w=pk(WHO); return {v:Q(n),story:w+' slides a stretch of a recorded voice along itself at '+AT()+': it matches best at a lag of '+n+' samples.'}; });
