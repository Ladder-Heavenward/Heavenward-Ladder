/* 47·math2 How Is a Group Built From Smaller Pieces? (mathematics, rung 47). Techniques: acting-build, two-sided, commuting-chance,
   normaliser-covers, three-part-groups, copy-table, rewrite.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with.
   Numbers from the page: the square's group, 4 · 2 = 8; teams of two from four, |HgK| = |H||K|/|H ∩ gKg⁻¹| (16/1, 16/4), and
   (36 + 6 · 4 + 3 · 4)/24 = 3 two-sided copies; commuting chance k/|G|, 5/8 for the square, 3/6 for S₃; |N(P)N| = 6 · 12/3 = 24;
   copy table: |G| = 3|H| = 6; maker moves on two whole numbers under + are gcd steps. Other sizes are cases, said as cases; the
   commuting-chance link only takes sizes and family counts of real groups (dihedral groups, S₄, A₄).
   No link: the three-part-groups technique settles which turn failures lie in a part-group, a matter of yes and no, not of a count. */
//@nl
const W_r47math2=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const PW_r47math2=x=>{ const n=wh(x); return n!==null&&n>0?n:null; };
const G_r47math2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const gcd_r47math2=(a,b)=>b?gcd_r47math2(b,a%b):a;
/* acting-build: N ⋊ H has |N| · |H| members */
nl('47·math2.build',{cite:'the acting-build technique',mk:()=>({h:pick([2,3,4,6])}),
  say:(p,x,nm)=>'a part-group H of '+p.h+' members acts on a group N of '+nm+' members, each member of H giving a matching of N with itself that keeps products; give how many members the acting build N ⋊ H has',
  f:(x,p)=>{ const n=PW_r47math2(x); return n&&n>=2&&n*p.h<=999?Q(n*p.h):null; },
  w:(x,p)=>{ const n=PW_r47math2(x); return W_r47math2(Q(n*p.h),[['the sizes are added, as if the build held N and H side by side and no more',n+p.h],['the action is taken to fold H into N, leaving N’s members only',n],['each matching of N is counted as members again, doubling the pairs',2*n*p.h],['N’s size is raised to the power of H’s',p.h<=3?Math.pow(n,p.h):null]]); },
  ln:(x,p,r)=>'|N ⋊ H| = |N| · |H| = '+qs(x)+' · '+p.h+' = '+r});
/* two-sided: |HgK| = |H||K| / |H ∩ gKg⁻¹| */
nl('47·math2.double',{cite:'the two-sided technique',mk:()=>{ const [k,m]=pick([[4,1],[4,2],[4,4],[6,2],[6,3],[2,2],[3,1],[8,2]]); return {k,m}; },
  say:(p,x,nm)=>'part-groups H of '+nm+' members and K of '+p.k+' members lie in a group, and H meets gKg⁻¹ in '+p.m+' member'+(p.m===1?'':'s')+'; give how many members the two-sided copy HgK has',
  f:(x,p)=>{ const n=PW_r47math2(x); return n&&n>=p.m&&n%p.m===0?G_r47math2(Q(n*p.k/p.m)):null; },
  w:(x,p)=>{ const n=PW_r47math2(x); return W_r47math2(Q(n*p.k/p.m),[['the overlap is not divided out, as if every product were new',n*p.k],['the overlap is divided out twice',Q(n*p.k,p.m*p.m)],['the members are counted as a union of H and K',n+p.k-p.m],['the copy is taken to be as big as H, as one-sided copies are',n]]); },
  ln:(x,p,r)=>'|HgK| = |H| |K| ÷ |H ∩ gKg⁻¹| = '+qs(x)+' · '+p.k+' ÷ '+p.m+' = '+r});
/* two-sided: the number of two-sided copies is the average over G of (copies of H kept) × (copies of K kept) */
nl('47·math2.average',{cite:'the two-sided technique',mk:()=>({g:pick([6,8,12,24])}),
  say:(p,x,nm)=>'over all '+p.g+' members of a group, the number of copies of H a member keeps in place times the number of copies of K it keeps in place adds up to '+nm+'; give how many two-sided copies HgK there are',
  f:(x,p)=>{ const s=PW_r47math2(x); return s&&s>=p.g&&s%p.g===0&&s<=999?Q(s/p.g):null; },
  w:(x,p)=>{ const s=PW_r47math2(x); return W_r47math2(Q(s/p.g),[['the sum is given, not its average over the group',s],['the sum is divided by the size squared, as if pairs of members were averaged',Q(s,p.g*p.g)],['the sum is halved, a half for each part-group',Q(s,2)],['one more is added for the copy that holds e',s/p.g+1]]); },
  ln:(x,p,r)=>'two-sided copies = '+qs(x)+' ÷ '+p.g+' = '+r});
/* commuting-chance: k families over |G| members; only real groups (sizes with their family counts) are taken */
nl('47·math2.commute',{cite:'the commuting-chance technique',mk:()=>({k:pick([3,4,5,6,7])}),
  say:(p,x,nm)=>'a finite group of '+nm+' members falls into '+p.k+' families of conjugates; give the chance that two of its members picked at random, repeats allowed, commute',
  f:(x,p)=>{ const n=PW_r47math2(x), real={6:[3],8:[5],10:[4],12:[4,6],14:[5],16:[7,10],24:[5]}; return n&&real[n]&&real[n].includes(p.k)?G_r47math2(Q(p.k,n)):null; },
  w:(x,p)=>{ const n=PW_r47math2(x); return W_r47math2(Q(p.k,n),[['the fraction is turned upside down',Q(n,p.k)],['the families are divided by the pairs, |G| squared',Q(p.k,n*n)],['the five-eighths bound is taken as the chance itself',Q(5,8)],['the family of e is left out',Q(p.k-1,n)]]); },
  ln:(x,p,r)=>'chance = families ÷ |G| = '+p.k+' ÷ '+qs(x)+' = '+r});
/* normaliser-covers: G = N(P)N, so |G| = |N(P)| |N| / |N(P) ∩ N| */
nl('47·math2.frattini',{cite:'the normaliser-covers technique',mk:()=>pick([{a:6,b:3},{a:4,b:2},{a:10,b:5},{a:8,b:4},{a:6,b:2}]),
  say:(p,x,nm)=>'a normal part-group N of a group has '+nm+' members, P is a largest p-part of N, its normaliser N(P) has '+p.a+' members and meets N in '+p.b+'; give how many members the whole group has',
  f:(x,p)=>{ const n=PW_r47math2(x); return n&&n>=p.b&&n%p.b===0?G_r47math2(Q(n*p.a/p.b)):null; },
  w:(x,p)=>{ const n=PW_r47math2(x); return W_r47math2(Q(n*p.a/p.b),[['the overlap is not divided out',n*p.a],['N is taken to be the whole group',n],['the normaliser’s size is added to N’s',n+p.a],['the overlap is divided out twice',Q(n*p.a,p.b*p.b)]]); },
  ln:(x,p,r)=>'|G| = |N(P)N| = '+p.a+' · '+qs(x)+' ÷ '+p.b+' = '+r});
/* copy-table: a closed table of c copies of H gives |G| = c · |H| */
nl('47·math2.table',{cite:'the copy-table technique',mk:()=>({h:pick([2,3,4,5])}),
  say:(p,x,nm)=>'a copy table for a part-group H of '+p.h+' members closes with '+nm+' copies, every entry filled and every word returning; give how many members the group has',
  f:(x,p)=>{ const c=PW_r47math2(x); return c&&c>=2&&c*p.h<=999?Q(c*p.h):null; },
  w:(x,p)=>{ const c=PW_r47math2(x); return W_r47math2(Q(c*p.h),[['the copies are taken as the members, as only H = {e} allows',c],['H’s members are added to the copies',c+p.h],['the copies are divided by H’s size',c%p.h===0?c/p.h:null],['H’s members are counted twice',2*c*p.h]]); },
  ln:(x,p,r)=>'|G| = copies · |H| = '+qs(x)+' · '+p.h+' = '+r});
/* rewrite: maker moves on a pair of whole numbers under + are gcd steps, ending at the gcd and 0 */
nl('47·math2.makers',{cite:'the rewrite technique',mk:()=>({b:pick([12,18,20,24,30,36,42])}),
  say:(p,x,nm)=>'the maker moves, replacing one maker by its difference with the other, are run on the pair ('+nm+', '+p.b+') of whole numbers under + until one is 0; give the other',
  f:(x,p)=>{ const a=PW_r47math2(x); return a&&a>=2&&a!==p.b?Q(gcd_r47math2(a,p.b)):null; },
  w:(x,p)=>{ const a=PW_r47math2(x), g=gcd_r47math2(a,p.b); return W_r47math2(Q(g),[['the smaller of the two is kept, as if one move were enough',Math.min(a,p.b)],['the difference after one move is given',Math.abs(a-p.b)],['the least common multiple is given',a*p.b/g],['the product over the larger is taken',Q(a*p.b,Math.max(a,p.b))]]); },
  ln:(x,p,r)=>'gcd('+qs(x)+', '+p.b+') by difference steps = '+r});
sd('47·math2.sizes','47·math2','group sizes and counts',()=>pick([pick([2,3,4,6,8,12]),pick([6,8,10,12,16,24]),pick([48,72,96,120])]));
