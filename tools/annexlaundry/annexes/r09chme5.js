/* 9·chme5 How Do You Break an Azeotrope? (chemical engineering, rung 9). Techniques: stall-move, pressure-swing, holding-solvent,
   carrier. Numbers only from the page: liquid 0.5 with vapour 0.8 gives an ease ratio of 4, 0.8 with 0.8 gives 1; stalls at 0.8 and
   0.7 (0.75 also on the page; 2/3 is a case), the box T = 50 + R and 0.8 T = 50 + 0.7 R, so R = 100 for 50 of fresh solvent.
   No link: the holding-solvent and carrier techniques give no amounts on the page (make-up equal to losses, layers parted by settling). */
//@nl
const W_r09chme5=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stall-move: the ease ratio from the liquid's and the vapour's shares of the first part, in tenths */
nl('9·chme5.ease',{cite:'the stall-move technique',mk:()=>({v:pick([6,7,8,9])}),
  say:(p,x,nm)=>'on a tray the liquid holds '+nm+' tenths of a solvent by moles and the vapour above it '+p.v+' tenths, the rest water; give the ease ratio, how much richer the vapour is in solvent than the liquid, over the same for water',
  f:(x,p)=>{ const l=wh(x); return l&&l>=1&&l<p.v?Q(p.v*(10-l),l*(10-p.v)):null; },
  w:(x,p)=>{ const l=wh(x); return W_r09chme5(Q(p.v*(10-l),l*(10-p.v)),[['only the solvent’s richness is taken',Q(p.v,l)],['the ratio is turned upside down',Q(l*(10-p.v),p.v*(10-l))],['the water’s richness is taken alone, upside down',Q(10-l,10-p.v)],['the two richnesses are multiplied, not divided',Q(p.v*(10-p.v),l*(10-l))],['the liquid’s share is put over the vapour’s',Q(l,p.v)],['the two solvent shares are taken one from the other',p.v-l]]); },
  ln:(x,p,r)=>'('+p.v+'/'+qs(x)+') ÷ ('+(10-p.v)+'/'+(10-wh(x))+') = '+r});
sd('9·chme5.tenths','9·chme5','liquid shares in tenths',()=>pick([1,2,3,4,5,6]));
//@st
const V_r09chme5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p/v.q>99999||v.q>999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const N_r09chme5=v=>v.q<=12&&v.p<=99999;
/* pressure-swing: moles of solvent in the fresh feed each hour to the loop R, from the box round the second column, R = s(1 − a)/(a − b) */
T('9·chme5.loop','9·chme5','moles','moles','the pressure-swing technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(4,5),Q(7,10)],[Q(4,5),Q(3,4)],[Q(4,5),Q(2,3)]].filter(([a,b])=>{ const v=qm(q.v,qd(qa(Q(1),qn(a)),qa(a,qn(b)))); return N_r09chme5(v)&&qf(v)<=99999; })); return c?{a:c[0],b:c[1]}:null; },
  p=>'that is the solvent in a pressure-swing pair’s fresh feed each hour, all of it leaving the second column’s foot pure; the first column’s top reaches the second at '+qs(p.a)+' solvent and the second column’s top goes back at its stall, '+qs(p.b)+': find the loop sent back each hour, in moles',
  (p,x)=>qm(x,qd(qa(Q(1),qn(p.a)),qa(p.a,qn(p.b)))),
  (p,x)=>{ const r=qm(x,qd(qa(Q(1),qn(p.a)),qa(p.a,qn(p.b)))); return V_r09chme5(r,[[qm(x,qd(qa(p.a,qn(p.b)),qa(Q(1),qn(p.a)))),'the box is solved upside down'],[qm(x,qd(qa(Q(1),qn(p.b)),qa(p.a,qn(p.b)))),'the stall going back is used on top in place of the top coming in'],[qa(r,x),'the top sent to the second column is given, not the loop'],[x,'the loop is taken as the fresh solvent']]); });
/* pressure-swing: moles in the loop each hour to the first column's top sent to the second, T = s + R (a sum, so no walk back) */
T('9·chme5.top','9·chme5','moles','moles','the pressure-swing technique',
  q=>{ if(!(q.v.p>0)||q.v.q!==1) return null; const s=pk([50,100,500,1000,5000,10000,20000,50000].filter(s=>4*s>=q.v.p&&s<=4*q.v.p&&s+q.v.p<=99999)); return s?{s}:null; },
  p=>'that is the loop a pressure-swing pair sends back each hour, and the second column’s foot gives '+p.s.toLocaleString('en-US')+' moles of pure solvent an hour; all moles round the second column balance: find its feed from the first column each hour, in moles',
  (p,x)=>qa(x,Q(p.s)),
  (p,x)=>V_r09chme5(qa(x,Q(p.s)),[[qa(x,Q(-p.s)),'the pure solvent is taken off the loop'],[x,'the loop is taken as the whole feed'],[qm(x,Q(p.s)),'the two are multiplied'],[Q(p.s),'the solvent leaving is taken as the whole feed'],[qa(x,Q(2*p.s)),'the pure solvent is counted twice'],[qd(qa(x,Q(p.s)),Q(2)),'the feed is shared between the two columns']]),{par:1});
//@src
S('9·chme5.s_feed','9·chme5','moles','solvent in a fresh feed',()=>{ const n=pk([10000,20000,30000,40000,50000]), w=pk(WHO); return {v:Q(n),story:w+' reads the solvent in the fresh feed to a solvent-recovery plant at '+AT()+': '+n.toLocaleString('en-US')+' moles an hour.'}; });
