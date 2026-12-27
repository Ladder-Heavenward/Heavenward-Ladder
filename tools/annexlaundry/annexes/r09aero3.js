/* 9·aero3 How Do Balloons and Airships Float? (aircraft, rung 9). Techniques: hot-air, load-chart, lifting-gas, ballonet, envelope-pull.
   Numbers only from the page: outside air 1.225 kg each cubic metre at 15 degrees, 1.164 at 30; hot air at 100 degrees 0.946, so
   0.279 kg lifted each cubic metre on the morning and 0.218 on the afternoon; balloon's own mass 340 kg; helium lifts about 1.056 kg
   and hydrogen about 1.141 kg each cubic metre (air 29 g a mole, helium 4, hydrogen 2); blimp 5000 m³, helium three quarters on the
   ground; extra pressure 400 N a square metre (0.4 kilopascals), body 12 m across, hoop pull pressure times radius, along the length
   half that (the 8 m blimp is a made-up case). The ballonet link takes the helium's fill in every hundred parts of the envelope (75 on the page).
   No link: the load-chart technique is the hot-air link read for the day's temperature, carried as its two cases (morning, afternoon);
   the ballonet's swelling at height divides by pressure shares of 0.89, 0.79 and 0.70, whose fractions overrun the engine's limits. */
//@nl
/* ballonet: the share of the ground's pressure at the pressure height is the helium's share of the envelope */
nl('9·aero3.share',{cite:'the ballonet technique',mk:()=>({}),
  say:(p,x,nm)=>'on the ground a blimp’s helium fills '+nm+' in every hundred parts of its envelope, air bags the rest; give the share of the ground’s pressure at its pressure height, as a fraction',
  f:x=>{ const n=wh(x); return n&&n>=10&&n<100&&n!==50?qd(x,Q(100)):null; },
  w:x=>[['the air bags’ share is given',qd(qsub(Q(100),x),Q(100))],['the share is turned over, envelope over helium',qd(Q(100),x)],['the helium is taken to fill the whole envelope already',Q(1)]],
  ln:(x,p,r)=>'pressure share = helium ÷ envelope = '+qs(x)+' ÷ 100 = '+r});
sd('9·aero3.fills','9·aero3','shares of the envelope the helium fills, in every hundred',()=>pick([20,25,60,70,75,80,90]));
//@st
const V3_r09aero3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const SUB_r09aero3=(a,b)=>qa(a,qn(b));
/* hot-air: cubic metres of envelope to kilograms of gross lift, the day's lift each cubic metre */
T('9·aero3.hot','9·aero3','cubic metres','kilograms','the hot-air technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[Q(279,1000),'on a morning at 15 degrees the outside air weighs 1.225 kg each cubic metre',Q(49,40)],[Q(218,1000),'on an afternoon at 30 degrees the outside air weighs 1.164 kg each cubic metre',Q(291,250)]].filter(c=>{ const v=qm(q.v,c[0]); return nice(v)&&qf(v)<=60000; })); return c?{k:c[0],d:c[1],o:c[2]}:null; },
  p=>'that is the volume of a hot air balloon’s envelope, open at its mouth, with the air inside at an average of 100 degrees, 0.946 kg each cubic metre; '+p.d+', and each cubic metre lifts the difference, '+qf(p.k)+' kg: find the gross lift in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09aero3(qm(x,p.k),[[qm(x,p.o),'the hot air inside is given no weight'],[qm(x,Q(473,500)),'the hot air’s own weight is taken as the lift'],[qm(x,qe(p.k,Q(279,1000))?Q(218,1000):Q(279,1000)),'the lift each cubic metre is read for the wrong time of day']]));
/* hot-air: kilograms of gross lift to kilograms of load, less the balloon's own 340 kg */
T('9·aero3.load','9·aero3','kilograms','kilograms','the hot-air technique',
  (q,c)=>q.v.p>0&&qf(q.v)>400&&qf(q.v)<=5000?{}:null,
  ()=>'that is a hot air balloon’s gross lift; its envelope, basket, burner and fuel come to 340 kg: find the load it may carry in kilograms',
  (p,x)=>SUB_r09aero3(x,Q(340)),
  (p,x)=>V3_r09aero3(SUB_r09aero3(x,Q(340)),[[qa(x,Q(340)),'the balloon’s own mass is added, not taken off'],[x,'the balloon’s own mass is forgotten'],[Q(340),'the balloon’s own mass is given as the load']]),{par:1});
/* lifting-gas: cubic metres of gas to kilograms of gross lift; helium or hydrogen */
T('9·aero3.gas','9·aero3','cubic metres','kilograms','the lifting-gas technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([['helium',4,Q(132,125),'1.056',Q(1141,1000)],['hydrogen',2,Q(1141,1000),'1.141',Q(132,125)]].filter(c=>{ const v=qm(q.v,c[2]); return nice(v)&&qf(v)<=60000; })); return c?{g:c[0],M:c[1],k:c[2],s:c[3],o:c[4]}:null; },
  p=>'that is a volume of '+p.g+' in an airship at sea level, where the air weighs 1.225 kg each cubic metre; a gas of '+p.M+' g a mole against air’s 29 lifts the air’s density times 29 less '+p.M+' over 29, about '+p.s+' kg each cubic metre: find the gross lift in kilograms',
  (p,x)=>qm(x,p.k),
  (p,x)=>V3_r09aero3(qm(x,p.k),[[qm(x,Q(49,40)),'the gas inside is given no weight'],[qm(x,p.o),'the other lifting gas’s figure is used'],[qm(x,Q(279,1000)),'hot air’s lift at 100 degrees is used']]));
/* envelope-pull: kilopascals of extra pressure to newtons a metre round the hoop, pressure times radius */
T('9·aero3.hoop','9·aero3','kilopascals','newtons a metre','the envelope-pull technique',
  q=>{ if(!(q.v.p>0)) return null; const c=pk([[12,''],[8,' (a made-up blimp)']].filter(([d])=>{ const v=qm(q.v,Q(500*d)); return nice(v)&&qf(v)<=60000; })); return c?{d:c[0],m:c[1]}:null; },
  p=>'that is how far the gas in a long round envelope '+p.d+' m across'+p.m+' is held above the outside air, a kilopascal being 1000 newtons on each square metre; the cloth round the hoop is pulled with the pressure times the radius in each metre: find that pull in newtons a metre',
  (p,x)=>qm(x,Q(500*p.d)),
  (p,x)=>V3_r09aero3(qm(x,Q(500*p.d)),[[qm(x,Q(1000*p.d)),'the width across is used, not the radius'],[qm(x,Q(250*p.d)),'the pull along the length, half as much, is given'],[qm(x,Q(p.d,2)),'the kilopascals are not turned into newtons on each square metre']]));
/* envelope-pull: newtons a metre of hoop pull to the percent of the cloth's 15,000 N a metre it uses */
T('9·aero3.cloth','9·aero3','newtons a metre','percent','the envelope-pull technique',
  q=>{ if(!(q.v.p>0)||qf(q.v)>15000) return null; const v=qd(q.v,Q(150)); return nice(v)?{}:null; },
  ()=>'that is the pull round the hoop in each metre of an airship’s envelope cloth, cloth that holds 15,000 N a metre before it tears: find the share of that strength in use, in percent',
  (p,x)=>qd(x,Q(150)),
  (p,x)=>V3_r09aero3(qd(x,Q(150)),[[qd(x,Q(15000)),'the share is not turned into percent'],[qd(x,Q(30)),'the working limit of a fifth, 3000 N, is taken as the strength'],[qd(x,Q(15)),'a nought is dropped from the cloth’s strength, 1,500 N a metre']]));
//@src
S('9·aero3.s_env','9·aero3','cubic metres','a balloon’s envelope',()=>{ const n=pk([1000,2000,2500,3000,4000]), w=pk(WHO); return {v:Q(n),story:w+' reads the size of a hot air balloon’s envelope off its papers at '+AT()+': '+n.toLocaleString('en-US')+' cubic metres.'}; });
S('9·aero3.s_fan','9·aero3','kilopascals','a blimp’s extra pressure',()=>{ const c=pk([[Q(2,5),'0.4'],[Q(3,10),'0.3'],[Q(1,2),'0.5']]), w=pk(WHO); return {v:c[0],story:w+' reads the dial of a blimp at '+AT()+': the fans hold its helium '+c[1]+' kilopascals above the outside air.'}; });
S('9·aero3.s_ship','9·aero3','kilopascals','an airship’s gauge',()=>{ const c=pk([[Q(1,4),'0.25'],[Q(2,5),'0.4'],[Q(3,5),'0.6']]), w=pk(WHO); return {v:c[0],story:w+' reads the gas gauge of a small airship at '+AT()+': '+c[1]+' kilopascals above the outside air.'}; });
