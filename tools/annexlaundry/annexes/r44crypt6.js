/* 44·crypt6 Can a Key Maker Hide a Back Door in the Keys? (keys and key exchange). Techniques: public-digits, hidden-link,
   leaking-maker, short-check. Numbers only from the page: a constant weak with chance 2⁻ʷ among 2ᵏ candidates leaves at most 2ᵏ⁻ʷ
   (2³² × 2⁻²⁰ = 2¹², 2⁶ × 2⁻²⁰ = 2⁻¹⁴; 64 variants are 6 bits); the locked seed fills the top half of n's bits; a k-bit check is met
   by about 2ᵏ tries (2¹² = 4096), and t tries all fail with chance at most e to the −t/2ᵏ (4 × 4096 tries: e⁻⁴).
   No link: the hidden-link technique carries a curve point to the next state by a secret count; it has no count of its own to give. */
//@nl
const W_r44crypt6=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const LG_r44crypt6=n=>{ let k=0; while((1<<k)<n) k++; return (1<<k)===n?k:null; };
/* public-digits: a recipe with n variants, a power of 2, leaves log₂ n bits of choice */
nl('44·crypt6.menu',{cite:'the public-digits technique',mk:()=>({}),
  say:(p,x,nm)=>'a recipe for a design’s constants offers '+nm+' variants of number, digits and order, a power of 2; give the bits of choice it leaves its maker',
  f:x=>{ const n=wh(x); if(n===null||n<2||n>1048576) return null; const k=LG_r44crypt6(n); return k?Q(k):null; },
  w:x=>{ const n=wh(x), k=LG_r44crypt6(n); return W_r44crypt6(Q(k),[['the variants are halved, not their bits counted',n/2],['one bit is added for the recipe itself',k+1],['the variants are taken as the bits',n<=999?n:null],['the bits are taken as the variants less one',n-1<=999?n-1:null]]); },
  ln:(x,p,r)=>qs(x)+' = 2^'+r});
/* public-digits: with 2ᵏ candidates each weak with chance 2⁻ʷ, the chance is at most 1 in 2 to the w − k */
nl('44·crypt6.odds',{cite:'the public-digits technique',mk:()=>({w:pick([20,24,32,40])}),
  say:(p,x,nm)=>'a maker can choose among 2 to the power '+nm+' candidates for a constant, each weak with chance 1 in 2 to the '+p.w+'; the chance a weak one is open to the maker is at most 1 in 2 to some power: give that power',
  f:(x,p)=>{ const k=wh(x); return k!==null&&k>=1&&k<p.w?Q(p.w-k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r44crypt6(Q(p.w-k),[['the powers are added, as if the choices made weakness rarer',p.w+k],['the maker’s choices are left out',p.w],['the powers are multiplied',p.w*k],['the powers are divided',(p.w%k===0&&k>1)?p.w/k:null]]); },
  ln:(x,p,r)=>'2^'+qs(x)+' × 2^−'+p.w+' = 2^−'+r});
/* leaking-maker: the locked seed sits in the top half of the printed clock's bits */
nl('44·crypt6.seed',{cite:'the leaking-maker technique',mk:()=>({}),
  say:(p,x,nm)=>'a printed clock n = pq is '+nm+' bits long, and a leaking key maker hides its locked seed as the top half of those bits; give the bits of the seed',
  f:x=>{ const n=wh(x); return n!==null&&n>=8&&n%2===0&&n/2<=999?Q(n/2):null; },
  w:x=>{ const n=wh(x); return W_r44crypt6(Q(n/2),[['the whole clock is taken as the seed',n<=999?n:null],['a quarter is taken, one prime’s half',n%4===0?n/4:null],['one bit is kept back for the sign',n/2-1],['the top half is taken with the middle bit',n/2+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2 = '+r});
/* short-check: t tries at a k-bit check all fail with chance at most e to the −t/2ᵏ */
nl('44·crypt6.fail',{cite:'the short-check technique',mk:()=>({k:pick([2,3,4,5,6])}),
  say:(p,x,nm)=>'a check of '+p.k+' bits that behaves like chance is met by one try in 2 to the '+p.k+'; after '+nm+' tries, the chance that all fail is at most e to the minus some number: give that number',
  f:(x,p)=>{ const t=wh(x); if(t===null||t<1) return null; const v=Q(t,Math.pow(2,p.k)); return v.q<=12&&v.p<=999?v:null; },
  w:(x,p)=>{ const t=wh(x); return W_r44crypt6(Q(t,Math.pow(2,p.k)),[['the tries are multiplied by the 2 to the '+p.k+', not divided',t*Math.pow(2,p.k)],['the tries are divided by the bits, not by 2 to the bits',Q(t,p.k)],['the fraction is turned over',Q(Math.pow(2,p.k),t)],['the tries are divided by twice the bits',Q(t,2*p.k)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 2^'+p.k+' = '+r});
sd('44·crypt6.counts','44·crypt6','variants, bits and tries',()=>pick([pick([16,32,64,128,256]),pick([6,8,12,14,16]),pick([256,512,1024,2048]),pick([8,16,32,64,96,128])]));
//@st
const D_r44crypt6=v=>{ if(!v||!(v.p>0)||!(v.q>0)) return false; let f=qf(v); if(!isFinite(f)) return false; while(f>=1000) f/=1000; return f>=1&&Math.abs(f*10-Math.round(f*10))<1e-6; };
const N_r44crypt6=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!D_r44crypt6(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* short-check: the bits of a check that behaves like chance to the tries that find one passing, about 2ᵏ */
T('44·crypt6.check','44·crypt6','bits','guesses','the short-check technique',
  (q,c)=>q.v.q===1&&q.v.p>=3&&q.v.p<=9?{k:q.v.p}:null,
  p=>'that is the length of a check that stands between a sender and a forged recovery field, and a random field passes it with chance 1 in 2 to the power of its bits: find about how many guesses find a passing field',
  (p,x)=>Q(Math.pow(2,p.k)),
  (p,x)=>N_r44crypt6(Q(Math.pow(2,p.k)),[[Q(2*p.k),'the bits are doubled, not two raised to them'],[Q(p.k*p.k),'the power is turned round'],[Q(Math.pow(2,p.k-1)),'one bit is taken off, as if half the fields passed at once'],[Q(Math.pow(2,p.k)-1),'the all-zero field is left out']]));
//@src
S('44·crypt6.s_check','44·crypt6','bits','a short check on a recovery field',()=>{ const n=pk([4,5,6,7,8,9]), w=pk(WHO); return {v:Q(n),story:w+' reads the format of a firm’s recovery field at '+AT()+': its check is '+n+' bits long.'}; });
