/* 41·crypt2 Can a Strong Cipher Be Built From Weaker Parts? (cryptography). Techniques: tree, swap-walk, round-count, one-pass,
   wide-block. Numbers only from the page: m runs of the doubler for an m-bit input, a tree of 2ᵐ leaves never stored; m + 1 worlds;
   loss m · q · ε, a doubler good to 2⁻¹²⁰, 64-bit inputs (2⁶) and about 2³⁰ questions giving 2⁻⁸⁴; three rounds against scrambling
   questions, four against undoing; loss about q² over 2ʰ, weak after a few hundred questions for halves of 16 bits; a fixed shuffle
   between two keys gives about half its block in bits of strength (128 to 64); a disk sector cut into a short part the size of a
   fingerprint and a long part. The fingerprint sizes (16, 32 or 64 bytes) and the other counts are made-up teaching cases.
   No link: the round-count technique gives three or four rounds by the kind of question asked, not from an amount. */
//@nl
const W_r41crypt2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* tree: an input of m bits picks one leaf of a tree of 2ᵐ, worked out in m runs, never stored */
nl('41·crypt2.leaves',{cite:'the tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a keyed function is grown as a tree from a doubler, on inputs of '+nm+' bits; give how many leaves the tree has, each the code of one input',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=9?Q(Math.pow(2,n)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt2(Q(Math.pow(2,n)),[['the runs of the doubler on one path are counted, not the leaves',n],['the bits are doubled, not two raised to their number',2*n],['the root is counted as one level, so one level too few',Math.pow(2,n-1)],['every node of the tree is counted, not only the leaves',Math.pow(2,n+1)-1]]); },
  ln:(x,p,r)=>'one leaf for each input: 2 to the power '+qs(x)+' = '+r});
/* swap-walk: the worlds from the real tree to a random map, one per level and one more */
nl('41·crypt2.worlds',{cite:'the swap-walk technique',mk:()=>({}),
  say:(p,x,nm)=>'a walk of worlds runs from the real tree, on inputs of '+nm+' bits, to a random map, one level of the doubler swapped for coins at each step; give how many worlds it lines up',
  f:x=>{ const n=wh(x); return n!==null&&n>=1&&n<=998?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt2(Q(n+1),[['the steps are counted, not the worlds',n],['the real tree is left out of the count',n],['a world is counted for every leaf on one path and every swap',2*n],['both ends are left out',n-1]]); },
  ln:(x,p,r)=>'W₀ to W_m: '+qs(x)+' + 1 = '+r});
/* swap-walk: the swaps, m levels and q nodes a level, each costing the part's advantage */
nl('41·crypt2.swaps',{cite:'the swap-walk technique',mk:()=>({q:pick([3,4,5,8,10,12])}),
  say:(p,x,nm)=>'the tree on inputs of '+nm+' bits is asked '+p.q+' questions, so each level’s swap touches at most '+p.q+' nodes; give how many times the doubler’s own advantage the loss can reach',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*p.q<=999?Q(n*p.q):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41crypt2(Q(n*p.q),[['each swap is taken to cost the advantage once, for the whole tree',1],['only the levels are counted',n],['only the questions are counted',p.q],['the levels and questions are added',n+p.q]]); },
  ln:(x,p,r)=>'loss ≤ m · q · ε = '+qs(x)+' · '+p.q+' · ε, so '+r+' times ε'});
/* swap-walk: bits of strength left, the doubler's 2^−e less the log of m and the log of q */
nl('41·crypt2.strength',{cite:'the swap-walk technique',mk:()=>pick([{m:64,lm:6,lq:30,qw:'about a billion (2³⁰)'},{m:32,lm:5,lq:20,qw:'about a million (2²⁰)'},{m:128,lm:7,lq:10,qw:'about a thousand (2¹⁰)'},{m:16,lm:4,lq:20,qw:'about a million (2²⁰)'}]),
  say:(p,x,nm)=>'a doubler is good to 2 to the power −'+nm+', and the tree grown from it takes '+p.m+'-bit inputs (2 to the '+p.lm+') and is asked '+p.qw+' questions; give the power of one half the tree is good to',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-p.lm-p.lq>=1&&n<=999?Q(n-p.lm-p.lq):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:W_r41crypt2(Q(n-p.lm-p.lq),[['the input length itself, not its power of two, is taken off',n-p.m-p.lq],['only the questions are charged',n-p.lq],['only the levels are charged',n-p.lm],['the powers are added on, as if the losses made it stronger',n+p.lm+p.lq]]); },
  ln:(x,p,r)=>'2^−'+qs(x)+' · 2^'+p.lm+' · 2^'+p.lq+' = 2^−('+qs(x)+' − '+p.lm+' − '+p.lq+') = 2^−'+r});
/* round-count: the loss q² over 2ʰ reaches about 1 at q = 2^(h/2) questions */
nl('41·crypt2.collide',{cite:'the round-count technique',mk:()=>({}),
  say:(p,x,nm)=>'half-swap rounds run on halves of '+nm+' bits, and the loss is about q² over 2ʰ for q questions; give the number of questions at which the loss reaches about 1',
  f:x=>{ const n=wh(x); return n!==null&&n>=2&&n<=18&&n%2===0?Q(Math.pow(2,n/2)):null; },
  w:x=>{ const n=wh(x); return n===null?[]:W_r41crypt2(Q(Math.pow(2,n/2)),[['the loss is taken to grow as q, not q²',Math.pow(2,n)],['the whole block of two halves is used',Math.pow(2,n)],['the half-length is halved, not the power',n/2],['the half-length is squared, the power and the square swapped',n*n],['the half-length is doubled, not used as a power',2*n]]); },
  ln:(x,p,r)=>'q² = 2^'+qs(x)+', so q = 2^'+(wh(x)/2)+' = '+r});
sd('41·crypt2.sizes','41·crypt2','input lengths, half lengths and advantages in bits',()=>pick([pick([2,3,4,5,6,8,9]),pick([8,10,12,14,16,18]),pick([60,80,100,120,128])]));
//@st
const qsub_r41crypt2=(a,b)=>qa(a,qn(b));
const OK_r41crypt2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!nice(v)||v.p/v.q>99999) return false; const T=BigInt(10);
  for(let E=-12;E<=12;E+=3){ const k=1-E; let n=BigInt(v.p), d=BigInt(v.q); if(k>=0) n*=T**BigInt(k); else d*=T**BigInt(-k); if(n%d!==BigInt(0)) continue; const t=n/d; if(t>=BigInt(10)&&t<BigInt(10000)) return true; } return false; };
const V_r41crypt2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r41crypt2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* one-pass: a fixed public shuffle of n-bit blocks between two added keys gives about n/2 bits of strength */
T('41·crypt2.onepass','41·crypt2','bits','bits','the one-pass technique',
  q=>{ if(q.v.q!==1||q.v.p<16||q.v.p%2||q.v.p>2048) return null; const r=qm(q.v,Q(1,2)); return OK_r41crypt2(r)&&V_r41crypt2(r,[[q.v,''],[qm(q.v,Q(1,4)),''],[qsub_r41crypt2(q.v,Q(1)),''],[qm(q.v,Q(2)),'']]).length===3?{}:null; },
  ()=>'that is the block length of a fixed public shuffle run between two added keys, and the key can be found once the known pairs times the runs of the shuffle reach 2 to that power, each about the square root: find its strength in bits',
  (p,x)=>qm(x,Q(1,2)),
  (p,x)=>V_r41crypt2(qm(x,Q(1,2)),[[x,'the block length is taken as the strength'],[qm(x,Q(1,4)),'the square root is taken of the half again'],[qm(x,Q(2)),'the two keys are taken to add their lengths'],[qsub_r41crypt2(x,Q(1)),'one known pair is taken to cost one bit']]));
/* wide-block: a sector cut into a short part the size of a fingerprint and a long part, which is the rest */
T('41·crypt2.wide','41·crypt2','bytes','bytes','the wide-block technique',
  (q,c)=>{ if(q.v.q!==1) return null; const h=pk([16,32,64].filter(h=>q.v.p>4*h&&q.v.p<=9000&&OK_r41crypt2(Q(q.v.p-h))&&V_r41crypt2(Q(q.v.p-h),[[q.v,''],[Q(q.v.p-2*h),''],[Q(h),''],[Q(q.v.p+h),'']]).length===3)); return h?{h}:null; },
  p=>'that is the size of a disk sector locked as one block, cut into a short part the size of a fingerprint, '+p.h+' bytes, and a long part holding the rest: find the long part in bytes',
  (p,x)=>qsub_r41crypt2(x,Q(p.h)),
  (p,x)=>V_r41crypt2(qsub_r41crypt2(x,Q(p.h)),[[x,'the short part is not taken out'],[qsub_r41crypt2(x,Q(2*p.h)),'the fingerprint is taken out twice, once for each squeeze'],[Q(p.h),'the short part is given'],[qa(x,Q(p.h)),'the fingerprint is added on as a fresh block']]),{par:1});
//@src
S('41·crypt2.s_block','41·crypt2','bits','a block length on a chip',()=>{ const n=pk([32,64,128,256]), w=pk(WHO); return {v:Q(n),story:w+' reads the block length of a fixed shuffle wired into a chip at '+AT()+': '+n+' bits.'}; });
S('41·crypt2.s_sector','41·crypt2','bytes','a disk sector',()=>{ const n=pk([512,520,528,544,600,800]), w=pk(WHO); return {v:Q(n),story:w+' looks up the sector size of an old disk at '+AT()+': '+n+' bytes.'}; });
