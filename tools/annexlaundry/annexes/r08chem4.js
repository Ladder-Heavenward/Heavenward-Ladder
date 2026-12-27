/* 8·chem4 How Do You Count Molecules With a Burette? (lab methods). Techniques: burette, back-count, silver, units, combining-weight,
   bench. Numbers only from the page: 25.00 mL pipette, base at 0.100 mol/L, 20.80 mL; 50.0 mL of acid at 1.00 mol/L, 0.500 mol/L base,
   60.0 mL, two acid for each chalk of 100 g a mole; 10.0 mL samples, silver at 0.100 mol/L, 25.0 mL less 5.0 mL, salt 58.5 g a mole;
   sulfuric acid two ions, 98 g over 2 is 49 g; sodium 23.0 with oxygen 8.0 and chlorine 35.5, a second oxide 35.5 to 32.
   Other strengths, samples and leftovers are said as cases. Phosphoric acid giving three ions is a textbook fact.
   No link: the bench technique has no arithmetic, as the page says. */
//@nl
const W3_r08chem4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* silver: the back count with thiocyanate, the silver added less the spare silver counted */
nl('8·chem4.spare',{cite:'the silver technique',mk:()=>({k:pick([5,8,10,12,15])}),
  say:(p,x,nm)=>'a brine is given '+nm+' mL of silver nitrate, more than its chloride can take, and thiocyanate of the same strength takes '+p.k+' mL to count the spare silver; give the millilitres of silver the chloride took',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=999?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return W3_r08chem4(Q(n-p.k),[['the thiocyanate used is taken as the chloride',p.k],['the silver added is taken as used',n],['the spare silver is added, not taken off',n+p.k]]); },
  ln:(x,p,r)=>qs(x)+' − '+p.k+' = '+r+' mL'});
/* units: the mass of one reacting unit is the molar mass over the ions each molecule gives */
nl('8·chem4.unitmass',{cite:'the units technique',mk:()=>({k:pick([2,3])}),
  say:(p,x,nm)=>'an acid is '+nm+' grams a mole and each molecule gives '+p.k+' hydrogen ions; give the mass of one reacting unit, in grams',
  f:(x,p)=>qpos(x)?(qd(x,Q(p.k)).q<=12&&qd(x,Q(p.k)).p<=999?qd(x,Q(p.k)):null):null,
  w:(x,p)=>W3_r08chem4(qd(x,Q(p.k)),[['the molar mass is multiplied by the ions',qm(x,Q(p.k))],['the molar mass is taken as one unit',x],['one ion too many is counted',qd(x,Q(p.k+1))]]),
  ln:(x,p,r)=>qs(x)+' ÷ '+p.k+' = '+r+' g'});
/* combining-weight: oxygen joined to 35.5 g of chlorine, as a multiple of the combining weight 8 g */
nl('8·chem4.multiple',{cite:'the combining-weight technique',mk:()=>({}),
  say:(p,x,nm)=>'an oxide of chlorine joins 35.5 g of chlorine to '+nm+' g of oxygen, and chlorine’s combining weight is 35.5 g against 8 g of oxygen; give the whole multiple of 8 g it holds',
  f:x=>{ const n=wh(x); return n&&n%8===0&&n<=80?Q(n/8):null; },
  w:x=>{ const n=wh(x); return W3_r08chem4(Q(n/8),[['the oxygen is shared by 16, a whole oxygen atom',n%16===0?n/16:null],['the grams of oxygen are given as the multiple',n],['the oxygen is shared by 4',n/4],['one more than the multiple is given',n/8+1]]); },
  ln:(x,p,r)=>qs(x)+' ÷ 8 = '+r});
sd('8·chem4.counts','8·chem4','volumes, masses and grams of oxygen',()=>pick([pick([20,25,30,40]),pick([98,96,63,90]),pick([8,16,24,32,56])]));
//@st
['millilitres','millimoles','milligrams','millimoles a litre','moles a litre'].forEach(u=>{ if(!SING[u]) SING[u]=u.replace(/^(\w+?)s\b/,'$1'); });
SING['reacting units a litre']='reacting unit a litre';
const V3_r08chem4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* burette: the volume run in times the strength is the millimoles */
T('8·chem4.run','8·chem4','millilitres','millimoles','the burette technique',
  q=>{ const c=pk([['0.100',Q(1,10)],['0.500',Q(1,2)],['1.00',Q(1)],['0.200',Q(1,5)]].filter(c=>{ const v=qm(q.v,c[1]); return nice(v)&&qf(q.v)<=100; })); return c?{t:c[0],c:c[1]}:null; },
  p=>'that is the volume a burette delivered, read before and after at the bottom of the curved surface, of a solution at '+p.t+' moles a litre: find the millimoles it delivered',
  (p,x)=>qm(x,p.c),
  (p,x)=>V3_r08chem4(qm(x,p.c),[[qd(x,p.c),'the volume is divided by the strength'],[qm(x,qm(p.c,Q(10))),'the strength is read ten times too big'],[x,'each millilitre is taken as a millimole']]));
/* burette: millimoles in a pipetted sample over its millilitres is moles a litre, one for one */
T('8·chem4.pipette','8·chem4','millimoles','moles a litre','the burette technique',
  (q,c)=>{ const V=pk([10,20,25,50].filter(V=>{ const v=qd(q.v,Q(V)); return nice(v)&&qf(v)<=20; })); return V?{V}:null; },
  p=>'that is the acid in a sample delivered by a '+p.V+' mL pipette filled to its mark, counted one for one by the base, and millimoles over millilitres are moles a litre: find the acid’s strength, in moles a litre',
  (p,x)=>qd(x,Q(p.V)),
  (p,x)=>V3_r08chem4(qd(x,Q(p.V)),[[qm(x,Q(p.V)),'the millimoles are multiplied by the volume'],[qd(x,Q(p.V*1000)),'the millimoles are taken as moles and the millilitres as litres the wrong way'],[qd(Q(p.V),x),'the volume is divided by the millimoles']]));
/* back-count: the reagent added less the leftover counted is what the sample used */
T('8·chem4.used','8·chem4','millimoles','millimoles','the back-count technique',
  (q,c)=>{ if(qf(q.v)>500) return null; const L=pk([Q(1,2),Q(1),Q(2),Q(3),Q(5),Q(10),Q(20),Q(30)].filter(L=>qf(q.v)-qf(L)>=qf(q.v)/5&&nice(qa(q.v,qn(L))))); return L?{L}:null; },
  p=>'that is the acid added to a sample, more than it can use; once the reaction is done, base counts '+qs(p.L)+' '+(qe(p.L,Q(1))?'millimole':'millimoles')+' of acid left over: find the millimoles the sample used',
  (p,x)=>qa(x,qn(p.L)),
  (p,x)=>V3_r08chem4(qa(x,qn(p.L)),[[x,'the acid added is taken as used'],[p.L,'the leftover is taken as used'],[qa(x,p.L),'the leftover is added, not taken off']]),{par:1});
/* back-count: two acid for each chalk, chalk 100 milligrams a millimole */
T('8·chem4.chalk','8·chem4','millimoles','milligrams','the back-count technique',
  q=>{ const v=qm(q.v,Q(50)); return nice(v)&&qf(v)<=20000?{}:null; },
  ()=>'that is the hydrochloric acid used up by the chalk in a tablet, two acid for each chalk, and chalk is 100 milligrams a millimole: find the chalk, in milligrams',
  (p,x)=>qm(x,Q(50)),
  (p,x)=>V3_r08chem4(qm(x,Q(50)),[[qm(x,Q(100)),'the acid is taken one for one'],[qm(x,Q(200)),'the ratio is turned round, two chalk for each acid'],[qd(x,Q(50)),'the millimoles are divided by 50']]));
/* silver: chloride counted one for one by silver, as table salt of 58.5 milligrams a millimole */
T('8·chem4.salt','8·chem4','millimoles','milligrams','the silver technique',
  q=>{ const v=qm(q.v,Q(117,2)); return nice(v)&&qf(v)<=50000?{}:null; },
  ()=>'that is the silver a brine’s chloride took, one silver for each chloride, and as table salt the chloride is 58.5 milligrams a millimole: find the salt, in milligrams',
  (p,x)=>qm(x,Q(117,2)),
  (p,x)=>V3_r08chem4(qm(x,Q(117,2)),[[qm(x,Q(71,2)),'the chloride’s own 35.5 is used for the salt'],[qm(x,Q(117)),'two chloride are counted for each silver'],[qd(x,Q(117,2)),'the millimoles are divided by 58.5']]));
/* units: a strength in moles a litre to reacting units a litre, times the ions each molecule gives */
T('8·chem4.units','8·chem4','moles a litre','reacting units a litre','the units technique',
  (q,c)=>{ const m=q.sub?([['sulfuric acid',2],['phosphoric acid',3]].find(a=>a[0]===q.sub)):pk([['sulfuric acid',2],['phosphoric acid',3]]); if(!m) return null; const v=qm(q.v,Q(m[1])); return nice(v)&&qf(q.v)<=20?{sub:m[0],k:m[1],dealt:!q.sub}:null; },
  p=>'that is the strength of '+p.sub+', each molecule of which gives '+(p.k===2?'two':'three')+' hydrogen ions: find its reacting units a litre',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>V3_r08chem4(qm(x,Q(p.k)),[[qd(x,Q(p.k)),'the strength is divided by the ions'],[x,'each molecule is taken as one unit'],[qm(x,Q(p.k+1)),'one ion too many is counted']]));
/* units: units a litre times volume equal on both sides closes the titration */
T('8·chem4.close','8·chem4','reacting units a litre','millilitres','the units technique',
  (q,c)=>{ const cs=[[10,Q(1),'1.00'],[25,Q(1),'1.00'],[10,Q(1,2),'0.500'],[20,Q(2),'2.00'],[25,Q(1,10),'0.100']].filter(a=>{ const v=qd(qm(q.v,Q(a[0])),a[1]); return nice(v)&&qf(v)>=1&&qf(v)<=200; }); const c0=pk(cs); return c0?{V:c0[0],u:c0[1],t:c0[2]}:null; },
  p=>'that is the strength of an acid, '+p.V+' mL of which is titrated by sodium hydroxide at '+p.t+' reacting '+(p.t==='1.00'?'unit':'units')+' a litre: find the millilitres of base it takes',
  (p,x)=>qd(qm(x,Q(p.V)),p.u),
  (p,x)=>V3_r08chem4(qd(qm(x,Q(p.V)),p.u),[[qd(qm(p.u,Q(p.V)),x),'the strengths are put the wrong way up'],[qm(qm(x,Q(p.V)),p.u),'the base’s strength multiplies instead of divides'],[qd(qm(x,Q(p.V)),qm(p.u,Q(2))),'the base is taken to give two units a molecule']]));
//@src
S('8·chem4.s_battery','8·chem4','moles a litre','acid in a battery',()=>{ const n=pk([1,2,3,4,5]), w=pk(WHO); return {v:Q(n),sub:'sulfuric acid',story:w+' reads the label on a battery’s acid at '+AT()+': sulfuric acid at '+n+' '+(n===1?'mole':'moles')+' a litre.'}; });
S('8·chem4.s_run','8·chem4','millilitres','a burette run',()=>{ const n=pk([10,20,25,30,40,50,60]), w=pk(WHO); return {v:Q(n),story:w+' runs a solution from a burette at '+AT()+': '+n+' mL by the readings before and after.'}; });
S('8·chem4.s_acid','8·chem4','millimoles','acid added in excess',()=>{ const n=pk([20,25,40,50,100]), w=pk(WHO); return {v:Q(n),story:w+' adds acid to a crushed tablet at '+AT()+', more than enough: '+n+' millimoles.'}; });
