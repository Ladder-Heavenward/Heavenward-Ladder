/* 43·crypt5 Can Strangers Play Fair Over a Phone Line? (cryptography). Techniques: seal, two-lock deal, square-sign, matching,
   bit-at-a-time, called-referee. No amount with a unit on the page, so no stations and no sources: number links on the clock hours
   the page works with, all on its clock of 23, where 2 and 3 have 11 powers each. Numbers only from the page or said as cases: the seal
   2ᵇ3ʳ (2 · 3⁷ ≡ 4), two openings giving log₂ 3 ≡ 8 on the clock of 11; padlock powers 5, 15 and their undos on the clock of 22
   (2⁵ ≡ 9); 5¹¹ ≡ −1 for a non-square; powers 3 and 5 for the two clubs (4³ ≡ 18, 9⁵ ≡ 8); 2ⁿ⁻ᵏ and 2ⁿ⁻ᵏ⁺¹ tries.
   No link: the called-referee technique orders three steps of an exchange, and has no count to work. */
//@nl
const W_r43crypt5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const Z_r43crypt5=(r,c)=>r&&r.p>0&&r.q>=1&&r.q<=12&&r.p<=999&&W_r43crypt5(r,c).length===3?r:null;
const I_r43crypt5=(a,m)=>{ a=((a%m)+m)%m; for(let i=1;i<m;i++) if(a*i%m===1) return i; return null; };
const M_r43crypt5=(b,e,m)=>{ let r=1%m; b%=m; for(let i=0;i<e;i++) r=r*b%m; return r; };
/* seal: a bit b is sealed as 2ᵇ · 3ʳ on the clock of 23 */
const C_r43crypt5se=(b,r)=>[[b?'the bit is forgotten':'the bit is taken as 1, not 0',b?M_r43crypt5(3,r,23):2*M_r43crypt5(3,r,23)%23],['the two powers are added, not multiplied',(Math.pow(2,b)+M_r43crypt5(3,r,23))%23],['3 is multiplied by r, not raised to it',Math.pow(2,b)*3*r%23],['the seal is not cut on the clock of 23',Math.pow(2,b)*Math.pow(3,r)]];
nl('43·crypt5.seal',{cite:'the seal technique',mk:()=>({b:pick([0,1])}),
  say:(p,x,nm)=>'a bit '+p.b+' is sealed on the clock of 23 as 2 to the bit times 3 to a fresh secret power equal to '+nm+'; give the seal',
  f:(x,p)=>{ const r=wh(x); return r!==null&&r>=2&&r<=10?Z_r43crypt5(Q(Math.pow(2,p.b)*M_r43crypt5(3,r,23)%23),C_r43crypt5se(p.b,r)):null; },
  w:(x,p)=>W_r43crypt5(Q(Math.pow(2,p.b)*M_r43crypt5(3,wh(x),23)%23),C_r43crypt5se(p.b,wh(x))),
  ln:(x,p,r)=>'2'+(p.b?'':'⁰')+' · 3 to the '+qs(x)+' on the clock of 23 = '+r});
/* seal: two openings (1, r) and (0, r′) of one seal give log₂ 3 = the undo of r′ − r on the clock of 11 */
const C_r43crypt5op=d=>[['the difference itself is taken as the log, which is the log of 2 to the base 3',d],['the undo is made to give −1, not 1',11-I_r43crypt5(d,11)],['the undo is taken on the clock of 23, not of 11',I_r43crypt5(d,23)]];
nl('43·crypt5.open',{cite:'the seal technique',mk:()=>({}),
  say:(p,x,nm)=>'one seal 2ᵇ3ʳ on the clock of 23, where 2 and 3 each have 11 powers, is opened two ways, as (1, r) and as (0, r′), with r′ − r equal to '+nm+' on the clock of 11; give the log of 3 to the base 2 on the clock of 11 that the two openings betray',
  f:x=>{ const d=wh(x); return d!==null&&d>=2&&d<=10?Z_r43crypt5(Q(I_r43crypt5(d,11)),C_r43crypt5op(d)):null; },
  w:x=>W_r43crypt5(Q(I_r43crypt5(wh(x),11)),C_r43crypt5op(wh(x))),
  ln:(x,p,r)=>'2 = 3 to the '+qs(x)+', so log₂ 3 is the undo of '+qs(x)+' on the clock of 11 = '+r});
/* two-lock deal: a card's hour m is locked as mᵃ on the clock of 23 */
const C_r43crypt5lk=(m,a)=>[['the card is multiplied by the power, not raised to it',m*a%23],['the power is worked on the clock of 22, the clock of exponents',M_r43crypt5(m,a,22)],['the power is added to the card',(m+a)%23]];
nl('43·crypt5.lock',{cite:'the two-lock deal technique',mk:()=>({a:pick([3,5,7,9,15])}),
  say:(p,x,nm)=>'a card written as an hour equal to '+nm+' on the clock of 23 is locked with the padlock power '+p.a+'; give the locked hour sent in the shuffled row',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=2&&m<=22?Z_r43crypt5(Q(M_r43crypt5(m,p.a,23)),C_r43crypt5lk(m,p.a)):null; },
  w:(x,p)=>W_r43crypt5(Q(M_r43crypt5(wh(x),p.a,23)),C_r43crypt5lk(wh(x),p.a)),
  ln:(x,p,r)=>qs(x)+' to the '+p.a+' on the clock of 23 = '+r});
/* square-sign: an hour raised to 11 on the clock of 23 is 1 for a square and 22 (−1) for a non-square, locked or not */
const C_r43crypt5sq=m=>{ const s=M_r43crypt5(m,11,23); return [['the sign is read the other way round',s===1?22:1],['the hour is squared, not raised to 11',m*m%23],['the hour is multiplied by 11, not raised to it',m*11%23]]; };
nl('43·crypt5.square',{cite:'the square-sign technique',mk:()=>({}),
  say:(p,x,nm)=>'a card is the hour equal to '+nm+' on the clock of 23, and an odd padlock power keeps its square sign; give that hour raised to 11 on the clock of 23, which is 1 for a square and 22, that is −1, for a non-square',
  f:x=>{ const m=wh(x); return m!==null&&m>=2&&m<=22?Z_r43crypt5(Q(M_r43crypt5(m,11,23)),C_r43crypt5sq(m)):null; },
  w:x=>W_r43crypt5(Q(M_r43crypt5(wh(x),11,23)),C_r43crypt5sq(wh(x))),
  ln:(x,p,r)=>qs(x)+' to the 11 on the clock of 23 = '+r});
/* matching: an item on both lists ends as x to the ab on both sides */
const C_r43crypt5mt=(m,a,b)=>[['the two powers are added, not one raised on the other',M_r43crypt5(m,a+b,23)],['only the first club’s power is put on',M_r43crypt5(m,a,23)],['the hour is multiplied by both powers',m*a*b%23]];
nl('43·crypt5.match',{cite:'the matching technique',mk:()=>pick([{a:3,b:5},{a:5,b:7},{a:3,b:7},{a:7,b:9}]),
  say:(p,x,nm)=>'one side raises an item’s hour, equal to '+nm+' on the clock of 23, to its secret power '+p.a+', and the other side raises the result to its own power '+p.b+'; give the hour both sides end with for that item',
  f:(x,p)=>{ const m=wh(x); return m!==null&&m>=2&&m<=22?Z_r43crypt5(Q(M_r43crypt5(m,p.a*p.b,23)),C_r43crypt5mt(m,p.a,p.b)):null; },
  w:(x,p)=>W_r43crypt5(Q(M_r43crypt5(wh(x),p.a*p.b,23)),C_r43crypt5mt(wh(x),p.a,p.b)),
  ln:(x,p,r)=>qs(x)+' to the '+p.a+' · '+p.b+' on the clock of 23 = '+r});
/* bit-at-a-time: the side one bit further behind searches 2 to the (j + 1) */
const C_r43crypt5bt=j=>[['the search of the side that stopped is given',Math.pow(2,j)],['the tries are taken to grow by one for each bit',j+1],['the tries are taken to double the bits, not double per bit',2*(j+1)]];
nl('43·crypt5.tries',{cite:'the bit-at-a-time technique',mk:()=>({}),
  say:(p,x,nm)=>'a swap of keys one bit at a time is stopped early, and the side that stopped lacks a number of bits of the other’s key equal to '+nm+'; the other side lacks one bit more: give the tries its full search takes',
  f:x=>{ const j=wh(x); return j!==null&&j>=2&&j<=8?Z_r43crypt5(Q(Math.pow(2,j+1)),C_r43crypt5bt(j)):null; },
  w:x=>W_r43crypt5(Q(Math.pow(2,wh(x)+1)),C_r43crypt5bt(wh(x))),
  ln:(x,p,r)=>'2 to the ('+qs(x)+' + 1) = '+r});
sd('43·crypt5.hours','43·crypt5','card hours, secret powers and missing bits',()=>pick([pick([2,3,4,5,6,9,13,16,18,20]),pick([2,3,4,5,6,7,8]),pick([3,4,7,8,10])]));
