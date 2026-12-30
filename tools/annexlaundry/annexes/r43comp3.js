/* 43·comp3 How Do Many Transmitters Share One Channel? (networks). Techniques: fixed-slot, nested-frame, shared-link, shift-code,
   code-family, hopping, prefix. Numbers only from the page: frames 8000 times a second, 8 bits a sample, 24 talkers × 8 + 1 = 193
   bits a frame; a frame of 9 × 270 bytes, boxes of 27 or 36 bytes (84 or 63 of them in 2268 bytes), 27 × 8 × 8000 = 1.728 million
   bits a second; 100 000 bits a second at peak on a link of a million, busy a tenth of the time (35 workers, average 3.5); a
   register of n catches repeats every 2ⁿ − 1 ticks; two registers give 2ⁿ + 1 codes (9 for three catches, 1025 for ten); a clash
   with chance 1 − (1 − 1/N)^K; with c clashes the prefix walk asks 2c + 1 questions (7 for 4 tags, 11 with 1101 added).
   No link: the shared link's overflow chance is a binomial tail with powers of 0.9 far past twelfths; the code's sliding sums
   (7 at shift 0, −1 elsewhere) are fixed or negative. */
//@nl
const W_r43comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* fixed-slot: a frame holds 8 bits for each talker and one bit that marks its start */
nl('43·comp3.frame',{cite:'the fixed-slot technique',mk:()=>({}),
  say:(p,x,nm)=>'a line shares a frame among '+nm+' talkers, each with a slot of one 8-bit sample, and one extra bit marks where the frame starts; give the bits in a frame',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&8*n+1<=999?Q(8*n+1):null; },
  w:x=>{ const n=wh(x); return W_r43comp3(Q(8*n+1),[['the bit that marks the frame is left out',8*n],['the mark is taken as a whole slot of 8 bits',8*n+8],['each talker is given one bit',n+1],['the mark is counted once for each talker',9*n]]); },
  ln:(x,p,r)=>qs(x)+' × 8 + 1 = '+r});
/* nested-frame: 2268 bytes of a big frame are cut into boxes */
nl('43·comp3.boxes',{cite:'the nested-frame technique',mk:()=>({}),
  say:(p,x,nm)=>'a big frame of 9 rows by 270 columns of bytes keeps its first 9 columns for its own marks, leaving 2268 bytes for boxes; give how many boxes of '+nm+' bytes it carries',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&2268%n===0&&2268/n<=999?Q(2268/n):null; },
  w:x=>{ const n=wh(x); return W_r43comp3(Q(2268/n),[['the whole frame of 2430 bytes is cut into boxes',2430%n===0?2430/n:Math.floor(2430/n)],['the boxes are taken to fill one row of 270 bytes',270%n===0?270/n:null],['the 9 kept columns are taken off the 270, but the rows forgotten',261%n===0?261/n:null],['the box is taken as bits, not bytes',2268%(8*n)===0?2268/(8*n):null],['one box is taken for the marks',2268/n-1]]); },
  ln:(x,p,r)=>'2268 ÷ '+qs(x)+' = '+r});
/* shared-link: workers busy a tenth of the time each: the average number busy */
nl('43·comp3.mean',{cite:'the shared-link technique',mk:()=>({}),
  say:(p,x,nm)=>'a shared link serves '+nm+' workers, each busy a tenth of the time on its own; give the average number busy at once',
  f:x=>{ const n=wh(x); return n!==null&&n>=2?Q(n,10):null; },
  w:x=>{ const n=wh(x); return W_r43comp3(Q(n,10),[['every worker is taken as busy at once',n],['the idle share is used',Q(9*n,10)],['the link is taken to hold ten at once whatever the workers',10],['the workers are divided by nine, against the idle',Q(n,9)]]); },
  ln:(x,p,r)=>qs(x)+' × 1/10 = '+r});
/* shift-code: a register of n catches running through every pattern but zero repeats every 2ⁿ − 1 ticks */
nl('43·comp3.period',{cite:'the shift-code technique',mk:()=>({}),
  say:(p,x,nm)=>'a register of '+nm+' catches has a rule that runs through every pattern of its bits but all 0s; give how many chips its code has before it repeats, the peak of its sliding sum',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)-1):null; },
  w:x=>{ const n=wh(x); return W_r43comp3(Q(Math.pow(2,n)-1),[['the all-0 pattern is counted too',Math.pow(2,n)],['the catches are doubled, not two raised to them',2*n-1],['the code is taken to repeat after one chip a catch',n],['one catch fewer is used',Math.pow(2,n-1)-1]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 = '+r});
/* code-family: two full-length registers of n catches added at every shift, with the two parents, give 2ⁿ + 1 codes */
nl('43·comp3.family',{cite:'the code-family technique',mk:()=>({}),
  say:(p,x,nm)=>'two full-length registers of '+nm+' catches each are added on the clock of 2, the second at every shift; with the two parents, give how many codes the family holds',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)+1):null; },
  w:x=>{ const n=wh(x); const L=Math.pow(2,n)-1; return W_r43comp3(Q(L+2),[['the parents are left out',L],['one parent only is counted',L+1],['each shift is counted for both registers',2*L+2],['the code length is taken as 2ⁿ',Math.pow(2,n)+2]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' − 1 shifts + 2 parents = '+r});
/* hopping: a clash in one frame of N slots with K others, 1 − (1 − 1/N)^K */
nl('43·comp3.clash',{cite:'the hopping technique',mk:()=>({K:pick([1,1,2])}),
  say:(p,x,nm)=>'a radio puts one short pulse in each frame of '+nm+' slots, in the slot its own list names; '+(p.K===1?'one other sender does':p.K+' other senders do')+' the same with independent lists: give the chance of a clash in one frame',
  f:(x,p)=>{ const n=wh(x); if(n===null||n<2) return null; const s=Q(n-1,n), r=qa(Q(1),qm(p.K===1?s:qm(s,s),Q(-1))); return r.q<=12?r:null; },
  w:(x,p)=>{ const n=wh(x), s=Q(n-1,n), c=p.K===1?s:qm(s,s); return W_r43comp3(qa(Q(1),qm(c,Q(-1))),[['the clear chance is given, not the clash',c],['the clash chances are added, not combined',Q(p.K,n)],['a clash is taken to need every sender in the slot',p.K===1?null:Q(1,n*n)],['the slots are counted from one more',Q(p.K,n+1)],['every frame is taken to clash, as in fixed slots',1]]); },
  ln:(x,p,r)=>'1 − (1 − 1/'+qs(x)+')'+(p.K===1?'':'²')+' = '+r});
/* prefix: c clashes, each asking two more questions, after the first: 2c + 1 */
nl('43·comp3.ask',{cite:'the prefix technique',mk:()=>({}),
  say:(p,x,nm)=>'a reader asks tags by prefixes, and on its walk '+nm+' of its questions end in a clash; give how many questions it asks',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&2*n+1<=999?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return W_r43comp3(Q(2*n+1),[['the first question, to every tag, is left out',2*n],['each clash is taken to ask one more question',n+1],['the clashes are counted as well as the questions they ask',3*n+1],['the questions are taken as twice the clashes plus two',2*n+2]]); },
  ln:(x,p,r)=>'2 × '+qs(x)+' + 1 = '+r});
sd('43·comp3.counts','43·comp3','counts of talkers, box bytes, catches and clashes',()=>pick([pick([24,30,4,8,12,16]),pick([27,36,9,18,21,28]),pick([3,4,5,6,7,10]),pick([2,3,4,6,8])]));
//@st
const D_r43comp3=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r43comp3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r43comp3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r43comp3=x=>N_r43comp3(qm(x,Q(8)),[[x,'the bits in a frame are taken as kilobits a second'],[qm(x,Q(64)),'the frame’s bits are taken as bytes'],[qd(x,Q(8)),'the 8000 frames a second are taken as a division by 8'],[qm(x,Q(8000)),'the bits a second are not put into kilobits']]);
/* fixed-slot: bits in a frame, 8000 frames a second, to the line's rate in kilobits a second */
T('43·comp3.line','43·comp3','bits','kilobits a second','the fixed-slot technique',
  q=>{ if(q.v.q!==1) return null; const r=qm(q.v,Q(8)); return nice(r)&&D_r43comp3(r)&&qf(r)<=9000&&L_r43comp3(q.v).length===3?{}:null; },
  p=>'those bits make one frame of a line shared by fixed slots, the frame sent 8000 times a second, the sampling rate of a voice: find the line’s rate in kilobits a second',
  (p,x)=>qm(x,Q(8)),
  (p,x)=>L_r43comp3(x));
const B_r43comp3=x=>N_r43comp3(qm(x,Q(64)),[[qm(x,Q(8)),'the bytes are taken as bits'],[qm(x,Q(64,9)),'the box is taken to be shared out over the 9 rows of the frame'],[qm(x,Q(56)),'a byte is taken as 7 bits, as in the seven-bit table'],[qm(x,Q(125,2)),'a kilobit is taken as 1024 bits'],[qm(x,Q(128)),'the box is counted twice, once for each way along the link'],[qm(x,Q(576)),'the box is taken as that many bytes in each of the 9 rows']]);
/* nested-frame: a box of bytes in a frame sent 8000 times a second carries 64 kilobits a second a byte */
T('43·comp3.box','43·comp3','bytes','kilobits a second','the nested-frame technique',
  q=>{ if(q.v.q!==1||q.v.p>140) return null; const r=qm(q.v,Q(64)); return nice(r)&&D_r43comp3(r)&&B_r43comp3(q.v).length===3?{}:null; },
  p=>'those bytes are one box in every frame of a big link that sends its frame 8000 times a second, 8 bits to a byte: find the rate the box carries, in kilobits a second',
  (p,x)=>qm(x,Q(64)),
  (p,x)=>B_r43comp3(x));
/* shared-link: a held slot for each worker at its peak rate: the link's rate over the peak rate */
T('43·comp3.held','43·comp3','kilobits a second','people','the shared-link technique',
  (q,c)=>{ const r=pk([50,64,100,128].filter(r=>{ const v=qd(q.v,Q(r)); return v.q===1&&v.p>=2&&v.p<=999; })); return r?{r}:null; },
  p=>'that is the rate of a link, and a fixed slot is held for each worker at its peak rate of '+p.r+' kilobits a second, whether the worker is busy or not: find how many workers the link carries',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>{ const n=qd(x,Q(p.r)); return N_r43comp3(n,[[qm(n,Q(10)),'the link is sized by the average, as if each worker sent only a tenth of the time'],[qa(n,Q(-1)),'one slot is kept back for marking the frame'],[qm(x,Q(p.r)),'the peak rate is multiplied in, not divided'],[qd(n,Q(8)),'the kilobits are taken as kilobytes']]); });
//@src
S('43·comp3.s_frame','43·comp3','bits','a frame of a shared line',()=>{ const n=pk([17,25,33,41,65,97,121]), w=pk(WHO); return {v:Q(n),story:w+' counts the bits in one frame of an office line at '+AT()+': '+n+' bits.'}; });
S('43·comp3.s_box','43·comp3','bytes','a box in a big frame',()=>{ const n=pk([9,12,15,25,50]), w=pk(WHO); return {v:Q(n),story:w+' reads a link’s layout at '+AT()+': one line rides in a box of '+n+' bytes in every frame.'}; });
