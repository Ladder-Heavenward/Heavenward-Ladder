/* 30·stat21 Why Do the Rich Get Richer in a Draw? (statistics, rung 30). Techniques: weighted-draw, seating, preference.
   Numbers only from the page: a tin of two big sweets of weight 2 and two small, each draw its weight over the weight left
   (big, big: 4/6 · 2/4 = 1/3); a newcomer starts a new table with chance α/(α + n), the average tables are the sum of those
   chances (α = 1, three people: 1 + 1/2 + 1/3 = 11/6); a page born on day s has about m√(t/s) links on day t, and the share
   with more than k links is m²/k².
   Sweets, tables and links are counts with no real unit, so number links only. All three techniques linked. */
//@nl
const W_r30stat21=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const R_r30stat21=v=>{ if(!v||v.p<0) return null; const a=Math.round(Math.sqrt(v.p)), b=Math.round(Math.sqrt(v.q)); return a*a===v.p&&b*b===v.q?Q(a,b):null; };
/* weighted-draw: a heavy ball of a tin is drawn first with chance wa over wa + b */
nl('30·stat21.first',{cite:'the weighted-draw technique',mk:()=>({a:pick([1,2,3]),w:pick([2,3])}),
  say:(p,x,nm)=>'a tin holds '+p.a+' heavy ball'+(p.a===1?'':'s')+', each '+p.w+' times as likely to be drawn as a plain one, and '+nm+' plain balls; each draw takes a ball with chance its weight over the weight left: give the chance the first draw is heavy',
  f:(x,p)=>{ const b=wh(x); return b&&b>=1&&b<=40?Q(p.w*p.a,p.w*p.a+b):null; },
  w:(x,p)=>{ const b=wh(x); return W_r30stat21(Q(p.w*p.a,p.w*p.a+b),[['the weight is left out, as in a plain draw',Q(p.a,p.a+b)],['the weight multiplies the plain chance',p.w*p.a<b?Q(p.w*p.a,p.a+b):null],['the chance of a plain ball is given',Q(b,p.w*p.a+b)]]); },
  ln:(x,p,r)=>p.w+' · '+p.a+' / ('+p.w+' · '+p.a+' + '+qs(x)+') = '+r});
/* weighted-draw: the first two draws both heavy, worked draw by draw as the weight left falls */
nl('30·stat21.both',{cite:'the weighted-draw technique',mk:()=>({a:pick([2,3]),w:pick([2,3])}),
  say:(p,x,nm)=>'a tin holds '+p.a+' heavy balls, each '+p.w+' times as likely to be drawn as a plain one, and '+nm+' plain balls; two are drawn one after the other without putting back: give the chance both are heavy',
  f:(x,p)=>{ const b=wh(x); return b&&b>=1&&b<=40?qm(Q(p.w*p.a,p.w*p.a+b),Q(p.w*(p.a-1),p.w*(p.a-1)+b)):null; },
  w:(x,p)=>{ const b=wh(x), r=qm(Q(p.w*p.a,p.w*p.a+b),Q(p.w*(p.a-1),p.w*(p.a-1)+b)), f=Q(p.w*p.a,p.w*p.a+b); return W_r30stat21(r,[['the weight left is taken as fixed, so the first chance is squared',qm(f,f)],['the weights are left out, as in a plain draw',qm(Q(p.a,p.a+b),Q(p.a-1,p.a-1+b))],['the plain chance is multiplied by the weight',qm(Q(p.w),qm(Q(p.a,p.a+b),Q(p.a-1,p.a-1+b)))],['only the first draw is counted',f]]); },
  ln:(x,p,r)=>(p.w*p.a)+'/('+(p.w*p.a)+' + '+qs(x)+') · '+(p.w*(p.a-1))+'/('+(p.w*(p.a-1))+' + '+qs(x)+') = '+r});
/* seating: with n already seated, the next newcomer starts a new table with chance α/(α + n) */
nl('30·stat21.newtable',{cite:'the seating technique',mk:()=>({al:pick([1,2,3])}),
  say:(p,x,nm)=>'in a café each newcomer joins a table in use with chance its number of people over n + α, or starts a new table with chance α over n + α, where n are already seated and α is '+p.al+'; '+nm+' people are seated: give the chance the next one starts a new table',
  f:(x,p)=>{ const n=wh(x); return n&&n>=1&&n<=60?Q(p.al,p.al+n):null; },
  w:(x,p)=>{ const n=wh(x); return W_r30stat21(Q(p.al,p.al+n),[['the chance is taken as α for every newcomer',p.al],['the empty table’s weight is put over the seated alone',Q(p.al,n)],['the chance of joining a table in use is given',Q(n,p.al+n)]]); },
  ln:(x,p,r)=>p.al+'/('+p.al+' + '+qs(x)+') = '+r});
/* seating: the average number of tables after n people is the sum of α/(α + i) for i from 0 to n − 1 */
nl('30·stat21.tables',{cite:'the seating technique',mk:()=>({al:pick([1,1,2])}),
  say:(p,x,nm)=>'in a café each newcomer starts a new table with chance α over n + α, where n are already seated and α is '+p.al+', and '+nm+' people come in: give the average number of tables in use',
  f:(x,p)=>{ const n=wh(x); if(!n||n<2||n>8) return null; let s=Q(0); for(let i=0;i<n;i++) s=qa(s,Q(p.al,p.al+i)); return s; },
  w:(x,p)=>{ const n=wh(x); let s=Q(0); for(let i=0;i<n;i++) s=qa(s,Q(p.al,p.al+i)); return W_r30stat21(s,[['every newcomer is taken to start a table',n],['the first person’s table is left out',qsub(s,Q(1))],['one more newcomer is counted',qa(s,Q(p.al,p.al+n))],['the tables are taken to grow like α times the people',p.al*n]]); },
  ln:(x,p,r)=>{ const n=wh(x), t=[]; for(let i=0;i<n;i++) t.push(qs(Q(p.al,p.al+i))); return t.join(' + ')+' = '+r; }});
/* preference: a page born on day s with m links has about m√(t/s) links on day t */
nl('30·stat21.hub',{cite:'the preference technique',mk:()=>({s:pick([1,2,3,4,5]),m:pick([1,2,3,4,5,6])}),
  say:(p,x,nm)=>'a website grows by one page a day, each new page bringing '+p.m+' link'+(p.m===1?'':'s')+' to old pages chosen in proportion to the links they have; a page born on day '+p.s+' is looked at when the site is '+nm+' days old: give about how many links it has',
  f:(x,p)=>{ const t=wh(x); if(!t||t<=p.s) return null; const r=R_r30stat21(Q(t,p.s)); return r?qm(Q(p.m),r):null; },
  w:(x,p)=>{ const r=R_r30stat21(Q(wh(x),p.s)); return W_r30stat21(qm(Q(p.m),r),[['the square root is left out',qm(Q(p.m),Q(wh(x),p.s))],['the links a new page brings are left out',r],['both ends of each link are counted',qm(Q(2*p.m),r)]]); },
  ln:(x,p,r)=>p.m+' · √('+qs(x)+'/'+p.s+') = '+r});
/* preference: the share of pages with more than k links is m²/k² */
nl('30·stat21.share',{cite:'the preference technique',mk:()=>({m:pick([1,2,3,4])}),
  say:(p,x,nm)=>'a website grows by one page a day, each new page bringing '+p.m+' link'+(p.m===1?'':'s')+' to old pages chosen in proportion to the links they have; give the share of pages with more than '+nm+' links',
  f:(x,p)=>{ const k=wh(x); return k&&k>p.m?Q(p.m*p.m,k*k):null; },
  w:(x,p)=>{ const k=wh(x); return W_r30stat21(Q(p.m*p.m,k*k),[['the ratio is not squared',Q(p.m,k)],['the share at or below that many links is given',Q(k*k-p.m*p.m,k*k)],['the m² is left out',Q(1,k*k)]]); },
  ln:(x,p,r)=>p.m+'² / '+qs(x)+'² = '+r});
sd('30·stat21.counts','30·stat21','balls, people, days and links',()=>pick([pick([1,2,3,4,5,6,8,10]),pick([2,3,4,6,8,9,12,3,6,9]),pick([4,8,9,12,16,18,20,25,36,45,50])]));
