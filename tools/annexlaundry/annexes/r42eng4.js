/* 42·eng4 How Many Messages Fit on One Line? (engineering, rung 42). Techniques: time-slot, band, few-paths, shared-by-chance.
   Numbers from the page: a line of 1,536 thousand bits a second, a call of 64 thousand, 24 slots, slot k belongs to call k mod 24
   (29 mod 24 = 5); a band from 60 to 108 thousand waves a second, 48 wide, 4 a voice: 12 voices, a wider guard of 5: 9; 100 phones,
   10 lines; busy one twentieth of the time, 5 on average; ρ/(1 − ρ): 0.8 gives 4, 0.95 gives 19. Other line rates and bands are cases.
   Stations: time-slot (calls to kilobits a second) and band (kilohertz to calls), each walked back. New unit: calls, the telephone
   calls a line carries at once; no unit in the web counts them (lines there are lines of text), and both stations' back walks lead out.
   No link: the few-paths technique reads its budget off the cut, the number of lines that cross it, with nothing to compute. */
//@nl
const W_r42eng4=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
/* time-slot: slots counted on across frames; slot k belongs to call k mod n */
nl('42·eng4.slot',{cite:'the time-slot technique',mk:()=>({n:pick([24,24,32,12])}),
  say:(p,x,nm)=>'a line is cut into frames of '+p.n+' slots, calls numbered 0 to '+(p.n-1)+', and the slots are counted on across frames from 0; give the call that owns slot '+nm,
  f:(x,p)=>{ const k=wh(x); return k&&k>p.n&&k%p.n!==0&&k<=9999?Q(k%p.n):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r42eng4(Q(k%p.n),[['the frame is given, not the call',Math.floor(k/p.n)],['one frame only is taken off',k-p.n>=p.n?k-p.n:null],['the slots are counted from 1',k%p.n+1===p.n?null:k%p.n+1],['the slot is counted back from the end of the frame',p.n-k%p.n]]):[]; },
  ln:(x,p,r)=>qs(x)+' mod '+p.n+' = '+r});
/* shared-by-chance: n phones each busy a share s of the time are on average n · s busy at once */
nl('42·eng4.busy',{cite:'the shared-by-chance technique',mk:()=>({s:pick([Q(1,20),Q(1,10),Q(1,5),Q(1,4)])}),
  say:(p,x,nm)=>'an office has '+nm+' telephones, each in use '+qs(p.s)+' of the time, each by its own chance; give how many are in use at once on average',
  f:(x,p)=>{ const n=wh(x); if(!n||n<4) return null; const r=qm(x,p.s); return r.q<=4?r:null; },
  w:(x,p)=>W_r42eng4(qm(x,p.s),[['every telephone is taken as in use at once',x],['the share’s bottom number is taken as the count',qi(p.s)],['the telephones not in use are counted',qm(x,qa(Q(1),qn(p.s)))]]),
  ln:(x,p,r)=>qs(x)+' · '+qs(p.s)+' = '+r});
/* shared-by-chance: an exit busy a share ρ of the time holds on average ρ/(1 − ρ) packets */
nl('42·eng4.wait',{cite:'the shared-by-chance technique',mk:()=>({}),
  say:(p,x,nm)=>'packets waiting for one exit form a line at one window, and the exit is busy '+nm+' of the time, arrivals over what it can serve; give the packets waiting or being served on average',
  f:x=>qpos(x)&&x.p<x.q?qd(x,qa(Q(1),qn(x))):null,
  w:x=>{ const r=qd(x,qa(Q(1),qn(x))); return W_r42eng4(r,[['the one over one less ρ is taken, leaving out the ρ on top',qi(qa(Q(1),qn(x)))],['the busy share is taken as the count',x],['the share is turned upside down',qd(qa(Q(1),qn(x)),x)]]); },
  ln:(x,p,r)=>qs(x)+' ÷ (1 − '+qs(x)+') = '+r});
sd('42·eng4.counts','42·eng4','slots, telephones and busy shares',()=>pick([pick([29,50,77,100,130]),pick([20,40,100,200]),pick([Q(4,5),Q(1,2),Q(2,3),Q(3,4),Q(5,6)])]));
//@st
SING['calls']='call';
const V_r42eng4=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!v||!(v.p>0)||!(v.q>=1)||!nice(v)||qe(v,r)||o.some(z=>qe(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
/* time-slot: the calls a line must carry to its kilobits a second, one slot of 64 a call in every frame (walked back: line to calls) */
T('42·eng4.slots','42·eng4','calls','kilobits a second','the time-slot technique',
  q=>q.v.q===1&&q.v.p>=2&&q.v.p<=900?{}:null,
  ()=>'those are the telephone calls a line must carry at once, its time cut into repeating frames with one slot for each call in every frame, and a call needs 64 kilobits a second: find what the line must carry, in kilobits a second',
  (p,x)=>qm(x,Q(64)),
  (p,x)=>V_r42eng4(qm(x,Q(64)),[[qm(x,Q(8)),'the 64 thousand bits are taken as 8 thousand bytes'],[qm(x,Q(128)),'each call is given two slots, one for each way'],[qa(x,Q(64)),'the call’s need is added once, not for every slot']]));
/* band: kilohertz of a line's band to calls side by side, w kilohertz a voice with its guard room (4, or 5 with a wider guard) */
T('42·eng4.band','42·eng4','kilohertz','calls','the band technique',
  q=>{ const w=pk([4,5].filter(w=>{ const v=qd(q.v,Q(w)); return v.q===1&&v.p>=2&&v.p<=999; })); return w?{w}:null; },
  p=>'that is the width of the band a cable carries, shared side by side, each voice on its own carrier with a band '+p.w+' kilohertz wide counting its guard room'+(p.w===5?', a wider guard than usual':'')+': find how many calls fit',
  (p,x)=>qd(x,Q(p.w)),
  (p,x)=>V_r42eng4(qd(x,Q(p.w)),[[qm(x,Q(p.w)),'the band is multiplied by a voice’s width'],[qd(x,Q(p.w===4?5:4)),'the other guard is used'],[qd(x,Q(2*p.w)),'each voice is given guard room again on both sides']]));
//@src
S('42·eng4.s_line','42·eng4','kilobits a second','a line between two buildings',()=>{ const n=pk([1536,2048,768,512,384,1024]), w=pk(WHO); return {v:Q(n),story:w+' reads the sheet for a line joining two buildings at '+AT()+': it carries '+n.toLocaleString('en-US')+' kilobits a second.'}; });
S('42·eng4.s_band','42·eng4','kilohertz','the band of a cable',()=>{ const [a,b]=pk([[60,108],[12,60],[60,300],[312,552],[8,48]]), w=pk(WHO); return {v:Q(b-a),story:w+' tests a long cable at '+AT()+': it carries signals from '+a+' to '+b+' kilohertz, a band '+(b-a)+' kilohertz wide.'}; });
