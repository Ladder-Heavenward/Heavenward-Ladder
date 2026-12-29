/* 21·bio5 How Sharp Can a Microscope See? (biology, rung 21). Techniques: scale-bar, eyepiece-ruler, finest-detail, oil, even-light,
   crossed-filter, line-pair. Numbers only from the page: a bar 12 mm long labelled 10 µm (a 30 mm grain is 25 µm); 25 eyepiece marks
   span 10 stage marks of 10 µm under the 40 times objective, 4 µm a mark; d = λ/(2 n sin α); oil and glass about 1.5, water 1.33;
   path difference = thickness × difference of bend numbers, 30 µm slices, differences 0.009, 0.035, 0.17; dots of 0.0002 rad, a line
   pair two dots, about 1 line pair to find, 4 to name, 6.4 to tell apart. Other bars, objectives, sines (3-4-5 triangles, so the
   light-gathering numbers stay exact), bend numbers 3/2 and 4/3, and the 0.0005 rad camera are made-up cases.
   No link: the even-light technique sets planes and irises, with nothing to count. */
//@nl
const W_r21bio5=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.p>999||v.q>12||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* eyepiece-ruler: marks spanned to micrometres, one mark = stage length between coinciding marks over the eyepiece marks between them */
nl('21·bio5.marks',{cite:'the eyepiece-ruler technique',mk:()=>pick([{o:40,e:25,s:10},{o:10,e:25,s:40},{o:100,e:25,s:4},{o:20,e:25,s:20}]),
  say:(p,x,nm)=>'a thing under the microscope spans '+nm+' eyepiece marks; under the '+p.o+' times objective '+p.e+' eyepiece marks line up with '+p.s+' stage marks of 10 µm each; give its real length in µm',
  f:(x,p)=>x.p>0&&x.q<=2&&x.p<=200?qm(x,Q(10*p.s,p.e)):null,
  w:(x,p)=>W_r21bio5(qm(x,Q(10*p.s,p.e)),[['each eyepiece mark is taken as one stage mark of 10 µm',qm(x,Q(10))],['the line-up is read upside down, eyepiece marks over stage length',qm(x,Q(p.e,10*p.s))],['the calibration made under the 40 times objective is used for every objective',p.o===40?null:qm(x,Q(4))],['the 10 µm of a stage mark is left out',qm(x,Q(p.s,p.e))]]),
  ln:(x,p,r)=>'one mark = '+p.s+' × 10 µm ÷ '+p.e+' = '+qs(Q(10*p.s,p.e))+' µm; '+qs(x)+' × '+qs(Q(10*p.s,p.e))+' = '+r});
/* oil: the light-gathering number n sin α, n the bend number of what fills the gap between slide and lens */
nl('21·bio5.gather',{cite:'the oil technique',mk:()=>pick([{m:'oil matched to glass, bend number 3/2',n:Q(3,2),k:'oil'},{m:'water, bend number 4/3',n:Q(4,3),k:'water'}]),
  say:(p,x,nm)=>'a lens catches a cone of light whose half angle has sine '+nm+', with '+p.m+', between slide and lens; give its light-gathering number',
  f:(x,p)=>x.p>0&&x.p<x.q?qm(x,p.n):null,
  w:(x,p)=>W_r21bio5(qm(x,p.n),[['the '+p.k+' is left out, as if the gap held air',x],['the sine is divided by the bend number',qd(x,p.n)],['the sine is left out, as if the cone were a half turn wide',p.n]]),
  ln:(x,p,r)=>'n sin α = '+qs(p.n)+' × '+qs(x)+' = '+r});
sd('21·bio5.counts','21·bio5','marks spanned and sines of cone angles',()=>pick([pick([12,18,20,25,30,40,50]),pick([Q(3,5),Q(4,5),Q(1,2),Q(9,10),Q(3,4)])]));
//@st
const F_r21bio5=a=>a.p/a.q;
const V_r21bio5=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* scale-bar: millimetres on a print to micrometres of real size, by a bar B mm long labelled L µm */
T('21·bio5.bar','21·bio5','millimetres','micrometres','the scale-bar technique',
  q=>{ const c=pk([[12,10],[20,10],[10,5],[24,20],[15,50],[25,100]].filter(([B,L])=>{ const v=qm(q.v,Q(L,B)); return nice(v)&&F_r21bio5(q.v)<=300; })); return c?{B:c[0],L:c[1]}:null; },
  p=>'that is the size of a thing on a printed microscope picture whose scale bar is '+p.B+' mm long and labelled '+p.L+' µm; the real size is the picture size over the bar’s length, times the length the bar stands for: find the real size in micrometres',
  (p,x)=>qm(x,Q(p.L,p.B)),
  (p,x)=>V_r21bio5(qm(x,Q(p.L,p.B)),[[qm(x,Q(p.B,p.L)),'the bar is read upside down, its length over what it stands for'],[qm(x,Q(1000)),'the picture size is turned to micrometres and taken as the real size'],[qm(x,Q(p.L)),'the bar is taken to be 1 mm long'],[qm(x,Q(p.B*p.L)),'the picture size is multiplied by both the bar and its label']]));
/* finest-detail: a wavelength to the finest spacing a lens shows, λ/(2 n sin α) */
T('21·bio5.finest','21·bio5','nanometres','nanometres','the finest-detail technique',
  q=>{ const v=F_r21bio5(q.v); if(v<350||v>750) return null; const c=pk([['a dry lens, air between slide and lens, its cone’s half angle having sine 4/5',Q(1),Q(4,5)],['a dry lens, air between slide and lens, its cone’s half angle having sine 3/5',Q(1),Q(3,5)],['a water lens, water of bend number 4/3 in the gap, its cone’s half angle having sine 3/4',Q(4,3),Q(3,4)],['an oil lens, oil of bend number 3/2 in the gap, its cone’s half angle having sine 4/5',Q(3,2),Q(4,5)]].filter(c=>nice(qd(q.v,qm(Q(2),qm(c[1],c[2])))))); return c?{d:c[0],n:c[1],s:c[2]}:null; },
  p=>'that is the wavelength of the light under '+p.d+'; its light-gathering number is n sin α, and with the light slanted in at one edge of the cone the finest spacing it can show is the wavelength over twice that number: find the finest spacing in nanometres',
  (p,x)=>qd(x,qm(Q(2),qm(p.n,p.s))),
  (p,x)=>V_r21bio5(qd(x,qm(Q(2),qm(p.n,p.s))),[[qd(x,qm(p.n,p.s)),'the light slanted in at one edge is forgotten, so the number is not doubled'],[qd(x,qm(Q(2),p.s)),'the bend number of what fills the gap is left out'],[qd(x,qm(Q(2),p.n)),'the sine is left out'],[qm(x,qm(Q(2),qm(p.n,p.s))),'the wavelength is multiplied by twice the number']]));
/* crossed-filter: micrometres of slice to nanometres of path difference, thickness × difference of bend numbers */
T('21·bio5.retard','21·bio5','micrometres','nanometres','the crossed-filter technique',
  q=>{ const v=F_r21bio5(q.v); if(v<5||v>100) return null; const c=pk([['0.009',Q(9)],['0.035',Q(35)],['0.17',Q(170)]].filter(c=>nice(qm(q.v,c[1])))); return c?{s:c[0],k:c[1]}:null; },
  p=>'that is the thickness of a slice of rock, and a grain in it has two bend numbers differing by '+p.s+'; between crossed shake filters its path difference is the thickness times that difference: find the path difference in nanometres',
  (p,x)=>qm(x,p.k),
  (p,x)=>V_r21bio5(qm(x,p.k),[[qm(x,qd(p.k,Q(10))),'a micrometre is taken as a hundred nanometres'],[qm(x,qm(p.k,Q(10))),'a micrometre is taken as ten thousand nanometres'],[qm(x,Q(1000)),'the thickness alone is taken as the path difference']]));
/* line-pair: metres of an animal's smaller size to the farthest range for a count of line pairs, size ÷ (2 × dot angle × count) */
T('21·bio5.range','21·bio5','metres','metres','the line-pair technique',
  q=>{ const v=F_r21bio5(q.v); if(v<0.1||v>5) return null; const c=pk([[2,Q(1),'find that something is there'],[2,Q(4),'say what kind of animal it is'],[2,Q(32,5),'say exactly which animal it is'],[5,Q(1),'find that something is there'],[5,Q(4),'say what kind of animal it is']].filter(c=>{ const r=qd(q.v,qm(Q(2*c[0],10000),c[1])); return nice(r)&&F_r21bio5(r)<=20000; })); return c?{a:c[0],c:c[1],t:c[2]}:null; },
  p=>'that is the smaller size of an animal watched by a camera whose dots each cover 0.000'+p.a+' rad, a line pair being two dots side by side; about '+qs(p.c)+' line pair'+(qe(p.c,Q(1))?'':'s')+' across it let a viewer '+p.t+', and the animal fills its size over the range in radians: find the farthest range for that, in metres',
  (p,x)=>qd(x,qm(Q(2*p.a,10000),p.c)),
  (p,x)=>V_r21bio5(qd(x,qm(Q(2*p.a,10000),p.c)),[[qd(x,qm(Q(p.a,10000),p.c)),'one dot is taken as a line pair'],[qd(x,Q(2*p.a,10000)),'the count of line pairs is left out'],[qm(x,qd(p.c,Q(2*p.a,10000))),'the range is multiplied by the count, not divided'],[qd(x,qm(Q(4*p.a,10000),p.c)),'a line pair is taken as four dots']]));
//@src
S('21·bio5.s_print','21·bio5','millimetres','a grain on a printed picture',()=>{ const n=pk([12,18,24,30,36,48,60]), w=pk(WHO); return {v:Q(n),story:w+' prints a microscope picture of a pollen grain at '+AT()+': on the print the grain is '+n+' mm across.'}; });
S('21·bio5.s_lamp','21·bio5','nanometres','light through a coloured filter',()=>{ const n=pk([400,450,480,500,540,600,640]), w=pk(WHO); return {v:Q(n),story:w+' puts a coloured filter over a microscope lamp at '+AT()+': it passes light of wavelength '+n+' nanometres.'}; });
S('21·bio5.s_slice','21·bio5','micrometres','a thin slice of rock',()=>{ const n=pk([20,30,30,40]), w=pk(WHO); return {v:Q(n),story:w+' grinds a slice of rock thin enough to see through at '+AT()+': it is '+n+' micrometres thick.'}; });
S('21·bio5.s_deer','21·bio5','metres','an animal a camera watches for',()=>{ const n=pk([Q(1),Q(1),Q(1,2),Q(2),Q(3,2)]), w=pk(WHO); return {v:n,story:w+' sets a camera at the edge of a wood at '+AT()+' to watch for an animal whose smaller size is '+qs(n)+' m.'}; });
