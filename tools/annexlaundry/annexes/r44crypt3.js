/* 44·crypt3 How Is a Modern Block Cipher Built From a Finite Field? (modern ciphers). Techniques: power-table, reciprocal-table,
   substitute-and-spread, field-tag, place-mask, degree, margin, unlike-rounds. Numbers only from the page: the field of 256 members,
   logs to the base 03 on the clock of 255 (log 57 = 98, log 83 = 80, 98 + 80 = 178; 02 is 03 to the 25th and returns after 51
   steps); a change passes a table with chance at most 4 in 256 = 1/64; a block of 16 bytes as a 4 by 4 grid; any four rounds force
   at least 25 tables, 1/64 each, so 2 to the −150; the tag polynomial has degree m in H (header, locked blocks, lengths); the next
   block's mask costs one doubling, blocks of 16 bytes; a toy round x to (x + k)³ on the clock of 11, r rounds of degree 3ʳ, fixed by
   d + 1 pairs; about 2 to the n/2 texts hold a pair one round apart.
   No link: the margin technique adds rounds past every surviving pattern with a margin the designer chooses, a judgement and not a
   count; the reciprocal-table technique's bounds (4 in 256, a lean of 1/16, degree 7) are fixed numbers of one table with nothing
   to carry in, and its chance is used in the track link. */
//@nl
const W_r44crypt3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r44crypt3=(a,b)=>b?G_r44crypt3(b,a%b):a;
/* power-table: the log of a product is the sum of the logs on the clock of 255 */
nl('44·crypt3.logmul',{cite:'the power-table technique',mk:()=>({b:pick([25,80,98,100,160,200,240])}),
  say:(p,x,nm)=>'in the field of 256 members, logs taken to the base 03, one byte has log '+nm+' and another log '+p.b+'; give the log of their product',
  f:(x,p)=>{ const a=wh(x); return a!==null&&a>=1&&a<=254&&(a+p.b)%255>0?Q((a+p.b)%255):null; },
  w:(x,p)=>{ const a=wh(x); return W_r44crypt3(Q((a+p.b)%255),[['the logs are added with no clock',a+p.b],['the clock of 256 is used, not 255',(a+p.b)%256],['the logs are multiplied',(a*p.b)%255],['one log is taken from the other',Math.abs(a-p.b)]]); },
  ln:(x,p,r)=>qs(x)+' + '+p.b+' on the clock of 255 = '+r});
/* power-table: the reciprocal's log is 255 − log a */
nl('44·crypt3.recip',{cite:'the power-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a byte other than 0 of the field of 256 members has log '+nm+' to the base 03; give the log of its reciprocal',
  f:x=>{ const a=wh(x); return a!==null&&a>=1&&a<=254?Q(255-a):null; },
  w:x=>{ const a=wh(x); return W_r44crypt3(Q(255-a),[['the clock of 256 is used, not 255',256-a],['the q − 2 of the reciprocal’s power is taken as the clock',254-a],['the log is halved, as for a square root',a%2?null:a/2],['the log is taken as its own reciprocal’s',a]]); },
  ln:(x,p,r)=>'255 − '+qs(x)+' = '+r});
/* power-table: the member 03ᵏ returns to 1 after 255 ÷ gcd(k, 255) steps (02 = 03 to the 25th: 51) */
nl('44·crypt3.order',{cite:'the power-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a member of the field of 256 members is 03 to the power '+nm+', and 03 reaches all 255 members other than 0; give how many steps its own powers take to come back to 1',
  f:x=>{ const k=wh(x); return k!==null&&k>=1&&k<=254?Q(255/G_r44crypt3(k,255)):null; },
  w:x=>{ const k=wh(x), g=G_r44crypt3(k,255); return W_r44crypt3(Q(255/g),[['every member other than 03 is taken to reach all 255',255],['the shared factor is given, not the steps',g],['the power is taken off the 255',255-k],['the clock of 256 is used',256/G_r44crypt3(k,256)]]); },
  ln:(x,p,r)=>'255 ÷ gcd('+qs(x)+', 255) = 255 ÷ '+G_r44crypt3(wh(x),255)+' = '+r});
/* substitute-and-spread: any four rounds force at least 25 tables to carry a change */
nl('44·crypt3.track',{cite:'the substitute-and-spread technique',mk:()=>({}),
  say:(p,x,nm)=>'a change is tracked through '+nm+' rounds of the 2001 cipher, taken in runs of four, and any four rounds force at least 25 tables to carry it; give the least number of tables it passes',
  f:x=>{ const r=wh(x); return r!==null&&r>=4&&r%4===0&&25*r/4<=999?Q(25*r/4):null; },
  w:x=>{ const r=wh(x); return W_r44crypt3(Q(25*r/4),[['25 tables are counted in every round',25*r],['the grid’s five bytes are counted once a round',5*r],['only one run of four rounds is counted',25],['the 16 tables of a round are counted in every round',16*r]]); },
  ln:(x,p,r)=>'25 × '+qs(x)+' ÷ 4 = '+r});
/* reciprocal-table: each table passes a change with chance at most 1/64 = 2⁻⁶, so t tables give 2 to the −6t */
nl('44·crypt3.chance',{cite:'the reciprocal-table technique',mk:()=>({}),
  say:(p,x,nm)=>'a tracked change must pass '+nm+' byte tables, each built from the reciprocal so it passes with chance at most 4 in 256, which is 1 in 2 to the 6; the chance it survives them all is at most 1 in 2 to some power: give that power',
  f:x=>{ const t=wh(x); return t!==null&&t>=1&&6*t<=999?Q(6*t):null; },
  w:x=>{ const t=wh(x); return W_r44crypt3(Q(6*t),[['the chance is taken as 1 in 256 a table',8*t],['the powers are added once, not once a table',t+6],['the chance is taken as 4 in 256 read as 2 to the −4',4*t],['the 64 is taken as the power',64*t]]); },
  ln:(x,p,r)=>'6 × '+qs(x)+' = '+r+', so the chance is at most 1 in 2^'+r});
/* degree: r rounds of cubing on a prime clock give degree 3ʳ, fixed by 3ʳ + 1 pairs */
nl('44·crypt3.degree',{cite:'the degree technique',mk:()=>({}),
  say:(p,x,nm)=>'a toy cipher on a prime clock sends x to (x + k)³ in each of '+nm+' rounds, so its output is a polynomial in its input; give how many pairs of message and locked text fix it',
  f:x=>{ const r=wh(x); return r!==null&&r>=1&&r<=6?Q(Math.pow(3,r)+1):null; },
  w:x=>{ const r=wh(x); return W_r44crypt3(Q(Math.pow(3,r)+1),[['the degree is given, not one more',Math.pow(3,r)],['the degrees of the rounds are added, not multiplied',3*r+1],['the rounds are taken as the power of 4 pairs a round',Math.pow(4,r)],['the degree is taken one round too far',Math.pow(3,r+1)+1]]); },
  ln:(x,p,r)=>'3^'+qs(x)+' + 1 = '+r});
/* field-tag: header, m locked blocks and the lengths block make a polynomial in H of degree m + 2 */
nl('44·crypt3.tag',{cite:'the field-tag technique',mk:()=>({}),
  say:(p,x,nm)=>'a packet tagged in a field of blocks has one header block, '+nm+' locked blocks and one block of lengths, X₁ times H to the number of blocks down to the last times H; give the degree of the tag polynomial, the most roots a forger may hit',
  f:x=>{ const m=wh(x); return m!==null&&m>=1&&m+2<=999?Q(m+2):null; },
  w:x=>{ const m=wh(x); return W_r44crypt3(Q(m+2),[['only the locked blocks are counted',m],['the lengths block is left out',m+1],['the degree is taken as one less than the blocks, as in a plain polynomial',m+1],['every block is counted twice, once locked and once tagged',2*m+2]]); },
  ln:(x,p,r)=>'1 + '+qs(x)+' + 1 = '+r});
/* place-mask: one doubling a block, so the last of a sector's blocks of 16 bytes is x/16 − 1 doublings on */
nl('44·crypt3.mask',{cite:'the place-mask technique',mk:()=>({}),
  say:(p,x,nm)=>'a disk sector of '+nm+' bytes is locked in blocks of 16 bytes, the first at place 0, and each next block’s mask is the last one doubled; give how many doublings carry the first mask to the last block’s',
  f:x=>{ const n=wh(x); return n!==null&&n>=32&&n%16===0&&n/16-1<=999?Q(n/16-1):null; },
  w:x=>{ const n=wh(x); return W_r44crypt3(Q(n/16-1),[['the blocks are counted, not the steps between them',n/16],['the blocks are taken as 8 bytes',n/8-1],['the block is taken as 128 bytes, its bits',n%128===0&&n>=256?n/128-1:null],['a doubling is taken for every byte',n-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 16 − 1 = '+r});
/* unlike-rounds: a pair one round apart is found among about 2 to the n/2 texts */
nl('44·crypt3.slide',{cite:'the unlike-rounds technique',mk:()=>({}),
  say:(p,x,nm)=>'a cipher whose every round is the same keyed map works on blocks of '+nm+' bits, and a pair one round apart is a match among random draws; give the power of 2 that counts about how many texts hold such a pair',
  f:x=>{ const n=wh(x); return n!==null&&n>=8&&n%2===0&&n<=999?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r44crypt3(Q(n/2),[['every block is taken to be needed, not a match among draws',n],['the rounds are taken to multiply the work',n/2*10],['the match is taken to need a quarter of the bits',n%4===0?n/4:null],['one bit is taken off for the pair',n-1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
sd('44·crypt3.counts','44·crypt3','logs, rounds, tables, blocks and sector bytes',()=>pick([pick([25,57,80,98,100,178,200]),pick([4,8,12,16,2,3]),pick([10,25,50,5]),pick([256,512,4096,64,128])]));
//@st
const D_r44crypt3=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r44crypt3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r44crypt3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const L_r44crypt3=x=>N_r44crypt3(qd(x,Q(16)),[[qd(x,Q(8)),'the block is taken as 8 bytes, as in older ciphers'],[qd(x,Q(4)),'a column of the grid is taken as the block'],[qd(x,Q(128)),'the 128 bits of a block are taken as bytes'],[qd(x,Q(256)),'the field’s 256 members are taken as the block size']]);
/* substitute-and-spread: bytes to blocks of 16 bytes, each a 4 by 4 grid */
T('44·crypt3.blocks','44·crypt3','bytes','blocks','the substitute-and-spread technique',
  q=>{ if(q.v.q!==1||q.v.p%16!==0) return null; const r=qd(q.v,Q(16)); return D_r44crypt3(r)&&L_r44crypt3(q.v).length===3?{}:null; },
  ()=>'those bytes are locked by the 2001 cipher, which writes each block as a 4 by 4 grid of bytes filled column by column: find the blocks',
  (p,x)=>qd(x,Q(16)),
  (p,x)=>L_r44crypt3(x));
//@src
S('44·crypt3.s_file','44·crypt3','bytes','a file to lock',()=>{ const n=pk([160,320,480,512,640,800,960,1600,3200]), w=pk(WHO); return {v:Q(n),story:w+' locks a small file at '+AT()+': '+n.toLocaleString('en-US')+' bytes.'}; });
