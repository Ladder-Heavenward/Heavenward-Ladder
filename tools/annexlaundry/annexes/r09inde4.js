/* 9·inde4 How Do You Scale Up a Mixer? (industrial engineering). Techniques: stirring-power, scale-up, tumbler, travelling-blade,
   element, pressure-law. Numbers only from the page: P = Np ρ n³ D⁵, Np about 5 (flat blades), 1.3 (tilted), 0.3 (wing), water
   1000 kg/m³; twice the speed 8 times the power, twice the width 32; equal power per volume n ∝ D^(−2/3), rim speed n ∝ 1/D;
   tumbler n ∝ 1/√R, 30 turns a minute at 0.2 m; working fill a half to two thirds, 0.6 kg a litre; load 15, mix 45, press 30,
   clean 20 minutes in a 480-minute shift; layers b to the power n; drop size as pressure to the −0.6, so pressure as d^(−5/3).
   Other widths, speeds, fills, densities and step times are made-up cases. All techniques linked. */
//@nl
const W_r09inde4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?Q(v):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* stirring-power: the speed multiplied by k multiplies the power by k cubed */
nl('9·inde4.speedup',{cite:'the stirring-power technique',mk:()=>({}),
  say:(p,x,nm)=>'a stirrer in a tank with wall strips, in a thin swirling liquid, has its turns a second multiplied by '+nm+', all else kept; give the number its power is multiplied by',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const r=qpow(x,3); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r09inde4(qpow(x,3),[['the power is taken to go in step with the speed',x],['the speed is squared, not cubed',qpow(x,2)],['the speed is raised to the fifth, as the width is',qpow(x,5)],['the speed is multiplied by 3, not cubed',qm(x,Q(3))]]),
  ln:(x,p,r)=>'power goes as n³: '+qs(x)+'³ = '+r});
/* stirring-power: the width multiplied by k multiplies the power by k to the fifth */
nl('9·inde4.widen',{cite:'the stirring-power technique',mk:()=>({}),
  say:(p,x,nm)=>'a stirrer in a tank with wall strips, in a thin swirling liquid, is replaced by one of the same blade shape '+nm+' times as wide, turning as fast; give the number its power is multiplied by',
  f:x=>{ if(!qpos(x)||qe(x,Q(1))) return null; const r=qpow(x,5); return r.p<=999&&r.q<=12?r:null; },
  w:x=>W_r09inde4(qpow(x,5),[['the power is taken to go as the width cubed, as the volume does',qpow(x,3)],['the power is taken to go as the width squared',qpow(x,2)],['the power is taken to go in step with the width',x]]),
  ln:(x,p,r)=>'power goes as D⁵: '+qs(x)+'⁵ = '+r});
/* pressure-law: drops made k times finer need the pressure times k to the five thirds (k a cube), and the pump power goes with the pressure */
nl('9·inde4.press',{cite:'the pressure-law technique',mk:()=>{ const k=pick([8,8,27]); return {k,c:k===8?2:3,K:k===8?32:243}; },
  say:(p,x,nm)=>'a drop smasher’s pump draws '+nm+' kW; the drop size goes as the pressure to the power −0.6, and at the same flow the pump’s power goes in step with the pressure; the drops are to be made '+p.k+' times finer: give the pump’s new power in kW',
  f:(x,p)=>{ if(!qpos(x)) return null; const r=qm(x,Q(p.K)); return r.p<=999&&r.q<=12?r:null; },
  w:(x,p)=>W_r09inde4(qm(x,Q(p.K)),[['the pressure is taken to go in step with the drop size',qm(x,Q(p.k))],['the five thirds is taken as two',qm(x,Q(p.k*p.k))],['the five thirds is taken as four thirds',qm(x,Q(Math.pow(p.c,4)))],['the power 0.6 is used forwards, as two thirds',qm(x,Q(p.c*p.c))]]),
  ln:(x,p,r)=>'pressure × '+p.k+' to the 5/3 = '+p.c+'⁵ = '+p.K+': '+qs(x)+' × '+p.K+' = '+r});
/* travelling-blade: two change bowls, so the batches a shift are the shift over the longer of the mixer's and the bowl's steps */
nl('9·inde4.bowls',{cite:'the travelling-blade technique',mk:()=>pick([{l:15,m:45,p:30,c:20},{l:10,m:40,p:25,c:20},{l:15,m:35,p:30,c:30},{l:20,m:40,p:20,c:15}]),
  say:(p,x,nm)=>'a travelling-blade mixer with two change bowls runs a shift of '+nm+' minutes; each batch takes '+p.l+' minutes to load and '+p.m+' to mix, and each bowl '+p.p+' to press out and '+p.c+' to clean; give the whole batches a shift',
  f:(x,p)=>{ const n=wh(x); return n&&n>=120&&n<=999?Q(Math.floor(n/Math.max(p.l+p.m,p.p+p.c))):null; },
  w:(x,p)=>{ const n=x.p, k=Math.max(p.l+p.m,p.p+p.c), s=Math.min(p.l+p.m,p.p+p.c); return W_r09inde4(Q(Math.floor(n/k)),[['one bowl is taken, so the mixer waits for every step',Math.floor(n/(p.l+p.m+p.p+p.c))],['the shorter of the two sets of steps is taken to set the pace',Math.floor(n/s)],['the mixing alone is taken to set the pace',Math.floor(n/p.m)],['the count is rounded up, not down',Math.floor(n/k)+1],['the count is left as a fraction, not rounded down',Q(n,k)]]); },
  ln:(x,p,r)=>'pace = the longer of '+(p.l+p.m)+' and '+(p.p+p.c)+': '+qs(x)+' ÷ '+Math.max(p.l+p.m,p.p+p.c)+', rounded down = '+r});
/* element: the fewest elements of split count b whose layers b to the n reach the layers wanted */
nl('9·inde4.elements',{cite:'the element technique',mk:()=>({b:pick([2,3,4])}),
  say:(p,x,nm)=>'a pipe of fixed blades must split a thick melt into at least '+nm+' layers, and each element splits every layer into '+p.b+'; give the fewest elements',
  f:(x,p)=>{ const n=wh(x); if(!n||n<p.b+1||n>99999) return null; let k=0, v=1; while(v<n){ v*=p.b; k++; } return Q(k); },
  w:(x,p)=>{ const n=x.p; let k=0, v=1; while(v<n){ v*=p.b; k++; } return W_r09inde4(Q(k),[['the last element is not counted, so the layers fall short',k-1],['one element too many is fitted',k+1],['the layers are taken to grow by '+p.b+' added each element',Math.ceil((n-1)/p.b)],['each element is taken to double the layers whatever its kind',p.b===2?null:Math.ceil(Math.log2(n)-1e-9)],['one element is taken for each layer',n]]); },
  ln:(x,p,r)=>{ let k=0, v=1; while(v<x.p){ v*=p.b; k++; } return p.b+' to the power '+k+' = '+v+' reaches '+qs(x)+', and '+p.b+' to the power '+(k-1)+' = '+(v/p.b)+' falls short, so '+r; }});
sd('9·inde4.counts','9·inde4','speed and width factors, shifts and layers',()=>pick([pick([2,3,Q(1,2),Q(3,2)]),pick([2,3,4,5,10,20]),pick([420,480,600]),pick([100,500,1000,4000])]));
//@st
const R_r09inde4=a=>{ const r=n=>{ const t=Math.round(Math.sqrt(n)); return t*t===n?t:null; }; const p=r(a.p), q=r(a.q); return p===null||q===null?null:Q(p,q); };
const P_r09inde4=(a,k)=>{ let r=Q(1); for(let i=0;i<k;i++) r=qm(r,a); return r; };
const q_r09inde4=x=>typeof x==='number'?Q(x):x;
const V_r09inde4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||v.p>99999||v.q>9999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* stirring-power: turns a second to watts, P = Np × 1000 × n³ × D⁵ (a cube: not walked back) */
T('9·inde4.power','9·inde4','turns a second','watts','the stirring-power technique',
  (q,c)=>{ if(qf(q.v)>6) return null; const k=pk([[5,'six flat upright blades on a disc'],[Q(13,10),'four blades tilted at 45°'],[Q(3,10),'thin curved blades shaped like a wing']].flatMap(b=>[[Q(1,2),'0.5'],[Q(1),'1']].map(d=>[b,d]))
      .filter(([b,d])=>{ const v=qm(qm(Q(1000),q_r09inde4(b[0])),qm(P_r09inde4(q.v,3),P_r09inde4(d[0],5))); return nice(v)&&qf(v)>=1&&qf(v)<=60000; })); return k?{N:q_r09inde4(k[0][0]),b:k[0][1],D:k[1][0],Ds:k[1][1]}:null; },
  p=>'that is the turning rate of a stirrer of '+p.b+', '+p.Ds+' m across, in a thin swirling liquid of 1000 kg a cubic metre in a tank with wall strips; its power number is about '+qs(p.N)+', and the power is the power number times the density times the turns a second cubed times the width to the fifth: find the power in watts',
  (p,x)=>qm(qm(Q(1000),p.N),qm(P_r09inde4(x,3),P_r09inde4(p.D,5))),
  (p,x)=>{ const g=(a,b)=>qm(qm(Q(1000),p.N),qm(P_r09inde4(x,a),P_r09inde4(p.D,b))); return V_r09inde4(g(3,5),[[g(2,5),'the speed is squared, not cubed'],[g(3,3),'the width is cubed, not raised to the fifth'],[qm(Q(1000),qm(P_r09inde4(x,3),P_r09inde4(p.D,5))),'the power number is left out'],[g(5,3),'the powers of speed and width are swapped'],[qm(p.N,qm(P_r09inde4(x,3),P_r09inde4(p.D,5))),'the density is left out'],[qd(qm(Q(1000),qm(P_r09inde4(x,3),P_r09inde4(p.D,5))),p.N),'the power number divides, not multiplies']]); });
/* scale-up: the pilot's turns a minute to the plant's, keeping power per volume (n as D to the −2/3) or rim speed (n as 1/D) */
T('9·inde4.scale','9·inde4','turns a minute','turns a minute','the scale-up technique',
  q=>{ if(qf(q.v)>1200) return null; const c=pk([['power per volume',8,Q(1,4)],['power per volume',27,Q(1,9)],['rim speed',2,Q(1,2)],['rim speed',3,Q(1,3)],['rim speed',4,Q(1,4)],['rim speed',5,Q(1,5)]].filter(c=>nice(qm(q.v,c[2])))); return c?{k:c[0],m:c[1],f:c[2]}:null; },
  p=>'that is the turning rate of a stirrer in a pilot tank, and the plant tank is the same shape with every length '+p.m+' times as long; the job needs the '+p.k+' kept, so the turns go as '+(p.k==='rim speed'?'one over the width':'the width to the power −2/3')+': find the plant’s turns a minute',
  (p,x)=>qm(x,p.f),
  (p,x)=>{ const alt=p.k==='rim speed'?null:Q(1,p.m); return V_r09inde4(qm(x,p.f),[[x,'the turns a second are kept'],[qm(x,Q(1,p.m*p.m)),'the turns are divided by the width ratio squared'],[alt?qm(x,alt):null,p.k==='rim speed'?'power per volume is kept instead':'rim speed is kept instead'],[qm(x,Q(p.m)),'the big tank is taken to turn faster']]); });
/* tumbler: turns a minute to the bigger shell's, keeping the fling against gravity, n as 1/√R */
T('9·inde4.tumble','9·inde4','turns a minute','turns a minute','the tumbler technique',
  q=>{ if(qf(q.v)>200) return null; const c=pk([['0.2','0.8',Q(1,4)],['0.2','1.8',Q(1,9)],['0.4','0.9',Q(4,9)],['0.25','1',Q(1,4)],['0.3','1.2',Q(1,4)]].filter(c=>nice(qm(q.v,R_r09inde4(c[2]))))); return c?{a:c[0],b:c[1],r:c[2],k:R_r09inde4(c[2])}:null; },
  p=>'that is the turning rate of a lab tumbler for powder with arms '+p.a+' m from the axle; the plant shell is the same shape with arms '+p.b+' m, and the fling against gravity, which goes as the turns squared times the radius, is kept: find the plant’s turns a minute',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r09inde4(qm(x,p.k),[[qm(x,p.r),'the radius ratio is not rooted'],[qd(x,p.k),'the root is put upside down, as if the big shell turned faster'],[x,'the turns are kept']]));
/* tumbler: the shell's volume to the batch, working fill times bulk density */
T('9·inde4.fill','9·inde4','litres','kilograms','the tumbler technique',
  q=>{ if(qf(q.v)>20000) return null; const c=pk([[Q(1,2),'a half',Q(3,5),'0.6'],[Q(3,5),'six tenths',Q(3,5),'0.6'],[Q(2,3),'two thirds',Q(1,2),'0.5'],[Q(1,2),'a half',Q(4,5),'0.8'],[Q(3,5),'six tenths',Q(1,2),'0.5']].filter(c=>nice(qm(q.v,qm(c[0],c[2]))))); return c?{f:c[0],fs:c[1],d:c[2],ds:c[3]}:null; },
  p=>'that is the volume of a tumbling shell for powder, filled to '+p.fs+' of it so the powder has room to fall, with a powder whose bulk density is '+p.ds+' kg a litre: find the batch in kilograms',
  (p,x)=>qm(x,qm(p.f,p.d)),
  (p,x)=>V_r09inde4(qm(x,qm(p.f,p.d)),[[qm(x,p.d),'the shell is taken as filled to the top'],[qm(x,p.f),'the bulk density is left out, litres taken as kilograms'],[qd(qm(x,p.f),p.d),'the litres are divided by the bulk density']]));
//@src
S('9·inde4.s_pilot','9·inde4','turns a second','a pilot stirrer',()=>{ const c=pk([[Q(1),'1'],[Q(3,2),'1.5'],[Q(2),'2'],[Q(3),'3'],[Q(4),'4']]), w=pk(WHO); return {v:c[0],story:w+' runs a stirrer in a pilot tank at '+AT()+' at '+c[1]+' turn'+(c[1]==='1'?'':'s')+' a second.'}; });
S('9·inde4.s_lab','9·inde4','turns a minute','a lab tumbler',()=>{ const n=pk([20,30,36,40,60]), w=pk(WHO); return {v:Q(n),story:w+' blends a spice mix in a lab tumbler at '+AT()+' turning '+n+' times a minute.'}; });
S('9·inde4.s_shell','9·inde4','litres','a tumbling shell',()=>{ const n=pk([500,1000,1500,2000,3000]), w=pk(WHO); return {v:Q(n),story:w+' orders a V-shaped tumbling shell for spice mixes at '+AT()+': it holds '+n.toLocaleString('en-US')+' litres.'}; });
