/* 50·comp6 Can a Tune Be Written as Data? (computing, music). Techniques: unrolling, up-down, nested-score, reduction, two-form,
   register-tune, sound-mapping. Numbers only from the page: bars 1 to 3 under a repeat with one-bar endings 4 and 5, a tail of 6 to 8,
   from the top to the end: 4 + 7 + 4 = 15 bars played; n notes give 3ⁿ⁻¹ up-down codes; a bar of 1 + 2 + 3 + 9 = 15 parts and 14 links;
   5! = 120 orders of free blocks, 3! = 6 with first and last fixed; n cells run at most 2ⁿ − 1 ticks, at four ticks a second;
   levels mapped in a line onto hours 0 to 24, then f₀ · 2^(h/12). Other bar counts, cells, rates and frequencies are dealt cases.
   No link: the reduction technique keeps the most stable note of each group by preference rules, a choice and not an amount. */
//@nl
const WP_r50comp6=x=>{ const n=wh(x); return n!=null&&n>0?n:null; };
const W3_r50comp6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q<1||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const FA_r50comp6=n=>{ let r=1; for(let i=2;i<=n;i++) r*=i; return r; };
/* unrolling: n bars under a repeat with one-bar first and second endings, a tail of t bars, then from the top to the end */
nl('50·comp6.unroll',{cite:'the unrolling technique',mk:()=>({t:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a score has '+nm+' bars under a repeat sign, a first ending of one bar that sends the player back, a second ending of one bar marked “end”, then '+p.t+' more bar'+(p.t===1?'':'s')+' and “from the top, to the end”; after the jump the repeat is not taken again: give the bars actually played',
  f:(x,p)=>{ const n=WP_r50comp6(x); if(!n||n>60) return null; return Q(3*n+3+p.t); },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp6(Q(3*n+3+p.t),[['the piece is taken as twice its written bars',2*(n+2+p.t)],['the jump from the top is forgotten',2*n+2+p.t],['the bars after the second ending are played again after the jump',3*n+3+2*p.t],['the repeat is taken again after the jump',4*n+4+p.t]]); },
  ln:(x,p,r)=>'('+qs(x)+' + 1) + ('+qs(x)+' + 1 + '+p.t+') + ('+qs(x)+' + 1) = '+r});
/* up-down: a tune of n notes has a code of n − 1 letters over U, D, R: 3ⁿ⁻¹ codes */
nl('50·comp6.codes',{cite:'the up-down technique',mk:()=>({}),
  say:(p,x,nm)=>'a tune of '+nm+' notes is written as its up-down code, one letter U, D or R for each note after the first; give how many codes there are for tunes of that length',
  f:x=>{ const n=WP_r50comp6(x); if(!n||n<2) return null; const r=Math.pow(3,n-1); return r<=999?Q(r):null; },
  w:x=>{ const n=wh(x); return W3_r50comp6(Q(Math.pow(3,n-1)),[['the first note is given a letter too',Math.pow(3,n)],['the repeat letter is forgotten',Math.pow(2,n-1)],['the choices are added, not multiplied',3*(n-1)]]); },
  ln:(x,p,r)=>'3 to the power ('+qs(x)+' − 1) = '+r});
/* nested-score: a bar holding s staves, l layers and n notes is a tree of 1 + s + l + n parts and one link fewer */
nl('50·comp6.links',{cite:'the nested-score technique',mk:()=>pick([{s:1,l:1},{s:2,l:2},{s:2,l:3},{s:3,l:4}]),
  say:(p,x,nm)=>'a bar is stored as a tree of nested parts: the bar, '+p.s+' '+(p.s===1?'staff':'staves')+', '+p.l+' layer'+(p.l===1?'':'s')+' and '+nm+' notes, each part inside exactly one other; give how many links the tree has',
  f:(x,p)=>{ const n=WP_r50comp6(x); return n&&n<=200?Q(p.s+p.l+n):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp6(Q(p.s+p.l+n),[['the parts are counted, not the links',1+p.s+p.l+n],['only the notes are counted',n],['the layers are left out, as if notes sat straight in a staff',p.s+n]]); },
  ln:(x,p,r)=>'parts 1 + '+p.s+' + '+p.l+' + '+qs(x)+', links one fewer: '+r});
/* two-form: n free blocks give n! orders; fixing the first and last leaves (n − 2)! */
nl('50·comp6.orders',{cite:'the two-form technique',mk:()=>pick([{f:0},{f:2}]),
  say:(p,x,nm)=>'a piece is written as '+nm+' blocks, each complete in itself, played in any order'+(p.f?' except that the first and last blocks are fixed':'')+'; give how many orders there are',
  f:(x,p)=>{ const n=WP_r50comp6(x); if(!n||n<p.f+2||n>p.f+6) return null; return Q(FA_r50comp6(n-p.f)); },
  w:(x,p)=>{ const n=wh(x); return W3_r50comp6(Q(FA_r50comp6(n-p.f)),[['the blocks are squared, not taken as a factorial',n*n],[p.f?'the fixed blocks are left free':'one block is taken as fixed',p.f?FA_r50comp6(n):FA_r50comp6(n-1)],['each block is taken as two choices',Math.pow(2,n-p.f)]]); },
  ln:(x,p,r)=>(p.f?'('+qs(x)+' − 2)!':qs(x)+'!')+' = '+r});
sd('50·comp6.counts','50·comp6','counts of bars, notes and blocks',()=>pick([pick([2,3,4,5,6]),pick([3,4,5,6,7,8]),pick([4,6,8,9,10,12])]));
//@st
const DS_r50comp6=v=>{ if(!v||!(v.p>0)) return false; let f=qf(v); if(!isFinite(f)||f<=0) return false; while(f>=1000) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const V3_r50comp6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!DS_r50comp6(v)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* register-tune: a shift register of n bit cells runs at most 2ⁿ − 1 ticks before its tune repeats */
T('50·comp6.round','50·comp6','bits','ticks','the register-tune technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=9?{n:q.v.p}:null,
  p=>'that is the number of cells in a shift register that writes a tune, each cell holding one bit; at each tick every bit moves one cell along and the new first bit is the or-but-not-both of two chosen cells, and the taps are well chosen: find the most ticks it runs before the tune repeats',
  (p,x)=>Q(Math.pow(2,p.n)-1),
  (p,x)=>V3_r50comp6(Q(Math.pow(2,p.n)-1),[[Q(Math.pow(2,p.n)),'the all-zero state is counted in the loop'],[Q(2*p.n),'the cells are doubled, not two taken to their power'],[Q(Math.pow(2,p.n-1)),'one cell too few is counted'],[Q(p.n*p.n),'the power is turned round']]));
/* register-tune: ticks to seconds at a set rate of ticks a second */
T('50·comp6.time','50·comp6','ticks','seconds','the register-tune technique',
  q=>{ const r=pk([2,4,5,8,10].filter(r=>{ const v=qd(q.v,Q(r)); return nice(v)&&DS_r50comp6(v); })); return r?{r}:null; },
  p=>'those are ticks of a music box whose shift register steps '+p.r+' times a second, one note a tick: find how long they last in seconds',
  (p,x)=>qd(x,Q(p.r)),
  (p,x)=>V3_r50comp6(qd(x,Q(p.r)),[[qm(x,Q(p.r)),'the ticks are multiplied by the rate, not divided'],[x,'each tick is taken to last a second'],[qm(qd(x,Q(p.r)),Q(60)),'the rate is read as ticks a minute'],[qd(x,Q(p.r*2)),'the rate is doubled']]));
/* sound-mapping: the frequency for the lowest value to the frequency for a value halfway up or at the top, by hours 0 to 24 */
T('50·comp6.map','50·comp6','hertz','hertz','the sound-mapping technique',
  q=>{ const c=pk([[12,'halfway up the range'],[24,'at the top of the range']].filter(([h])=>{ const v=qm(q.v,Q(h===12?2:4)); return nice(v)&&DS_r50comp6(v)&&qf(v)<=8000; })); return c?{h:c[0],d:c[1]}:null; },
  p=>'that is the pitch given to the lowest value of a column of data; the values are mapped in a line onto hours, the lowest at hour 0 and the highest at hour 24, then to frequency by f₀ · 2^(h/12); a value '+p.d+' is wanted, at hour '+p.h+': find its frequency in hertz',
  (p,x)=>qm(x,Q(p.h===12?2:4)),
  (p,x)=>V3_r50comp6(qm(x,Q(p.h===12?2:4)),(p.h===12?[[qm(x,Q(5,2)),'the value is set straight onto frequency in a line, from f₀ up to 4f₀'],[qm(x,Q(4)),'the top of the range is used'],[qm(x,Q(12)),'the hours are taken as a factor'],[qa(x,Q(12)),'twelve hertz are added for the twelve hours']]
    :[[qm(x,Q(2)),'twenty-four hours are taken as one octave'],[qm(x,Q(3)),'two octaves are taken as f₀ added twice'],[qm(x,Q(24)),'the hours are taken as a factor'],[qa(x,Q(24)),'twenty-four hertz are added for the hours']]).map(z=>[z[0],z[1]])));
//@src
S('50·comp6.s_box','50·comp6','bits','a music box’s register',()=>{ const n=pk([3,4,5,6,7,8]), w=pk(WHO); return {v:Q(n),story:w+' opens a music box with no stored tune at '+AT()+': its shift register holds '+n+' bits.'}; });
S('50·comp6.s_low','50·comp6','hertz','the lowest pitch of a data tune',()=>{ const n=pk([110,130,150,165,220,250]), w=pk(WHO); return {v:Q(n),story:w+' sets up a column of river levels to be heard at '+AT()+': the lowest level sounds at '+n+' hertz.'}; });
