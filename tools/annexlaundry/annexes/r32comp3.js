/* 32·comp3 How Is a Learning Network Built and Fed? (computing, rung 32). Techniques: gated-memory, squeeze, make-from-noise,
   batch-centring, merge-pairs, discount-and-share, log-chance, hidden-word, window-budget, three-value.
   Numbers from the page: the slope along the cell is the product of the keep gates; 64 · 64 · 3 = 12,288 squeezed to 64; the best judge
   D* = a/(a + b); 2, 4, 6, 8 have average 5 and spread 5; a pair's count is the sum of the counts of the words holding it; the list
   starts from the 256 values of a byte and each merge adds one piece; discount d = 0.75 off every count seen, freed share d · kinds over the count;
   a log of a product is a sum of logs; about 15 pieces in 100 hidden; window 8000 less 500, 100 and 1000 for the answer, over 700 a
   section, rounded down; 3⁵ = 243 ≤ 256, five weights to a byte, 1.6 bits a weight against 16; English about four letters a piece.
   Gates, sizes, counts and windows other than the page's are cases, said as cases.
   Stations: the window-budget technique's four letters a piece (characters to pieces of text, a new unit: the live 'tokens' are
   coins of a game, not pieces of text) and its share of a window of 8000 (pieces of text to percent, the new unit's way out), and the three-value technique's sixteen bits to 1.6 (bits to bits).
   No link: the chances held as logs in the page's examples are natural logs, not exact; the hidden-word technique's shuffled chain
   is a rule about orders, not an amount (its fifteen in a hundred is linked). */
//@nl
const W_r32comp3=(r,c)=>{ const o=[]; for(const [why,v] of c){ const q=v==null?null:typeof v==='number'?(Number.isInteger(v)?Q(v):null):v; if(!q||!(q.p>0)||!(q.q>=1)||q.q>12||q.p>999||(r&&qe(q,r))||o.some(z=>qe(z[1],q))) continue; o.push([why,q]); } return o.slice(0,3); };
const G_r32comp3=v=>v&&v.p>0&&v.q>=1&&v.q<=12&&v.p<=999?v:null;
const PW_r32comp3=(f,k)=>{ let v=Q(1); for(let i=0;i<k;i++) v=qm(v,f); return v; };
/* gated-memory: the slope carried back k steps along the cell is the product of the keep gates */
nl('32·comp3.gate',{cite:'the gated-memory technique',mk:()=>({f:pick([Q(1,2),Q(2,3),Q(1,3)])}),
  say:(p,x,nm)=>'a gated memory’s keep gate stays at '+qs(p.f)+' at every step; give the share of the slope carried back '+nm+' steps along the cell',
  f:(x,p)=>{ const k=wh(x); return k&&k>=1&&k<=6?G_r32comp3(PW_r32comp3(p.f,k)):null; },
  w:(x,p)=>{ const k=wh(x); return k?W_r32comp3(PW_r32comp3(p.f,k),[['the gate is multiplied by the steps, not raised to them',qm(p.f,Q(k))],['only one step’s gate is counted',p.f],['one gate too few is multiplied',k>1?PW_r32comp3(p.f,k-1):null],['the gate’s complement is carried',PW_r32comp3(qsub(Q(1),p.f),k)]]):[]; },
  ln:(x,p,r)=>'('+qs(p.f)+') to the power '+qs(x)+' = '+r});
/* squeeze: a photo of n by n dots in three colours through a code of c numbers is squeezed n·n·3/c times */
nl('32·comp3.squeeze',{cite:'the squeeze technique',mk:()=>({c:pick([64,48,32,16,12,24])}),
  say:(p,x,nm)=>'a squeezer takes photos of '+nm+' by '+nm+' dots in three colours down to a code of '+p.c+' numbers; give how many times it squeezes them',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n<=128?G_r32comp3(Q(3*n*n,p.c)):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32comp3(Q(3*n*n,p.c),[['the three colours are left out',Q(n*n,p.c)],['the side is not squared',Q(3*n,p.c)],['the code is divided by the photo',Q(p.c,3*n*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+qs(x)+' · 3 ÷ '+p.c+' = '+r});
/* make-from-noise: the best judge at one picture is D* = a/(a + b), a the real density and b the made */
nl('32·comp3.judge',{cite:'the make-from-noise technique',mk:()=>({b:pick([Q(1),Q(2),Q(3),Q(1,2),Q(1,3)])}),
  say:(p,x,nm)=>'at one picture the real density is '+nm+' and the maker’s density is '+qs(p.b)+'; give the best judge’s chance that the picture is real',
  f:(x,p)=>x.p>0?G_r32comp3(qd(x,qa(x,p.b))):null,
  w:(x,p)=>W_r32comp3(qd(x,qa(x,p.b)),[['the made density is put on top',qd(p.b,qa(x,p.b))],['the real density is divided by the made',qd(x,p.b)],['the judge is taken to say a half whatever the densities',Q(1,2)]]),
  ln:(x,p,r)=>qs(x)+' ÷ ('+qs(x)+' + '+qs(p.b)+') = '+r});
/* batch-centring: outputs x, 2x, 3x, 4x over a batch have average 5x/2 and spread 5x²/4 */
nl('32·comp3.spread',{cite:'the batch-centring technique',mk:()=>({}),
  say:(p,x,nm)=>'over a batch of four, one unit gives '+nm+', twice that, three times and four times that; give the spread of its outputs over the batch, the average squared gap from their average',
  f:x=>x.p>0?G_r32comp3(qm(Q(5,4),qm(x,x))):null,
  w:x=>W_r32comp3(qm(Q(5,4),qm(x,x)),[['the squared gaps are added but not averaged',qm(Q(5),qm(x,x))],['the squared gaps are divided by three',qm(Q(5,3),qm(x,x))],['the gaps are not squared',x],['the average is given, not the spread',qm(Q(5,2),x)]]),
  ln:(x,p,r)=>'gaps ±'+qs(qm(Q(3,2),x))+', ±'+qs(qm(Q(1,2),x))+': (2 · '+qs(qm(Q(9,4),qm(x,x)))+' + 2 · '+qs(qm(Q(1,4),qm(x,x)))+') ÷ 4 = '+r});
/* merge-pairs: a pair's count is the sum, over the words holding it, of the word's count times its times in the word */
nl('32·comp3.pair',{cite:'the merge-pairs technique',mk:()=>({c:pick([1,2,3,4,5,6,8,10])}),
  say:(p,x,nm)=>'a tiny sample has “fastest” '+nm+' times and “biggest” '+p.c+' times; give the count of the neighbouring pair “s t”',
  f:(x,p)=>{ const a=wh(x); return a&&a>=1&&a<=400?Q(2*a+p.c):null; },
  w:(x,p)=>{ const a=wh(x); return a?W_r32comp3(Q(2*a+p.c),[['the pair is counted once in each word',a+p.c],['the kinds of word holding it are counted',2],['the pair is counted twice in both words',2*a+2*p.c],['only the first word is counted',2*a]]):[]; },
  ln:(x,p,r)=>'2 · '+qs(x)+' + 1 · '+p.c+' = '+r});
/* merge-pairs: a list started from the 256 values of a byte grows by one piece a merge */
nl('32·comp3.list',{cite:'the merge-pairs technique',mk:()=>({}),
  say:(p,x,nm)=>'a list of pieces starts from the 256 values of a byte and then makes '+nm+' merges; give the size of the list',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=700?Q(256+n):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp3(Q(256+n),[['the starting bytes are forgotten',n],['each merge is taken to add two pieces',256+2*n],['the 256 is taken as the bits of a byte, 8',8+n]]):[]; },
  ln:(x,p,r)=>'256 + '+qs(x)+' = '+r});
/* discount-and-share: the chance freed after a word is d times the kinds seen after it over its count */
nl('32·comp3.freed',{cite:'the discount-and-share technique',mk:()=>({k:pick([1,2,3,4,6,8])}),
  say:(p,x,nm)=>'a word is followed '+nm+' times in the text, by '+p.k+' different words, and every count seen is discounted by 3/4; give the share of chance freed for all next words',
  f:(x,p)=>{ const c=wh(x); return c&&c>=p.k&&c<=300?G_r32comp3(Q(3*p.k,4*c)):null; },
  w:(x,p)=>{ const c=wh(x); return c?W_r32comp3(Q(3*p.k,4*c),[['the discount times the kinds is not divided by the count',Q(3*p.k,4)],['the kinds are left out',Q(3,4*c)],['the discount is left out',Q(p.k,c)]]):[]; },
  ln:(x,p,r)=>'3/4 · '+p.k+' ÷ '+qs(x)+' = '+r});
/* discount-and-share: a fixed discount d = 3/4 is taken from every count seen after a word */
nl('32·comp3.disc',{cite:'the discount-and-share technique',mk:()=>({}),
  say:(p,x,nm)=>'one pair of words is seen '+nm+' times in the text, and every count seen after a word is discounted by 3/4 before chance is shared; give the pair’s count after the discount',
  f:x=>{ const a=wh(x); return a&&a>=1&&a<=900?Q(4*a-3,4):null; },
  w:x=>{ const a=wh(x); return a?W_r32comp3(Q(4*a-3,4),[['the discount is added, not taken off',Q(4*a+3,4)],['the discount is taken as a share, three quarters of the count kept',Q(3*a,4)],['the discount is taken as a share, a quarter of the count kept',Q(a,4)],['one whole count is taken off',a-1]]):[]; },
  ln:(x,p,r)=>qs(x)+' − 3/4 = '+r});
/* log-chance: held as logs, a product is a sum, so n pieces each of chance 1/2ᵏ give minus log₂ of nk */
nl('32·comp3.logs',{cite:'the log-chance technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a model scores an answer of '+nm+' pieces, each with chance 1/'+Math.pow(2,p.k)+'; holding the chances as logs to base 2, give minus the log of the whole answer’s chance',
  f:(x,p)=>{ const n=wh(x); return n&&n>=2&&n*p.k<=999?Q(n*p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n?W_r32comp3(Q(n*p.k),[['only one piece is counted',p.k],['the logs of the chances are taken as the chances themselves, 1/'+Math.pow(2,p.k)+' each',Q(n,Math.pow(2,p.k))],['the count and the log are added',n+p.k]]):[]; },
  ln:(x,p,r)=>qs(x)+' · '+p.k+' = '+r});
/* hidden-word: about 15 pieces in 100 are hidden */
nl('32·comp3.hide',{cite:'the hidden-word technique',mk:()=>({}),
  say:(p,x,nm)=>'a deep model is trained on a passage of '+nm+' pieces, hiding about 15 pieces in 100 and guessing each from both sides; give how many pieces it hides',
  f:x=>{ const n=wh(x); return n&&n>=20&&n<=6000?G_r32comp3(Q(3*n,20)):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp3(Q(3*n,20),[['the pieces left showing are given',Q(17*n,20)],['the passage is divided by 15',Q(n,15)],['15 are hidden whatever the length',15]]):[]; },
  ln:(x,p,r)=>qs(x)+' × 15/100 = '+r});
/* window-budget: sections that fit = (window − instructions − question − answer room) ÷ section size, rounded down */
nl('32·comp3.fit',{cite:'the window-budget technique',mk:()=>pick([{W:8000,i:500,q:100,a:1000},{W:4000,i:300,q:200,a:500},{W:16000,i:1000,q:100,a:900},{W:8000,i:400,q:100,a:500}]),
  say:(p,x,nm)=>'a model reads at most '+p.W.toLocaleString('en-US')+' pieces at once; the instructions take '+p.i+', the question '+p.q+', and the answer needs room for '+p.a+'; give how many whole sections of '+nm+' pieces each fit',
  f:(x,p)=>{ const s=wh(x); if(!s||s<10||s>p.W) return null; const n=Math.floor((p.W-p.i-p.q-p.a)/s); return n>=1&&n<=999?Q(n):null; },
  w:(x,p)=>{ const s=wh(x); if(!s) return []; const n=Math.floor((p.W-p.i-p.q-p.a)/s); return W_r32comp3(Q(n),[['nothing is set aside before the sections',Math.floor(p.W/s)],['no room is kept for the answer',Math.floor((p.W-p.i-p.q)/s)],['a part section is counted as a whole one',Math.ceil((p.W-p.i-p.q-p.a)/s)],['the question is forgotten',Math.floor((p.W-p.i-p.a)/s)]]); },
  ln:(x,p,r)=>'('+p.W+' − '+p.i+' − '+p.q+' − '+p.a+') ÷ '+qs(x)+', rounded down = '+r});
/* three-value: 3⁵ = 243 ≤ 256, so five three-value weights pack into a byte */
nl('32·comp3.pack',{cite:'the three-value technique',mk:()=>({}),
  say:(p,x,nm)=>'a grid of '+nm+' weights is rounded to −1, 0 or 1 and packed five to a byte, since 3⁵ = 243 is no more than 256; give the bytes it takes',
  f:x=>{ const n=wh(x); return n&&n>=5&&n%5===0&&n<=4995?Q(n/5):null; },
  w:x=>{ const n=wh(x); return n?W_r32comp3(Q(n/5),[['each weight is given a whole byte',n],['each weight is given two bits',Q(n,4)],['each weight keeps its sixteen bits',2*n],['eight weights are packed to a byte, as if each were one bit',Q(n,8)]]):[]; },
  ln:(x,p,r)=>qs(x)+' ÷ 5 = '+r});
sd('32·comp3.counts','32·comp3','counts of pieces, steps and weights',()=>pick([pick([1,2,3,4,5,6]),pick([8,10,12,16,20,40,60,100]),pick([2000,4000,8000,16000]),pick([Q(1,2),Q(2),Q(3),1])]));
//@st
const ok_r32comp3=v=>{ if(!v||!(v.p>0)||!(v.q>=1)) return false; let f=v.p/v.q; if(!isFinite(f)||f>99999) return false; while(f>=999.95) f/=1000; while(f<1) f*=1000; return Math.abs(Math.round(f*10)-f*10)<1e-6; };
const EQ_r32comp3=(a,b)=>a.p*b.q===b.p*a.q;
const V_r32comp3=(r,c)=>{ const o=[]; for(const [v,why] of c){ if(!ok_r32comp3(v)||!nice(v)||EQ_r32comp3(v,r)||o.some(z=>EQ_r32comp3(z[0],v))) continue; o.push([v,why]); } return o.slice(0,3); };
SING['pieces of text']='piece of text';
/* window-budget: characters of English to pieces of text, about four letters a piece */
const WP_r32comp3=(p,x)=>V_r32comp3(qd(x,Q(4)),[[x,'each character is taken as a piece'],[qm(x,Q(4)),'the characters are multiplied by four, not divided'],[qd(x,Q(5)),'a piece is taken as a word of five letters'],[qd(x,Q(8)),'a piece is taken as a byte of eight bits']]);
T('32·comp3.pieces','32·comp3','characters','pieces of text','the window-budget technique',
  q=>{ const r=qd(q.v,Q(4)); return q.v.q===1&&q.v.p%4===0&&q.v.p>=40&&q.v.p<=60000&&ok_r32comp3(r)&&WP_r32comp3({},q.v).length===3?{}:null; },
  ()=>'those characters are English text to go into a model’s window, which is counted in the model’s own pieces, and English runs about four letters a piece: find about how many pieces of text it takes',
  (p,x)=>qd(x,Q(4)),WP_r32comp3);
/* window-budget: pieces of text to the percent of a window of 8000 pieces they fill */
const WW_r32comp3=(p,x)=>V_r32comp3(qd(x,Q(80)),[[qd(x,Q(8000)),'the share is not turned into percent'],[qd(x,Q(8)),'the window is taken as 800 pieces'],[qd(Q(8000),x),'the window is divided by the prompt'],[qd(x,Q(64)),'the window is first cut by the 1000 kept for the answer and the 600 for instructions and question']]);
T('32·comp3.share','32·comp3','pieces of text','percent','the window-budget technique',
  q=>{ const r=qd(q.v,Q(80)); return q.v.q===1&&q.v.p>=80&&q.v.p<=8000&&nice(r)&&ok_r32comp3(r)&&WW_r32comp3({},q.v).length===3?{}:null; },
  ()=>'those pieces of text go into a model’s window, which reads at most 8000 pieces at once: find what percent of the window they fill',
  (p,x)=>qd(x,Q(80)),WW_r32comp3);
/* three-value: bits of sixteen-bit weights to bits of three-value weights packed five to a byte, 1.6 bits each */
const WT_r32comp3=(p,x)=>V_r32comp3(qd(x,Q(10)),[[qd(x,Q(16)),'each three-value weight is taken as one bit'],[qd(x,Q(8)),'each three-value weight is taken as two bits'],[qm(x,Q(8,5)),'the 1.6 bits are multiplied in without taking out the sixteen'],[qd(x,Q(5)),'five weights are taken to fit in one bit-pair’s room, 3.2 bits each']]);
T('32·comp3.ternary','32·comp3','bits','bits','the three-value technique',
  q=>{ const r=qd(q.v,Q(10)); return q.v.q===1&&q.v.p%160===0&&q.v.p<=99999&&ok_r32comp3(r)&&WT_r32comp3({},q.v).length===3?{}:null; },
  ()=>'those bits hold a grid of weights at sixteen bits each; rounded to −1, 0 or 1 and packed five to a byte, since 3⁵ = 243 is no more than 256, each weight costs 8/5 of a bit: find the bits the grid takes now',
  (p,x)=>qd(x,Q(10)),WT_r32comp3);
//@src
S('32·comp3.s_text','32·comp3','characters','a section of a handbook',()=>{ const n=pk([800,1200,2000,2800,4000,6000]), w=pk(WHO); return {v:Q(n),story:w+' copies one section of a club handbook into an assistant’s prompt at '+AT()+': '+n.toLocaleString('en-US')+' characters.'}; });
S('32·comp3.s_grid','32·comp3','bits','a grid of weights',()=>{ const n=pk([1600,3200,8000,16000,32000,48000]), w=pk(WHO); return {v:Q(n),story:w+' looks at one small grid of a text model’s weights at '+AT()+': it takes '+n.toLocaleString('en-US')+' bits.'}; });
