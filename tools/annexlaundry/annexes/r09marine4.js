/* 9·marine4 How Does a Submarine Dive and Surface? (boats and ships, rung 9). Techniques: main-tank, topping, plane, strong-hull.
   Numbers only from the page: 80 t surfaced, spare lift 16 t, 20 per cent; people 0.4 t heavier, sea 1.020 t a cubic metre, not
   1.025; plane push 1.0 t at 6 knots, as the square of the speed; 1 bar for every 10 m; test depth 1.25 and giving-way depth 1.5
   times the service depth. Other weights, pushes and changes of load are stated as cases.
   All techniques linked. */
//@st
const V_r09marine4=(r,c)=>{ const o=[]; for(const lim of [12,60]) for(const [v,why] of c){ if(o.length>=3) break; if(!v||!(v.p>0)||v.q>lim||v.p>99999||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* main-tank: spare lift to a per cent of the surfaced weight */
T('9·marine4.spare','9·marine4','tonnes','percent','the main-tank technique',
  (q,c)=>{ if(q.v.q!==1||!(q.v.p>0)) return null; const W=pk([80,50,100,120,200,40,60].filter(W=>qf(q.v)<=W/2&&nice(qd(qm(q.v,Q(100)),Q(W))))); return W?{W}:null; },
  p=>'that is a submarine’s spare lift, the weight of sea it could still push aside past its surfaced waterline; surfaced it weighs '+p.W+' t: find the spare lift as a per cent of its surfaced weight',
  (p,x)=>qd(qm(x,Q(100)),Q(p.W)),
  (p,x)=>V_r09marine4(qd(qm(x,Q(100)),Q(p.W)),[[qd(x,Q(p.W)),'the share is not turned into a per cent'],[qd(qm(x,Q(100)),qa(x,Q(p.W))),'it is taken over the weight fully under, not surfaced'],[qd(Q(100*p.W),x),'the share is turned over'],[qa(Q(p.W),qn(x)),'the spare lift is taken off the weight, not set over it'],[qm(x,Q(100)),'the spare lift is multiplied by a hundred and the weight forgotten']]));
/* topping: room pushed aside to the water to pump out, the people's extra weight plus the lift lost to lighter sea */
T('9·marine4.topping','9·marine4','cubic metres','tonnes','the topping technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20000) return null; const ds=[Q(2,5),Q(1,2),Q(1,5),Q(3,10),Q(1),Q(3,5),Q(2),Q(3,2)].filter(d=>nice(qa(d,qd(q.v,Q(200))))), dw=ds.filter(d=>qa(d,qd(q.v,Q(200))).q<=4), d=pk(dw.length?dw:ds); return d?{d}:null; },
  p=>'that is the room a submarine pushes aside fully under; since it last hung still, the people aboard have grown '+qs(p.d)+' t heavier, and the sea it dives in today weighs 1.020 t a cubic metre, not 1.025: find the water to pump out of its topping tank, in tonnes',
  (p,x)=>qa(p.d,qd(x,Q(200))),
  (p,x)=>{ const s=qd(x,Q(200)); return V_r09marine4(qa(p.d,s),[[p.d,'the change in the sea is left out'],[s,'the people’s extra weight is left out'],[qf(p.d)>qf(s)?qa(p.d,qn(s)):qa(s,qn(p.d)),'the lighter sea is taken to lift more, not less'],[qa(p.d,qm(x,Q(1,40))),'the sea’s whole extra weight over fresh water is used']]); });
/* plane: speed to the planes' push, as the square of the speed */
T('9·marine4.plane','9·marine4','knots','tonnes','the plane technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>20) return null; const m=pk([[1,6],[2,4],[1,4],[3,6],[1,3]].filter(([P,s])=>!(q.v.q===1&&q.v.p===s)&&nice(qm(Q(P,s*s),qm(q.v,q.v))))); return m?{P:m[0],s:m[1]}:null; },
  p=>'that is a submarine’s speed through the water; its diving planes push '+p.P+' t at '+p.s+' knots, and their push goes as the square of the speed: find their push at that speed, in tonnes',
  (p,x)=>qm(Q(p.P,p.s*p.s),qm(x,x)),
  (p,x)=>V_r09marine4(qm(Q(p.P,p.s*p.s),qm(x,x)),[[qm(Q(p.P,p.s),x),'the push is taken to go as the speed'],[qd(Q(p.P*p.s*p.s),qm(x,x)),'the ratio of speeds is turned over'],[qm(Q(p.P,p.s),qm(x,x)),'the speed is squared but the old speed is not'],[Q(p.P),'the push is taken to be the same at any speed']]));
/* strong-hull: depth to the push across the strong hull's wall, a bar for every 10 m */
T('9·marine4.bar','9·marine4','metres','bars','the strong-hull technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>1000) return null; const v=qd(q.v,Q(10)); return nice(v)?{}:null; },
  ()=>'that is the depth of a submarine whose strong hull keeps the air inside at the surface’s push; the sea adds 1 bar for every 10 m: find the push across the strong hull’s wall, in bars',
  (p,x)=>qd(x,Q(10)),
  (p,x)=>V_r09marine4(qd(x,Q(10)),[[qa(qd(x,Q(10)),Q(1)),'the air at the surface is not taken off the sea’s push'],[qm(x,Q(10)),'the depth is multiplied by ten'],[qd(x,Q(100)),'a bar is taken for every 100 m'],[x,'a bar is taken for every metre']]));
/* strong-hull: service depth to the test depth or the giving-way depth */
T('9·marine4.ladder','9·marine4','metres','metres','the strong-hull technique',
  (q,c)=>{ if(!(q.v.p>0)||qf(q.v)>2000) return null; const m=pk([['test depth, the deeper one it is pressed to when new','1.25',Q(5,4),Q(3,2)],['giving-way depth, the least depth it may give way at','1.5',Q(3,2),Q(5,4)]].filter(z=>nice(qm(q.v,z[2])))); return m?{s:m[0],t:m[1],r:m[2],o:m[3]}:null; },
  p=>'that is a submarine’s service depth, the deepest it may go in use; its rules set its '+p.s+', at '+p.t+' times the service depth: find it in metres',
  (p,x)=>qm(x,p.r),
  (p,x)=>V_r09marine4(qm(x,p.r),[[qm(x,p.o),'the other depth of the ladder is given'],[qd(x,p.r),'the service depth is divided by the factor'],[qa(x,p.r),'the factor is added as metres'],[qa(x,Q(25)),'a quarter is taken as 25 metres']]));
//@src
S('9·marine4.s_depth','9·marine4','metres','a submarine’s depth',()=>{ const n=pk([20,30,50,60,100,150,200]), w=pk(WHO); return {v:Q(n),story:w+' reads the depth gauge of a tourist submarine at '+AT()+': '+n+' m.'}; });
S('9·marine4.s_speed','9·marine4','knots','a submarine’s speed',()=>{ const n=pk([2,3,4,6,8]), w=pk(WHO); return {v:Q(n),story:w+' logs a submarine’s speed through the water at '+AT()+': '+n+' knots.'}; });
S('9·marine4.s_room','9·marine4','cubic metres','the room a submarine takes',()=>{ const n=pk([100,200,300,400,600,1000]), w=pk(WHO); return {v:Q(n),story:w+' reads off a small submarine’s plans at '+AT()+' that fully under it pushes aside '+n+' cubic metres of sea.'}; });
S('9·marine4.s_spare','9·marine4','tonnes','a submarine’s spare lift',()=>{ const n=pk([8,10,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' works out a small submarine’s spare lift at '+AT()+': '+n+' t.'}; });
