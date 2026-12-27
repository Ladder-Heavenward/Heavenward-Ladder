/* 4·comp2 When Does a Counter Run Out of Bits? (computing, rung 4: whole numbers, powers of two as the page uses them). Techniques:
   rollover, mixed-places, packed-fields, permission, short-and-long, rightmost-one, restore. Numbers only from the page: k bits name the
   numbers below 2ᵏ; 16 heads and 63 sectors of 512 bytes (the small disk in the mixed-places link is a made-up case); a 12-bit count
   field, 4096 ids a machine a tick; read 4, write 2, run 1, a mask clears bits (6 with 2 gives 4); six faces in 16 bits, not 18;
   five tapes 0 to 4 by the rightmost 1; n since-full copies hold 1 + 2 + … + n days of changes, twice that n · (n + 1).
   All techniques linked. */
//@nl
const W3_r04comp2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>=0?Q(v):null):v; if(!q||q.q!==1||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* mixed-places: cylinder, head and sector number to one block count, sectors numbered from 1 */
nl('4·comp2.block',{cite:'the mixed-places technique',mk:()=>{ const H=pick([2,4]), S=pick([8,9,10]); return {H,S,h:rint(0,H-1),s:rint(1,S)}; },
  say:(p,x,nm)=>'a small disk with '+p.H+' heads and '+p.S+' sectors to a ring names a sector by cylinder '+nm+', head '+p.h+' and sector number '+p.s+', the sectors numbered from 1; give its block count',
  f:(x,p)=>{ const c=wh(x); if(c===null||c<0) return null; const b=(c*p.H+p.h)*p.S+p.s-1; return b<=999?Q(b):null; },
  w:(x,p)=>{ const c=wh(x), r=(c*p.H+p.h)*p.S+p.s-1; return W3_r04comp2(Q(r),[['the sector number is used, not its place one less',(c*p.H+p.h)*p.S+p.s],['the cylinder and head are swapped',(p.h*p.H+c)*p.S+p.s-1],['the head place is taken as worth one block',c*p.H*p.S+p.h+p.s-1],['the cylinder place is taken as worth one ring',(c+p.h)*p.S+p.s-1]]); },
  ln:(x,p,r)=>'('+qs(x)+' · '+p.H+' + '+p.h+') · '+p.S+' + '+(p.s-1)+' = '+r});
/* permission: a mask clears every bit where it has a 1, digit by digit in eights */
nl('4·comp2.mask',{cite:'the permission technique',mk:()=>({m:pick([1,2,3,5,6,7])}),
  say:(p,x,nm)=>'a permission digit in eights is '+nm+', read 4, write 2, run 1, and the mask digit is '+p.m+'; the mask clears every bit where it has a 1: give the digit left',
  f:(x,p)=>{ const d=wh(x); return d!==null&&d>=0&&d<=7?Q(d&~p.m&7):null; },
  w:(x,p)=>{ const d=wh(x); return W3_r04comp2(Q(d&~p.m&7),[['the mask is taken away, not cleared bit by bit',d-p.m],['the mask’s bits are set, not cleared',d|p.m],['only the masked bits are kept',d&p.m],['the digit is left as it was',d]]); },
  ln:(x,p,r)=>qs(x)+' with the bits of '+p.m+' cleared = '+r});
/* short-and-long: n values, 2ᵏ ≤ n < 2ᵏ⁺¹, u = 2ᵏ⁺¹ − n of them k bits and the rest k + 1 */
nl('4·comp2.code',{cite:'the short-and-long technique',mk:()=>({}),
  say:(p,x,nm)=>'a short-and-long code is made for '+nm+' values, a count that is not a power of two; give the bits it takes to write each value once',
  f:x=>{ const n=wh(x); if(!(n>0)||n<3||n>60||(n&(n-1))===0) return null; let k=0; while(Math.pow(2,k+1)<=n) k++; const u=Math.pow(2,k+1)-n; return Q(u*k+(n-u)*(k+1)); },
  w:x=>{ const n=wh(x); let k=0; while(Math.pow(2,k+1)<=n) k++; const u=Math.pow(2,k+1)-n; return W3_r04comp2(Q(u*k+(n-u)*(k+1)),[['every value is given the longer code',n*(k+1)],['every value is given the shorter code',n*k],['the short codes go to the wrong number of values',(n-u)*k+u*(k+1)]]); },
  ln:(x,p,r)=>{ const n=wh(x); let k=0; while(Math.pow(2,k+1)<=n) k++; const u=Math.pow(2,k+1)-n; return 'k = '+k+', u = '+Math.pow(2,k+1)+' − '+n+' = '+u+': '+u+' · '+k+' + '+(n-u)+' · '+(k+1)+' = '+r; }});
/* rightmost-one: night i uses the tape whose number is the place of the rightmost 1 of i, tape 4 taking every higher place */
nl('4·comp2.tape',{cite:'the rightmost-one technique',mk:()=>({}),
  say:(p,x,nm)=>'five tapes are numbered 0 to 4, and on night '+nm+' the tape used is the place of the rightmost 1 of the night’s number in twos, tape 4 taking every higher place; give the tape',
  f:x=>{ const n=wh(x); if(!(n>0)||n>999) return null; let j=0; while(((n>>j)&1)===0) j++; return Q(Math.min(j,4)); },
  w:x=>{ const n=wh(x); let j=0; while(((n>>j)&1)===0) j++; let l=0; while(Math.pow(2,l+1)<=n) l++; return W3_r04comp2(Q(Math.min(j,4)),[['the leftmost 1 is read',Math.min(l,4)],['places are counted from 1',Math.min(j,4)+1],['the nights are shared among the five tapes in turn',n%5],['tape 4 is not given the higher places',j<=9?j:null]]); },
  ln:(x,p,r)=>{ const n=wh(x); return qs(x)+' in twos is '+n.toString(2)+': rightmost 1 at place '+r; }});
/* restore: n since-full copies hold 1 + 2 + … + n days of changes, half of n · (n + 1) */
nl('4·comp2.full',{cite:'the restore technique',mk:()=>({}),
  say:(p,x,nm)=>'after a full copy come '+nm+' nightly since-full copies, one day’s changes filling one tape’s worth; give how many days of changes the since-full copies hold together',
  f:x=>{ const n=wh(x); return n>0&&n>=2&&n<=40?Q(n*(n+1)/2):null; },
  w:x=>{ const n=wh(x); return W3_r04comp2(Q(n*(n+1)/2),[['the doubled sum is not halved',n*(n+1)],['each copy is taken to hold one day, as a since-last copy does',n],['each copy is taken to hold all n days',n*n]]); },
  ln:(x,p,r)=>'1 + 2 + … + '+qs(x)+' = '+qs(x)+' · '+(wh(x)+1)+' ÷ 2 = '+r});
/* restore: from since-last copies, the full copy and every one of them */
nl('4·comp2.restore',{cite:'the restore technique',mk:()=>({}),
  say:(p,x,nm)=>'after a full copy come '+nm+' nightly since-last copies, and then the computer fails; give how many copies the restore needs',
  f:x=>{ const n=wh(x); return n>0&&n>=3&&n<=60?Q(n+1):null; },
  w:x=>{ const n=wh(x); return W3_r04comp2(Q(n+1),[['the since-full rule is used: the full copy and the last',2],['the full copy is forgotten',n],['only the last copy is taken',1]]); },
  ln:(x,p,r)=>'the full copy and all '+qs(x)+' = '+r});
sd('4·comp2.counts','4·comp2','counts of nights, values and digits',()=>pick([pick([0,1,2,3,4,5,6,7]),pick([5,6,7,12,20,40,44,46,47,48]),pick([3,5,6,10])]));
//@st
const V3_r04comp2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.q!==1||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* rollover: a counter's width in bits to the ticks after which it runs out, 2ᵏ */
T('4·comp2.roll','4·comp2','bits','ticks','the rollover technique',
  (q,c)=>q.v.q===1&&q.v.p>=2&&q.v.p<=15?{k:q.v.p}:null,
  p=>'that is the width of a counter that counts ticks from its start, every bit used for the forward count; it names only the numbers below 2 to the power of its width, and one step past the largest it shows 0 again: find after how many ticks it runs out',
  (p,x)=>Q(Math.pow(2,p.k)),
  (p,x)=>V3_r04comp2(Q(Math.pow(2,p.k)),[[Q(Math.pow(2,p.k)-1),'the largest number it holds is taken as the run-out'],[Q(2*p.k),'the width is doubled, not two taken to its power'],[Q(Math.pow(2,p.k-1)),'a bit is set aside for moments before the start, though this counter keeps none'],[Q(p.k*p.k),'the power is turned round']]));
/* packed-fields: ticks to the most messages one machine can name, 2ᶜ a tick for a count field of c bits */
T('4·comp2.ids','4·comp2','ticks','messages','the packed-fields technique',
  q=>{ if(q.v.q!==1) return null; const c=pk([4,6,8,10,12].filter(c=>q.v.p*Math.pow(2,c)<=60000)); return c?{c}:null; },
  p=>'for that many ticks of its clock, one machine names its messages with ids whose count field is '+p.c+' bits wide, so it makes at most 2 to the power '+p.c+', which is '+Math.pow(2,p.c).toLocaleString('en-US')+', ids in one tick: find the most messages it can name',
  (p,x)=>qm(x,Q(Math.pow(2,p.c))),
  (p,x)=>[[qm(x,Q(p.c)),'the bits of the count field are taken as the ids'],[qm(x,Q(Math.pow(2,p.c)-1)),'the count is taken to start at 1, so the largest value is taken as the number'],[qa(x,Q(Math.pow(2,p.c))),'the ids a tick are added, not multiplied']]);
/* mixed-places: disk blocks to bytes, a sector of 512 bytes each */
T('4·comp2.sectors','4·comp2','blocks','bytes','the mixed-places technique',
  q=>q.v.q===1&&q.v.p>=1&&q.v.p<=117?{}:null,
  ()=>'those blocks are sectors of an old disk, named by cylinder, head and sector, each sector holding 512 bytes: find the bytes they hold',
  (p,x)=>qm(x,Q(512)),
  (p,x)=>[[x,'each block is taken as one byte'],[qm(x,Q(1024)),'each block is taken as a kilobyte'],[qm(x,Q(4096)),'the bits are counted, not the bytes']]);
//@src
S('4·comp2.s_count','4·comp2','bits','a counter in a program',()=>{ const n=pk([8,10,12,14,15]), w=pk(WHO); return {v:Q(n),story:w+' finds a counter of clock ticks in an old program at '+AT()+': it is held in '+n+' bits.'}; });
S('4·comp2.s_disk','4·comp2','blocks','a small part of an old disk',()=>{ const n=pk([8,16,20,40,63,100]), w=pk(WHO); return {v:Q(n),story:w+' copies a small part of an old disk at '+AT()+': '+n+' blocks.'}; });
