/* 17·bio3 How Long Can a Diver Stay Down? (animals, rung 17). Techniques: share, stay-time, left-over, lake, room, crossing, heat.
   Numbers only from the page: air 79 parts in 100 nitrogen and 21 oxygen, a mix of 68 nitrogen; model tissue loads, breathed pressures
   and marks such as 0.8, 3.2 and 2.0 atm (all made up for the model, written here in kilopascals at 100 kPa an atmosphere, as cases);
   a lake whose air presses with 0.8 atm, sea-match depth = lake depth ÷ 0.8; foam k = 0.05 W per m per K, skin 1.8 m², skin 30 °C,
   water 10 °C, a 7 mm suit squeezed to half; a body of 70 kg taking 245 kJ to change by 1 K.
   The page gives no dive tables; every tissue below is a made-up model case, said as such.
   No link: room adds a table of share pressures to a fixed shortfall, with nothing to carry in; crossing’s top comes at 24/5 log₂ 8/3
   minutes, never exact; the breath part of the heat budget is left to the suit and the store (its 1.2 g a litre and 1 J a gram
   kelvin would add a third link to the one technique). */
//@st
const V_r17bio3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!nice(v)||!D4_r17bio3(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const F_r17bio3=a=>a.p/a.q;
const D4_r17bio3=v=>{ if(!v||!(v.p>0)) return false; let q=v.q; while(q%2===0) q/=2; while(q%5===0) q/=5; if(q!==1) return false; const x=v.p/v.q; return Math.abs(Number(x.toPrecision(4))-x)<=1e-9*x; };
const N4_r17bio3=v=>nice(v)&&D4_r17bio3(v);
/* share: the whole pressure breathed to the share pressure of one gas in the mix */
T('17·bio3.share','17·bio3','kilopascals','kilopascals','the share technique',
  (q,c)=>{ const m=pk([['nitrogen','air, 79 parts in 100 nitrogen',Q(79,100),Q(21,100)],['oxygen','air, 21 parts in 100 oxygen',Q(21,100),Q(79,100)],['nitrogen','a mix of 68 parts in 100 nitrogen',Q(17,25),Q(8,25)]].filter(m=>{ const v=qm(q.v,m[2]); return N4_r17bio3(v)&&D4_r17bio3(v)&&F_r17bio3(q.v)>=100&&F_r17bio3(q.v)<=1000; })); return m?{g:m[0],mix:m[1],f:m[2],o:m[3]}:null; },
  p=>'that is the whole pressure a diver breathes at depth, the water and the air above pressing together; the tank holds '+p.mix+', and each gas presses with its fraction of the whole: find the '+p.g+' share pressure in kilopascals',
  (p,x)=>qm(x,p.f),
  (p,x)=>V_r17bio3(qm(x,p.f),[[qm(x,p.o),'the other gas’s fraction is used'],[x,'every gas is taken to press with the whole pressure'],[qd(x,p.f),'the whole is divided by the fraction instead of multiplied'],[qm(x,Q(1,2)),'the two gases are taken to share the pressure equally']]));
/* stay-time: a model tissue's half-time to its stay-time, T log₂((B − S)/(B − M)) */
T('17·bio3.stay','17·bio3','minutes','minutes','the stay-time technique',
  (q,c)=>{ const m=pk([[80,320,200],[80,240,200],[80,400,240],[80,240,160],[80,320,290],[80,160,150]].filter(([S,B,M])=>{ const k=Math.log2((B-S)/(B-M)); return N4_r17bio3(qm(q.v,Q(k)))&&F_r17bio3(q.v)>=2&&F_r17bio3(q.v)*k<=480; })); if(!m) return null; const [S,B,M]=m; return {S,B,M,r:(B-S)/(B-M),k:Math.log2((B-S)/(B-M))}; },
  p=>'that is the half-time of a model tissue, made up for the case, which starts at a load of '+p.S+' kPa, breathes nitrogen at '+p.B+' kPa and has a mark of '+p.M+' kPa; its gap to the breathed pressure halves every half-time, so its stay-time is the half-time times log₂ of the gap at the start over the gap at the mark: find the stay-time in minutes',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V_r17bio3(qm(x,Q(p.k)),[[qm(x,Q(p.r)),'the ratio of the gaps is used without its log'],[qm(x,Q(p.k+1)),'the half-times are counted from 1, one too many'],[qd(x,Q(p.r)),'the half-time is divided by the ratio of the gaps'],[qm(x,Q(1,2)),'the tissue is taken to reach its mark when half its gap is closed']]));
/* left-over: a tissue's load at surfacing to its load after n half-times on the boat, the gap to the surface load of 80 kPa halving */
T('17·bio3.left','17·bio3','kilopascals','kilopascals','the left-over technique',
  (q,c)=>{ const v=F_r17bio3(q.v); if(v<=80||v>400) return null; const n=pk([1,2,3].filter(n=>{ const r=qa(Q(80),qd(qa(q.v,Q(-80)),Q(Math.pow(2,n)))); return N4_r17bio3(r)&&D4_r17bio3(r); })); return n?{n}:null; },
  p=>'that is the nitrogen load a model tissue surfaced with; on the boat it empties toward the surface load of 80 kPa, its gap halving every half-time: find its left-over load after '+(p.n===1?'one half-time':p.n===2?'two half-times':'three half-times')+', in kilopascals',
  (p,x)=>qa(Q(80),qd(qa(x,Q(-80)),Q(Math.pow(2,p.n)))),
  (p,x)=>{ const g=qa(x,Q(-80)), r=qa(Q(80),qd(g,Q(Math.pow(2,p.n)))); return V_r17bio3(r,[[qd(x,Q(Math.pow(2,p.n))),'the whole load is halved, not the gap to the surface load'],[qd(g,Q(Math.pow(2,p.n))),'the gap left is given and the surface load not added back'],[qa(Q(80),qd(g,Q(2*p.n))),'the gap is divided by twice the half-times, not halved again each time'],[x,'the tissue is taken to keep its load at the surface']]); });
/* lake: a lake dive's depth to its sea-match depth, divided by the lake's surface pressure in atmospheres */
T('17·bio3.lake','17·bio3','metres','metres','the lake technique',
  q=>{ const s=pk([Q(4,5),Q(2,3)].filter(s=>{ const v=qd(q.v,s); return N4_r17bio3(v)&&F_r17bio3(v)<=60&&F_r17bio3(q.v)>=2; })); return s?{s}:null; },
  p=>'that is the depth of a dive in a lake high in the hills, where the air presses with only '+qs(p.s)+' atm; the dive is judged by the ratio of pressures, so it counts as its depth divided by the surface pressure in atmospheres: find the sea-match depth in metres',
  (p,x)=>qd(x,p.s),
  (p,x)=>V_r17bio3(qd(x,p.s),[[qm(x,p.s),'the depth is multiplied by the surface pressure, as for a wait coming up'],[x,'the lake dive is counted at its own depth'],[qa(x,qm(Q(10),qa(Q(1),qm(p.s,Q(-1))))),'the missing air pressure is added as so many metres of water, a difference instead of a ratio']]));
/* heat: a suit's thickness to the heat it conducts, kAΔT/d with k = 0.05, A = 1.8 m² */
T('17·bio3.suit','17·bio3','millimetres','watts','the heat technique',
  (q,c)=>{ const dT=pk([20,10].filter(t=>{ const v=qd(Q(90*t),q.v); return N4_r17bio3(v)&&D4_r17bio3(v)&&F_r17bio3(v)>=50&&F_r17bio3(v)<=2000; })); return dT?{dT,w:dT===20?10:20}:null; },
  p=>'that is the thickness of a foam rubber suit, k about 0.05 watts per metre per kelvin, over 1.8 m² of skin kept at 30 °C in water at '+p.w+' °C; heat flows through it at kAΔT/d: find the rate in watts',
  (p,x)=>qd(Q(90*p.dT),x),
  (p,x)=>V_r17bio3(qd(Q(90*p.dT),x),[[qd(Q(90*p.dT),qm(x,Q(1000))),'the thickness is left in millimetres, not turned into metres'],[qd(Q(135),x),'the skin temperature, 30 °C, is used in place of the difference'],[qm(x,Q(9*p.dT,100)),'the thickness is multiplied instead of divided'],[qd(Q(45*p.dT),x),'the area is left out and only half counted']]));
/* heat: a net heat loss to the seconds for the body to cool, its store 245 kJ a kelvin */
T('17·bio3.cool','17·bio3','watts','seconds','the heat technique',
  (q,c)=>{ const n=pk([1,2].filter(n=>{ const v=qd(Q(245000*n),q.v); return N4_r17bio3(v)&&D4_r17bio3(v)&&F_r17bio3(v)>=60&&F_r17bio3(v)<=9000; })); return n?{n}:null; },
  p=>'that is a diver’s net heat loss, the suit and the breath less what the body puts out; a body of 70 kg takes about 245 kJ to change by 1 K, and treated as one well-mixed lump it cools at the store over the net loss: find the seconds to cool by '+p.n+' K',
  (p,x)=>qd(Q(245000*p.n),x),
  (p,x)=>V_r17bio3(qd(Q(245000*p.n),x),[[qd(Q(245*p.n),x),'the kilojoules are not turned into joules'],[qd(Q(245000),x),p.n===1?null:'the store for one kelvin is used for the whole fall'],[qd(Q(245000*p.n),qa(x,Q(300))),'the body’s output is taken off again, though the net loss already counts it'],[qd(Q(70*p.n*1000),x),'the body’s 70 kg is used as its store per kelvin']].filter(z=>z[1])));
//@src
S('17·bio3.s_depth','17·bio3','kilopascals','air breathed at depth',()=>{ const n=pk([200,300,400,500,600]), w=pk(WHO); return {v:Q(n),story:w+' dives with a tank of air off '+AT()+' to where the water and the air above press together with '+n+' kilopascals.'}; });
S('17·bio3.s_lake','17·bio3','metres','a dive in a hill lake',()=>{ const n=pk([4,8,10,12,16,20]), w=pk(WHO); return {v:Q(n),story:w+' dives in a lake high in the hills near '+AT()+', down to '+n+' metres.'}; });
S('17·bio3.s_suit','17·bio3','millimetres','a diving suit',()=>{ const n=pk([3,4,5,6,9]), w=pk(WHO); return {v:Q(n),story:w+' pulls on a foam rubber diving suit at '+AT()+': it is '+n+' mm thick.'}; });
S('17·bio3.s_tissue','17·bio3','minutes','a model tissue',()=>{ const n=pk([5,10,20,30,40,60]), w=pk(WHO); return {v:Q(n),story:w+' sets up a model tissue for a sum at '+AT()+', with a made-up half-time of '+n+' minutes.'}; });
