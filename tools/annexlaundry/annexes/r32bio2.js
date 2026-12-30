/* 32·bio2 How Do You Pull a Signal Out of Wiggles? (biology, rung 32). Techniques: centre-surround, delay-and-multiply, third-beat,
   hum-clock, shifted-overlap, decoy. Numbers from the page: y = x − 0.2(left + right), lights 1 and 3 giving 0.6, 0.2, 2.2, 1.8; the
   detector's sin φ sin ωτ; |U|² = n₀² + n₁² + n₂² − n₀n₁ − n₁n₂ − n₂n₀, (4, 1, 0) giving 13; the average (144 − 44)/11 over the other
   frequencies of a 12-letter string; a window of T seconds has frequency steps of 1/T; a 6-minute track slid along a 12-minute log;
   front pieces weigh their units and 1, back pieces their units, 18 and 1 (GASK: 58, 129, 216; 147, 234, 305 from 361); the shifted
   overlap less its average at slides; 12 decoy tops against 1,200 real gives 1%. Other shares, counts and cases are made up as cases.
   No link: the gain of the centre-minus-surround bells needs e and π. */
//@nl
const W_r32bio2=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||!(v.q>=1)||v.q>12||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
const G_r32bio2=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
/* centre-surround: a unit's output is its own light less a share of its two neighbours' */
nl('32·bio2.inhibit',{cite:'the centre-surround technique',mk:()=>Object.assign(pick([{a:1,b:1},{a:1,b:3},{a:3,b:3},{a:2,b:4},{a:3,b:1}]),{s:pick([Q(1,5),Q(1,10),Q(1,4)])}),
  say:(p,x,nm)=>'an eye unit gets light '+nm+', its two neighbours get '+p.a+' and '+p.b+', and each neighbour holds it back by a share '+qs(p.s)+' of what it gets; give the unit’s output',
  f:(x,p)=>{ if(!(x.p>0)) return null; const r=qa(x,qn(qm(p.s,Q(p.a+p.b)))); return r.p>0?G_r32bio2(r):null; },
  w:(x,p)=>W_r32bio2(qa(x,qn(qm(p.s,Q(p.a+p.b)))),[['only one neighbour is counted',qa(x,qn(qm(p.s,Q(p.a))))],['the neighbours are added, not held back',qa(x,qm(p.s,Q(p.a+p.b)))],['the unit’s own light is held back by the share twice',qm(x,qa(Q(1),qn(qm(Q(2),p.s))))]]),
  ln:(x,p,r)=>qs(x)+' − '+qs(p.s)+'('+p.a+' + '+p.b+') = '+r});
/* delay-and-multiply: the average output is sin φ sin ωτ */
const SIN_r32bio2=d=>({30:Q(1,2),90:Q(1),150:Q(1,2)})[d]||null;
const COS_r32bio2=d=>({0:Q(1),60:Q(1,2),300:Q(1,2),120:Q(-1,2),240:Q(-1,2),180:Q(-1)})[((d%360)+360)%360]||null;
nl('32·bio2.delay',{cite:'the delay-and-multiply technique',mk:()=>({ph:pick([30,90,150]),t:pick([30,90])}),
  say:(p,x,nm)=>'two neighbouring eye units each see stripes swing with size '+nm+', the second unit '+p.ph+'° of swing after the first, and the detector delays each unit by '+p.t+'° of swing before multiplying; give the average output of the two arms’ difference',
  f:(x,p)=>x.p>0?G_r32bio2(qm(qm(x,x),qm(SIN_r32bio2(p.ph),SIN_r32bio2(p.t)))):null,
  w:(x,p)=>{ const x2=qm(x,x), c1=COS_r32bio2(p.ph-p.t), c2=COS_r32bio2(p.ph+p.t); return W_r32bio2(qm(x2,qm(SIN_r32bio2(p.ph),SIN_r32bio2(p.t))),[['the size is not squared, though both signals carry it',qm(x,qm(SIN_r32bio2(p.ph),SIN_r32bio2(p.t)))],['only one arm is read',c1&&c1.p>0?qm(x2,qm(Q(1,2),c1)):null],['the delay is left out',qm(x2,SIN_r32bio2(p.ph))],['the arms are added, not subtracted',c1&&c2&&qa(c1,c2).p>0?qm(x2,qm(Q(1,2),qa(c1,c2))):null],['the sines are added, not multiplied',qm(x2,qa(SIN_r32bio2(p.ph),SIN_r32bio2(p.t)))]]); },
  ln:(x,p,r)=>qs(x)+'² · sin '+p.ph+'° · sin '+p.t+'° = '+r});
/* third-beat: a letter list's squared size at one in three */
nl('32·bio2.beat',{cite:'the third-beat technique',mk:()=>pick([{a:1,b:0},{a:2,b:1},{a:1,b:1},{a:0,b:0},{a:3,b:1},{a:2,b:0}]),
  say:(p,x,nm)=>'a letter stands '+nm+' times at the first place of each three in a stretch of DNA, '+(p.a===1?'once':p.a+' times')+' at the second and '+(p.b===1?'once':p.b+' times')+' at the third; give the squared size of its list’s transform at one in three',
  f:(x,p)=>{ const n=wh(x); if(!n||n>30) return null; const r=n*n+p.a*p.a+p.b*p.b-n*p.a-p.a*p.b-p.b*n; return r>0?G_r32bio2(Q(r)):null; },
  w:(x,p)=>{ const n=wh(x); if(!n) return []; const s=n*n+p.a*p.a+p.b*p.b, c=n*p.a+p.a*p.b+p.b*n; return W_r32bio2(Q(s-c),[['the cross products are left out',Q(s)],['the cross products are added',Q(s+c)],['the counts are added, then squared',Q((n+p.a+p.b)*(n+p.a+p.b))],['the cross products are halved',(s-c/2)>0&&c%2===0?Q(s-c/2):null]]); },
  ln:(x,p,r)=>{ const n=wh(x); return n+'² + '+p.a+'² + '+p.b+'² − '+n+'·'+p.a+' − '+p.a+'·'+p.b+' − '+p.b+'·'+n+' = '+r; }});
/* third-beat: the average squared size over the frequencies other than 0, (N·N − Σcounts²)/(N − 1) */
nl('32·bio2.avg',{cite:'the third-beat technique',mk:()=>({N:pick([12,9,8,6,4])}),
  say:(p,x,nm)=>'a string of '+p.N+' letters has four letter counts whose squares add to '+nm+'; give the average squared size of the four lists’ transforms, added, over the frequencies other than 0',
  f:(x,p)=>{ const s=wh(x); return s&&4*s>=p.N*p.N&&s<p.N*p.N?G_r32bio2(Q(p.N*p.N-s,p.N-1)):null; },
  w:(x,p)=>{ const s=wh(x); return s?W_r32bio2(Q(p.N*p.N-s,p.N-1),[['the total is shared among all '+p.N+' frequencies',Q(p.N*p.N-s,p.N)],['the frequency 0 is not taken away',Q(p.N*p.N,p.N-1)],['the total is not shared at all',Q(p.N*p.N-s)]]):[]; },
  ln:(x,p,r)=>'('+p.N+' · '+p.N+' − '+qs(x)+') ÷ '+(p.N-1)+' = '+r});
/* hum-clock: the shifts at which a track can sit along a longer log */
nl('32·bio2.shifts',{cite:'the hum-clock technique',mk:()=>({M:pick([12,20,30,60])}),
  say:(p,x,nm)=>'a hum track of '+nm+' readings, one a minute, is slid along the grid’s log of '+p.M+' readings, one a minute, without running off its ends; give how many shifts are tried, counting a shift of 0',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<p.M?Q(p.M-n+1):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32bio2(Q(p.M-n+1),[['the shift of 0 is not counted',Q(p.M-n)],['every minute of the log is taken as a start',Q(p.M)],['the track’s length is added, not taken off',Q(p.M+n-1)]]):[]; },
  ln:(x,p,r)=>p.M+' − '+qs(x)+' + 1 = '+r});
/* shifted-overlap: a front piece weighs its units and 1, a back piece its units, 18 and 1 */
nl('32·bio2.piece',{cite:'the shifted-overlap technique',mk:()=>({bk:pick([0,1])}),
  say:(p,x,nm)=>'the units of a '+(p.bk?'back':'front')+' piece of a broken peptide weigh '+nm+'; give the weight the machine reads for that piece',
  f:(x,p)=>{ const n=wh(x); return n&&n>=50&&n<=950?Q(n+(p.bk?19:1)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32bio2(Q(n+(p.bk?19:1)),p.bk?[['it is weighed as a front piece',Q(n+1)],['the 1 is forgotten',Q(n+18)],['only the units are counted',Q(n)]]:[['it is weighed as a back piece',Q(n+19)],['the 18 of water is added to a front piece',Q(n+18)],['only the units are counted',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + '+(p.bk?'18 + 1':'1')+' = '+r});
/* shifted-overlap: a front and a back piece from one join weigh the peptide and 2 */
nl('32·bio2.pair',{cite:'the shifted-overlap technique',mk:()=>({a:pick([58,72,129,216,100,144])}),
  say:(p,x,nm)=>'a peptide weighs '+nm+', its units and 18; breaking it at one join gives a front piece weighing '+p.a+'; give the back piece from the same join',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.a+19&&n<=997?Q(n+2-p.a):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32bio2(Q(n+2-p.a),[['the two added 1s are forgotten',Q(n-p.a)],['only the back piece’s 1 is counted',Q(n+1-p.a)],['the 18 is added again',Q(n+20-p.a)]]):[]; },
  ln:(x,p,r)=>qs(x)+' + 2 − '+p.a+' = '+r});
/* shifted-overlap: overlap at no slide less the average overlap over the slides */
nl('32·bio2.score',{cite:'the shifted-overlap technique',mk:()=>pick([{s:12,k:12},{s:30,k:20},{s:36,k:12},{s:8,k:16},{s:18,k:12},{s:20,k:10}]),
  say:(p,x,nm)=>'a candidate’s predicted peaks overlap the measured ones '+nm+' times at no slide, and '+p.s+' times in all over '+p.k+' slides around 0; give its shifted-overlap score',
  f:(x,p)=>{ const n=wh(x); if(!n||n>60) return null; const r=qa(Q(n),Q(-p.s,p.k)); return r.p>0?G_r32bio2(r):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32bio2(qa(Q(n),Q(-p.s,p.k)),[['the plain overlap is taken',Q(n)],['the slides’ total is taken off, not their average',Q(n-p.s)],['the average at the slides is given',Q(p.s,p.k)]]):[]; },
  ln:(x,p,r)=>qs(x)+' − '+p.s+' ÷ '+p.k+' = '+r});
/* decoy: the false share, in percent, is decoy tops over real tops kept */
nl('32·bio2.false',{cite:'the decoy technique',mk:()=>({d:pick([6,12,24,30,60])}),
  say:(p,x,nm)=>'above a cutoff, '+nm+' real tops are kept and '+p.d+' decoy tops fall above it too; give the false share of the kept tops, in percent',
  f:(x,p)=>{ const n=wh(x); return n&&n>=p.d&&n<=99999?G_r32bio2(Q(100*p.d,n)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32bio2(Q(100*p.d,n),[['the decoys are counted among the kept',Q(100*p.d,n+p.d)],['the decoy count is given as the share',Q(p.d)],['the decoys are counted twice, once on each list',Q(200*p.d,n)]]):[]; },
  ln:(x,p,r)=>'100 · '+p.d+' ÷ '+qs(x)+' = '+r});
sd('32·bio2.counts','32·bio2','lights, letter counts and peaks',()=>pick([pick([1,2,3,4,5]),pick([2,4,6,10,20,30]),pick([40,50,60,72,96]),pick([300,361,400,600,1200])]));
//@st
const OK_r32bio2=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(f*10-Math.round(f*10))<1e-6; };
const HZ_r32bio2=v=>OK_r32bio2(v)&&nice(v)&&qf(v)>=1;
const V3_r32bio2=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!HZ_r32bio2(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* hum-clock: a window of T seconds has frequency steps of 1/T */
const W_r32bio2_win=(p,x)=>V3_r32bio2(qd(Q(1),x),[[qd(Q(2),x),'the step is taken as 2 over the window'],[qd(Q(1),qm(Q(2),x)),'the step is halved'],[qd(Q(60),x),'the window is read in minutes'],[x,'the window’s length is given as the step']]);
T('32·bio2.window','32·bio2','seconds','hertz','the hum-clock technique',
  (q,c)=>{ if(qf(q.v)>1||!(q.v.p>0)) return null; const r=qd(Q(1),q.v); return HZ_r32bio2(r)&&W_r32bio2_win({},q.v).length===3?{}:null; },
  ()=>'that is the length of one short window of a recording in which the mains hum’s frequency is read, and a window that long has frequency steps of 1 over its length: find the step in hertz',
  (p,x)=>qd(Q(1),x),W_r32bio2_win);
//@src
S('32·bio2.s_window','32·bio2','seconds','a window of a recording',()=>{ const n=pk([Q(1,2),Q(1,4),Q(1,5),Q(1,10),Q(1)]), w=pk(WHO); return {v:n,story:w+' cuts an old field recording into short windows at '+AT()+': each '+Math.round(qf(n)*1000)+' milliseconds long.'}; });
