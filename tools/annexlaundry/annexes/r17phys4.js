/* 17·phys4 Why Do Photographers Count in Stops? (light and optics, rung 17). Techniques: filter, stacking, hole, meter, curve, chart, flaw,
   stray-path, non-silver. Numbers only from the page: a filter passing T costs log₂(1/T) stops, darkness log₁₀(1/T), the time ×1/T;
   stacked pass fractions multiply, darknesses add (0.9 + 0.6 = 1.5); f-number = focal length over hole width (200/25 = 8), light as
   1/N², so f/8 to f/16 is two stops; a setting's stop number log₂(N²/t); slide-rule factors 1/16 (December afternoon) and 1/2 (a plate
   half as fast), together 1/32, a thirtieth becoming about a second; film contrast = darkness change over log₁₀ exposure change;
   fog: (F + F)/F is one stop; chromium takes 3 electrons, iron 1. Logs only where exact: fractions that are powers of two or of ten.
   The darkness log₁₀(1/T) is linked through the stacking link's adding of darknesses; on its own it is the stops link's sum in base 10.
   No link: the chart technique's step ratios (0.89, 1.04 …) are read off a measured table, not worked; the stray-path technique
   names paths and cures, no amount; the meter's needle spacing is the same log as the filter link. No new units. */
//@nl
const W3_r17phys4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)&&v>0?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.p>999||q.q>12||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* a link answers only when its input is positive and three distinct slips survive */
const NL_r17phys4=(id,o)=>nl(id,Object.assign({},o,{f:(x,p)=>{ if(!x||!(x.p>0)||!(x.q>=1)) return null; let r=null, w=[]; try{ r=o.f(x,p); }catch(e){ return null; } if(r==null) return null; const R=typeof r==='number'?Q(r):r; if(!R||!(R.p>0)||R.p>999||R.q>12) return null; try{ w=o.w(x,p)||[]; }catch(e){ return null; } return w.length>=3?R:null; }}));
/* the filter links take the whole number n of "one part in n" */
const P2_r17phys4=x=>{ if(!x||x.q!==1) return null; let k=0, d=x.p; while(d>1&&d%2===0){ d/=2; k++; } return d===1&&k>=1?k:null; };
const P10_r17phys4=x=>{ if(!x||x.q!==1) return null; let k=0, d=x.p; while(d>1&&d%10===0){ d/=10; k++; } return d===1&&k>=1?k:null; };
/* filter: a pass fraction 1/2ᵏ costs k stops */
NL_r17phys4('17·phys4.stops',{cite:'the filter technique',mk:()=>({}),
  say:(p,x,nm)=>'a grey filter lets through one part in '+nm+' of the light, the same share of every colour; give how many stops it costs',
  f:x=>{ const k=P2_r17phys4(x); return k&&k<=10?Q(k):null; },
  w:x=>{ const k=P2_r17phys4(x); return W3_r17phys4(Q(k),[['the number one over the share is given, not its log',x.p<=999?x.p:null],['the darkness is given, log to base 10, in tenths',Math.round(3.01*k)],['half the doublings are counted',k%2===0?k/2:null],['one stop too many is counted',k+1],['the doublings are counted from 1 as 0',k-1]]); },
  ln:(x,p,r)=>'log₂ '+qs(x)+' = '+r});
/* stacking: stacked filters' darknesses add, as their pass fractions multiply (0.9 + 0.6 = 1.5) */
NL_r17phys4('17·phys4.darkadd',{cite:'the stacking technique',mk:()=>pick([{d:Q(3,10),s:'0.3'},{d:Q(3,5),s:'0.6'},{d:Q(9,10),s:'0.9'}]),
  say:(p,x,nm)=>'a grey filter of darkness '+nm+' is stacked on one of darkness '+p.s+'; give the darkness of the stack',
  f:(x,p)=>qpos(x)&&[1,2,5,10].includes(x.q)&&qlt(x,Q(6))?qa(x,p.d):null,
  w:(x,p)=>W3_r17phys4(qa(x,p.d),[['the darknesses are multiplied, as the pass fractions are',qm(x,p.d)],['the thinner filter’s darkness is taken off',qlt(p.d,x)?qsub(x,p.d):qsub(p.d,x)],['only the darker filter is counted',qlt(p.d,x)?x:p.d],['the darknesses are averaged',qd(qa(x,p.d),Q(2))]]),
  ln:(x,p,r)=>qs(x)+' + '+p.s+' = '+r});
/* hole: a setting's stop number log₂(N²/t), N a whole stop of two and t one over a power of two */
NL_r17phys4('17·phys4.stopnum',{cite:'the hole technique',mk:()=>({j:pick([3,4,5,6,7,8])}),
  say:(p,x,nm)=>'a camera is set at f/'+nm+' with a time of 1/'+Math.pow(2,p.j)+' s; give the setting’s stop number, log₂ of the f-number squared over the time',
  f:(x,p)=>{ const N=wh(x); return N&&[2,4,8,16,32].includes(N)?Q(2*Math.log2(N)+p.j):null; },
  w:(x,p)=>{ const a=Math.log2(wh(x)); return W3_r17phys4(Q(2*a+p.j),[['the f-number is not squared',a+p.j],['the time is multiplied, not divided',2*a-p.j>0?2*a-p.j:null],['the f-number is taken, not its log',wh(x)+p.j],['the time’s log is left out',2*a]]); },
  ln:(x,p,r)=>'log₂ ('+qs(x)+'² × '+Math.pow(2,p.j)+') = '+(2*Math.log2(wh(x)))+' + '+p.j+' = '+r});
/* curve: a film of contrast c across a tenfold power of exposure gains c × the log in darkness */
NL_r17phys4('17·phys4.curve',{cite:'the curve technique',mk:()=>pick([{c:Q(1,2),s:'0.5'},{c:Q(3,4),s:'0.75'},{c:Q(1),s:'1'},{c:Q(3,2),s:'1.5'},{c:Q(2),s:'2'}]),
  say:(p,x,nm)=>'a film’s straight part has contrast '+p.s+'; across it one part of a scene gets '+nm+' times the exposure of another; give the difference in their darkness',
  f:(x,p)=>{ const n=wh(x); if(!n) return null; let k=0, d=n; while(d>1&&d%10===0){ d/=10; k++; } return d===1&&k>=1&&k<=4?qm(p.c,Q(k)):null; },
  w:(x,p)=>{ const n=wh(x); let k=Math.round(Math.log10(n)); return W3_r17phys4(qm(p.c,Q(k)),[['the contrast is left out',Q(k)],['the contrast is divided, not multiplied',qd(Q(k),p.c)],['the exposure ratio is used, not its log',n<=100?qm(p.c,Q(n)):null],['the log is taken to base 2, as stops',k===1?qm(p.c,Q(10,3)):null],['one tenfold too many is counted',qm(p.c,Q(k+1))]]); },
  ln:(x,p,r)=>p.s+' × log₁₀ '+qs(x)+' = '+p.s+' × '+Math.round(Math.log10(wh(x)))+' = '+r});
/* flaw: a fixed extra exposure F on a part that had E lifts it log₂((E + F)/E) stops; exact when the sum is a power of two times E */
NL_r17phys4('17·phys4.fog',{cite:'the flaw technique',mk:()=>({}),
  say:(p,x,nm)=>'stray light adds '+nm+' units of exposure to every point of a film; a shadow had 1 unit of its own; give how many stops the shadow is lifted',
  f:x=>{ const n=wh(x); if(!n) return null; const k=Math.log2(n+1); return Number.isInteger(k)&&k>=1&&k<=8?Q(k):null; },
  w:x=>{ const n=wh(x), k=Math.log2(n+1); return W3_r17phys4(Q(k),[['the extra exposure is taken as the stops',n],['the shadow’s own unit is left out of the sum',Number.isInteger(Math.log2(n))&&n>1?Math.log2(n):null],['fog is taken to add darkness alike everywhere, lifting nothing',null],['the stops are taken as the new exposure, not its log',n+1],['the log is taken to base 10, as darkness',(n+1)%10===0?Math.log10(n+1):null],['one stop is taken for any fog',k===1?null:1],['half a stop is taken for each doubling',Q(k,2)]]); },
  ln:(x,p,r)=>'log₂ ((1 + '+qs(x)+') ÷ 1) = log₂ '+(wh(x)+1)+' = '+r});
sd('17·phys4.shares','17·phys4','pass fractions',()=>pick([Q(1,2),Q(1,4),Q(1,8),Q(1,16),Q(1,10),Q(1,100),Q(1,1000)]));
sd('17·phys4.amounts','17·phys4','shares, f-numbers and ratios',()=>pick([pick([2,4,8,16,32,64,10,100,1000]),pick([Q(3,10),Q(3,5),Q(9,10),Q(3,2),Q(2),Q(3)]),pick([2,4,8,16]),pick([10,100,1000]),pick([1,3,7,15,31])]));
//@st
const B_r17phys4=BigInt, PR_r17phys4=[['giga',9],['mega',6],['kilo',3],['',0],['milli',-3],['micro',-6],['nano',-9],['pico',-12]], BS_r17phys4={watts:[-9,9],volts:[-9,9],amps:[-9,9],newtons:[-6,9],pascals:[-3,9],hertz:[0,9],ohms:[-3,9],metres:[-9,3],grams:[-6,3],seconds:[-9,0],litres:[-3,0]};
/* an amount the walk can show: joules raw (whole, at most 99,999, four figures), an SI unit 1.0 to 999.9 with a front part, any other unit nice() */
const S4_r17phys4=n=>{ let s=String(n).replace(/0+$/,''); return s.length<=4; };
const OK_r17phys4=(v,u)=>{ if(!v||!(v.p>0)||!(v.q>=1)||!Number.isFinite(v.p)||!Number.isFinite(v.q)) return false; if(u==='joules') return v.q===1&&v.p<=99999&&S4_r17phys4(v.p);
  const m=/^([a-z-]+)/.exec(String(u)); let P=null; if(m) for(const [w,e] of PR_r17phys4){ if(!m[1].startsWith(w)) continue; const b=m[1].slice(w.length); if(BS_r17phys4[b]){ P={e,b}; break; } }
  if(!P) return v.q<=12&&v.p<=60000&&(v.q>1||S4_r17phys4(v.p)); const [lo,hi]=BS_r17phys4[P.b]; for(const E of [9,6,3,0,-3,-6,-9]){ if(E<lo||E>hi) continue; const k=P.e-E+1; let n=B_r17phys4(Math.round(v.p)), d=B_r17phys4(v.q); if(k>=0) n*=B_r17phys4(10)**B_r17phys4(k); else d*=B_r17phys4(10)**B_r17phys4(-k); if(n%d!==B_r17phys4(0)) continue; const t=n/d; if(t>=B_r17phys4(10)&&t<B_r17phys4(10000)) return true; } return false; };
const V_r17phys4=(r,c,u)=>{ const o=[]; for(const [v,why] of c){ if(!OK_r17phys4(v,u)||(r&&qe(v,r))||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
const PK_r17phys4=(cs,F,W,u,q)=>{ if(!q||!q.v||!(q.v.p>0)||!(q.v.q>=1)) return null; const ok=cs.filter(p=>{ try{ return OK_r17phys4(F(p,q.v),u)&&W(p,q.v).length>=3; }catch(e){ return false; } }); return ok.length?pk(ok):null; };
const sub_r17phys4=(a,b)=>qa(a,qn(b)), F_r17phys4=a=>a.p/a.q;
/* filter: a filter's pass fraction to the exposure time with it on, the meter's time × 1/T */
const F_r17phys4_filt=(p,x)=>qd(p.t,x),
  W_r17phys4_filt=(p,x)=>V_r17phys4(qd(p.t,x),[[qm(p.t,x),'the time is multiplied by the share'],[qm(p.t,Q(P2L_r17phys4(x)||1)),'the time is multiplied by the stops'],[qd(p.t,qm(x,Q(2))),'one stop too few is made up'],[qm(qd(p.t,x),qd(p.t,x)),'the factor is squared, as for an f-number']],'seconds');
const P2L_r17phys4=T=>{ if(T.p!==1) return null; let k=0, d=T.q; while(d>1&&d%2===0){ d/=2; k++; } return d===1&&k>=1?k:null; };
T('17·phys4.filter','17·phys4','share of the light let through','seconds','the filter technique',
  (q,c)=>q.v.p<q.v.q&&q.v.q<=1000?PK_r17phys4([[1,1000],[1,500],[1,250],[1,125],[1,60],[1,8],[1,4]].map(([a,b])=>({t:Q(a,b),s:'1/'+b})),F_r17phys4_filt,W_r17phys4_filt,'seconds',q):null,
  p=>'that is the share of the light a grey filter passes, the same share of every colour; without it a meter asks for '+p.s+' of a second, and the time must be multiplied by one over the share: find the time with the filter on, in seconds',
  F_r17phys4_filt,W_r17phys4_filt);
/* stacking: a share let through to the share through a second filter on top, the shares multiplying */
const F_r17phys4_stack=(p,x)=>qm(x,p.T),
  W_r17phys4_stack=(p,x)=>V_r17phys4(qm(x,p.T),[[qa(x,p.T),'the shares are added'],[qd(x,p.T),'the share is divided by the second'],[p.T,'only the second filter is counted'],[qm(x,qm(p.T,p.T)),'the second filter is counted twice']].filter(z=>qlt_r17phys4(z[0],Q(1))),'share of the light let through');
const qlt_r17phys4=(a,b)=>a.p*b.q<b.p*a.q;
T('17·phys4.stack','17·phys4','share of the light let through','share of the light let through','the stacking technique',
  (q,c)=>qlt_r17phys4(q.v,Q(1))?PK_r17phys4([Q(1,2),Q(1,4),Q(1,8),Q(1,10)].map(T=>({T})),F_r17phys4_stack,W_r17phys4_stack,'share of the light let through',q):null,
  p=>'that is the share of the light a first filter lets through; a second filter that passes '+qs(p.T)+' is stacked on it, and it passes its own share of what is left: find the share the stack lets through',
  F_r17phys4_stack,W_r17phys4_stack);
/* hole: a time at f/N to the time at f/2N (×4) or f/(N/2) (÷4), light going as 1/N² */
const F_r17phys4_hole=(p,x)=>p.up?qm(x,Q(4)):qd(x,Q(4)),
  W_r17phys4_hole=(p,x)=>V_r17phys4(F_r17phys4_hole(p,x),[[p.up?qm(x,Q(2)):qd(x,Q(2)),'the light is taken to go as one over the f-number, one stop'],[p.up?qd(x,Q(4)):qm(x,Q(4)),'the time is changed the wrong way'],[p.up?qm(x,Q(16)):qd(x,Q(16)),'the f-number is squared twice'],[x,'the f-number is taken to leave the exposure alone']],'seconds');
T('17·phys4.hole','17·phys4','seconds','seconds','the hole technique',
  (q,c)=>qf(q.v)<=8?PK_r17phys4([{N:8,M:16,up:1},{N:16,M:8,up:0},{N:4,M:8,up:1},{N:11,M:22,up:1},{N:8,M:4,up:0}],F_r17phys4_hole,W_r17phys4_hole,'seconds',q):null,
  p=>'that is the right exposure time with a lens set at f/'+p.N+'; the hole is set to f/'+p.M+' instead, and the light on the film goes as one over the f-number squared: find the time for the same exposure, in seconds',
  F_r17phys4_hole,W_r17phys4_hole);
/* meter: a time judged for June noon to the time for a duller light or slower plate, the factors multiplying as stops add */
const F_r17phys4_day=(p,x)=>qm(x,Q(p.f)),
  W_r17phys4_day=(p,x)=>V_r17phys4(qm(x,Q(p.f)),[[qm(x,Q(p.s)),'the stops are taken as the factor'],[qd(x,Q(p.f)),'the time is cut, not lengthened, for less light'],[qa(x,Q(p.f)),'the factor is added to the time'],[p.f===32?qm(x,Q(18)):qm(x,Q(2*p.f)),p.f===32?'the two factors are added, 16 + 2, not multiplied':'a stop too many is counted']],'seconds');
T('17·phys4.daylight','17·phys4','seconds','seconds','the meter technique',
  (q,c)=>qf(q.v)<=1?PK_r17phys4([{f:16,s:4,w:'a December mid afternoon, a sixteenth of the light'},{f:2,s:1,w:'a plate half as fast'},{f:32,s:5,w:'a December mid afternoon, a sixteenth of the light, on a plate half as fast'}],F_r17phys4_day,W_r17phys4_day,'seconds',q):null,
  p=>'that is the time a daylight slide rule gives for June noon; the picture is taken instead in '+p.w+', '+p.s+' stop'+(p.s===1?'':'s')+' on the log scales: find the time it asks for, in seconds',
  F_r17phys4_day,W_r17phys4_day);
/* non-silver: atoms that change their charge to electrons moved, iron +3 to +2 takes 1, chromium +6 to +3 takes 3 */
const F_r17phys4_ion=(p,x)=>qm(x,Q(p.e)),
  W_r17phys4_ion=(p,x)=>V_r17phys4(qm(x,Q(p.e)),[[qm(x,Q(p.e===3?6:3)),p.e===3?'the charge at the start, +6, is taken as the electrons':'the iron’s charge, +3, is taken as the electrons'],[x,p.e===3?'one electron is taken for each atom':'the atoms are counted, so nothing to multiply'],[qm(x,Q(p.e===3?2:2)),p.e===3?'two electrons are taken, as for iron from +3 to +1':'two electrons are taken, iron going to 0 by halves'],[qd(x,Q(3)),'the atoms are shared out three to an electron']].filter((z,i)=>!(p.e===1&&i===1)),'electrons');
T('17·phys4.ion','17·phys4','atoms','electrons','the non-silver technique',
  (q,c)=>q.v.q===1&&q.v.p<=20000?PK_r17phys4([{e:1,s:'iron atoms in a blueprint’s salt, each going from +3 to +2 where light falls'},{e:3,s:'chromium atoms of a dichromate in lit gelatin, each going from +6 to +3'}],F_r17phys4_ion,W_r17phys4_ion,'electrons',q):null,
  p=>'take those as '+p.s+': find how many electrons they take',
  F_r17phys4_ion,W_r17phys4_ion);
//@src
S('17·phys4.s_meter','17·phys4','seconds','a meter’s time',()=>{ const n=pk([[1,125],[1,250],[1,500],[1,1000],[1,8],[1,4]]), w=pk(WHO); return {v:Q(n[0],n[1]),story:w+' points a light meter at a waterfall at '+AT()+': it asks for 1/'+n[1]+' of a second.'}; });
S('17·phys4.s_filter','17·phys4','share of the light let through','a grey filter',()=>{ const n=pk([2,4,8,10]), w=pk(WHO); return {v:Q(1,n),story:w+' holds a grey filter to a meter at '+AT()+': it passes 1/'+n+' of the light.'}; });
