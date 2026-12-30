/* 39·comp15 How Does a Processor Talk to Its Parts? (computing, rung 39). Techniques: stored-steps, handshake, turn-over,
   block-copy, four-kinds, hand-on, fitted-line. Numbers from the page: rows of 1s and 0s, one bit a door (eight doors), every
   instruction starting with the fetch rows 0 and 1; a burst of L beats of S bytes from address a (1000, 4, 8: 32 bytes in at least
   8 rises), L rises plus every rise either side was not ready; turn over when more than half of n wires would flip; eight dots a
   word, a shape shifted part way into a word spills into the next; n numbers in v lanes take n/v + s turns, speed-up n/(n/v + s)
   (64, 8, 4 gives 16/3); grids of side n multiplied in 3n − 2 ticks, each number read once; doubling time = years × log 2 over the
   log of the factor; four times the price, sixteen times the work. Bus widths, lane counts, set-up costs, offsets and growth factors
   other than the page's are cases.
   Station: bytes of a burst to clock rises (ticks), S bytes a beat. No link: the block-copy technique's tables of three (256) is a
   single number, used here only through its words of eight dots. */
//@nl
const W_r39comp15=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r39comp15=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* stored-steps: an instruction's own rows plus the two fetch rows */
nl('39·comp15.steps',{cite:'the stored-steps technique',mk:()=>({}),
  say:(p,x,nm)=>'an instruction’s own list in the control store is '+nm+' rows long, and every instruction starts with the 2 fetch rows; give how many rows the step counter runs through for it',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(n+2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp15(Q(n+2),[['the fetch rows are forgotten',Q(n)],['only one fetch row is counted',Q(n+1)],['the fetch rows are run again for every row',Q(3*n)]]):[]; },
  ln:(x,p,r)=>'2 fetch rows + '+qs(x)+' rows of its own = '+r});
/* stored-steps: a control store of rows, one bit for each door */
nl('39·comp15.store',{cite:'the stored-steps technique',mk:()=>({d:pick([8,10,12,16])}),
  say:(p,x,nm)=>'a control store holds '+nm+' rows, and each row has one bit for each of '+p.d+' doors onto and off the shared lines; give how many bits the store holds',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r39comp15(Q(n*p.d)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp15(Q(n*p.d),[['the rows and the doors are added, not multiplied',Q(n+p.d)],['one bit is counted for each row',Q(n)],['each door is given a byte, not a bit',Q(n*p.d*8)],['the bits are counted in bytes',Q(n*p.d,8)]]):[]; },
  ln:(x,p,r)=>qs(x)+' rows × '+p.d+' bits = '+r});
/* handshake: a burst of L beats takes L rises plus each rise one side was not ready */
nl('39·comp15.rises',{cite:'the handshake technique',mk:()=>({w:pick([1,2,3,4,5]),s:pick([4,8])}),
  say:(p,x,nm)=>'a burst of '+nm+' beats of '+p.s+' bytes crosses a handshake, and on '+p.w+' rise'+(p.w===1?'':'s')+' of the clock one side was not ready; give how many rises the burst takes',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=256?Q(n+p.w):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp15(Q(n+p.w),[['the rises where one side was not ready are left out',Q(n)],['the bytes are counted as rises',Q(n*p.s+p.w)],['the waiting rises are taken off, not added',Q(n-p.w)],['one rise is counted for the first beat only',Q(1+p.w)]]):[]; },
  ln:(x,p,r)=>qs(x)+' beats + '+p.w+' waiting = '+r});
/* handshake: the address of the last word of a burst, a + (L − 1)S */
nl('39·comp15.last',{cite:'the handshake technique',mk:()=>({a:pick([0,100,200,300,500]),s:pick([2,4,8])}),
  say:(p,x,nm)=>'a burst of '+nm+' beats of '+p.s+' bytes each starts at address '+p.a+'; give the address of its last word',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2?G_r39comp15(Q(p.a+(n-1)*p.s)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp15(Q(p.a+(n-1)*p.s),[['the address after the last word is given',Q(p.a+n*p.s)],['the addresses are taken to rise by 1 a beat',Q(p.a+n-1)],['the start address is left out',Q((n-1)*p.s)]]):[]; },
  ln:(x,p,r)=>p.a+' + ('+qs(x)+' − 1) × '+p.s+' = '+r});
/* turn-over: on n wires, d differing places flip d wires, or n − d when more than half would flip */
nl('39·comp15.flip',{cite:'the turn-over technique',mk:()=>({n:pick([8,8,16])}),
  say:(p,x,nm)=>'a new word differs in '+nm+' places from what '+p.n+' data wires show now; with the turn-over flag, give how many data wires flip',
  f:(x,p)=>{ const d=wh(x); return d&&d>=1&&d<p.n?Q(d*2>p.n?p.n-d:d):null; },
  w:(x,p)=>{ const d=wh(x); if(!d) return []; const r=d*2>p.n?p.n-d:d; return W_r39comp15(Q(r),[['the word is sent as it is',Q(d)],['the word is always turned over',Q(p.n-d)],['the flag wire is counted as a data wire',Q(r+1)]]); },
  ln:(x,p,r)=>{ const d=wh(x); return d*2>p.n?qs(x)+' is more than half of '+p.n+': send the not, '+p.n+' − '+qs(x)+' = '+r:qs(x)+' is not more than half of '+p.n+': send it as it is, '+r; }});
/* block-copy: a shape w dots wide, shifted o dots into a word of eight, touches ⌈(o + w)/8⌉ words */
nl('39·comp15.words',{cite:'the block-copy technique',mk:()=>({o:pick([1,2,3,4,5,6,7])}),
  say:(p,x,nm)=>'a shape '+nm+' dots wide is drawn starting '+p.o+' dot'+(p.o===1?'':'s')+' into a screen word of eight dots, its overflow carried into the next words; give how many words of each row it touches',
  f:(x,p)=>{ const w=wh(x); return w&&w>=2&&w<=400?Q(Math.ceil((p.o+w)/8)):null; },
  w:(x,p)=>{ const w=wh(x); return w?W_r39comp15(Q(Math.ceil((p.o+w)/8)),[['the shift is left out',Q(Math.ceil(w/8))],['the words are rounded down',Q(Math.floor((p.o+w)/8))],['one word more is always added for the shift',Q(Math.ceil(w/8)+1)],['every dot is taken as a word',Q(w)]]):[]; },
  ln:(x,p,r)=>'⌈('+p.o+' + '+qs(x)+') ÷ 8⌉ = '+r});
/* four-kinds: n numbers in v lanes with a set-up of s turns: speed-up n ÷ (n/v + s) */
nl('39·comp15.lanes',{cite:'the four-kinds technique',mk:()=>pick([{v:4,s:1},{v:4,s:2},{v:8,s:2},{v:8,s:4},{v:16,s:2},{v:2,s:1}]),
  say:(p,x,nm)=>'a row of '+nm+' numbers is worked by one instruction in '+p.v+' lanes, with a set-up of '+p.s+' turn'+(p.s===1?'':'s')+'; give the speed-up over one number a turn',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=512?G_r39comp15(Q(n*p.v,n+p.s*p.v)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r39comp15(Q(n*p.v,n+p.s*p.v),[['the set-up is left out',Q(p.v)],['the lanes are left out',Q(n,n+p.s)],['the set-up is paid for every lane',Q(n*p.v,n+p.s*p.v*p.v)],['the turns are given, not the speed-up',qa(Q(n,p.v),Q(p.s))]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+'/'+p.v+' + '+p.s+') = '+r});
/* hand-on: grids of side n multiplied in 3n − 2 ticks */
nl('39·comp15.ticks',{cite:'the hand-on technique',mk:()=>({}),
  say:(p,x,nm)=>'two grids of side '+nm+' are multiplied on a square of cells that hand numbers on, the inputs fed in one tick apart; give how many ticks until the last pair reaches the far corner',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=300?Q(3*n-2):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp15(Q(3*n-2),[['the one-tick lags of the inputs are left out',Q(n)],['the ticks are counted as 3n',Q(3*n)],['one tick is taken for every multiply-add',Q(n*n*n)],['only one side’s lag is added',Q(2*n-1)]]):[]; },
  ln:(x,p,r)=>'3 × '+qs(x)+' − 2 = '+r});
/* hand-on: each number of both grids is read from memory once */
nl('39·comp15.reads',{cite:'the hand-on technique',mk:()=>({}),
  say:(p,x,nm)=>'two grids of side '+nm+' are multiplied on a square of cells that hand numbers on; give how many numbers are read from memory',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=22?Q(2*n*n):null; },
  w:x=>{ const n=wh(x); return n?W_r39comp15(Q(2*n*n),[['a number is read for every multiply-add',Q(n*n*n)],['only one grid is counted',Q(n*n)],['only one edge row and column are counted',Q(2*n)]]):[]; },
  ln:(x,p,r)=>'2 grids × '+qs(x)+'² numbers = '+r});
/* fitted-line: a factor 2ᵏ in y years doubles every y/k years */
nl('39·comp15.double',{cite:'the fitted-line technique',mk:()=>({k:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'on log paper a straight line shows a measure of computers growing by a factor of '+Math.pow(2,p.k)+' in '+nm+' years; give the doubling time in years',
  f:(x,p)=>x.p>0?G_r39comp15(qd(x,Q(p.k))):null,
  w:(x,p)=>W_r39comp15(qd(x,Q(p.k)),[['the years are divided by the factor, not by its log',qd(x,Q(Math.pow(2,p.k)))],['the years are multiplied by the log',qm(x,Q(p.k))],['the factor is taken as one doubling',x]]),
  ln:(x,p,r)=>qs(x)+' × log 2 ÷ log '+Math.pow(2,p.k)+' = '+qs(x)+' ÷ '+p.k+' = '+r});
/* fitted-line: on log-log paper the old price rule has slope 2: c times the price, c² times the work */
nl('39·comp15.grosch',{cite:'the fitted-line technique',mk:()=>({}),
  say:(p,x,nm)=>'an old rule, a line of slope 2 on paper with both axes in logs, links a computer’s work to its price; give how many times the work a machine '+nm+' times the price does',
  f:x=>{ const c=wh(x); return c&&c>=2&&c<=31?Q(c*c):null; },
  w:x=>{ const c=wh(x); return c?W_r39comp15(Q(c*c),[['the slope is taken as the factor of work',Q(2*c)],['the work is taken in step with the price',Q(c)],['the slope is added to the price',Q(c+2)]]):[]; },
  ln:(x,p,r)=>qs(x)+'² = '+r});
sd('39·comp15.counts','39·comp15','counts of rows, beats, places and dots',()=>pick([pick([2,3,4,5,6,7]),pick([8,10,12,16,24,32,64]),pick([3,4,5,6,9,10])]));
//@st
const D_r39comp15=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return f>=1&&f<=999.9&&Math.abs(Math.round(f*10)-f*10)<1e-6; };
/* handshake: bytes of a burst to the clock rises it takes at best, S bytes a beat, one beat a rise */
T('39·comp15.beats','39·comp15','bytes','ticks','the handshake technique',
  q=>{ if(q.v.q!==1) return null; const s=pk([4,8,16].filter(s=>{ const v=qd(q.v,Q(s)); return v.q===1&&v.p>=2&&D_r39comp15(v)&&D_r39comp15(qm(q.v,Q(8)))&&D_r39comp15(qd(v,Q(2))); })); return s?{s}:null; },
  p=>'a block of bytes goes across a chip as one burst over a handshake, '+p.s+' bytes a beat, and at best one beat moves on each rise of the clock: find the fewest clock rises, in ticks',
  (p,x)=>qd(x,Q(p.s)),
  (p,x)=>[[qm(x,Q(8)),'the bits are counted as the rises'],[qd(x,Q(2*p.s)),'two beats are taken to move on each rise'],[x,'each byte is taken as one beat']]);
//@src
S('39·comp15.s_burst','39·comp15','bytes','a block to move across a chip',()=>{ const n=pk([32,64,128,256,512,1024,2048]), w=pk(WHO); return {v:Q(n),story:w+' watches a processor read a block from memory at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
