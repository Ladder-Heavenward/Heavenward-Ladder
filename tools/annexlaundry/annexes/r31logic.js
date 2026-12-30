/* 31·logic Can You Reason About Change With Only Plus and Minus? (logic, rung 31). Techniques: sign, behaviour-tree, false-branch.
   No amount with a unit on the page, so no stations and no sources: number links only, on the counts the page works with (signs
   +, 0, − for each quantity; landmarks on a line, empty and rim for the bath; the trend’s three signs; the three-way branch at each
   return of the spring, of which a kept energy leaves one). Whole numbers throughout.
   No link: the sign tables themselves work on signs, not on numbers. */
//@nl
const W_r31logic=(r,c)=>{ const o=[]; for(const [why,v] of c){ if(!v||!(v.p>0)||v.q!==1||v.p>999||(r&&qe(v,r))||o.some(z=>qe(z[1],v))) continue; o.push([why,v]); } return o.slice(0,3); };
/* sign: n quantities, each +, 0 or −, give 3ⁿ sign states */
nl('31·logic.states',{cite:'the sign technique',mk:()=>({}),
  say:(p,x,nm)=>'a model keeps only the sign of each quantity, +, 0 or −, and has '+nm+' quantities; give how many different lists of signs it can be in',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=6?Q(Math.pow(3,n)):null; },
  w:x=>{ const n=wh(x); return n?W_r31logic(Q(Math.pow(3,n)),[['the signs are added for each quantity, not multiplied',Q(3*n)],['0 is forgotten as a sign',Q(Math.pow(2,n))],['? is counted as a fourth sign a quantity can have',Q(Math.pow(4,n))]]):[]; },
  ln:(x,p,r)=>'3^'+qs(x)+' = '+r});
/* behaviour-tree: k landmarks on a line give k points and k + 1 stretches, 2k + 1 places */
nl('31·logic.places',{cite:'the behaviour-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a quantity has '+nm+' landmarks along its line; give how many places it can stand against them, at a landmark or in a stretch between or beyond them',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=200?Q(2*n+1):null; },
  w:x=>{ const n=wh(x); return n?W_r31logic(Q(2*n+1),[['only the landmarks are counted',Q(n)],['only the stretches are counted',Q(n+1)],['the stretch beyond the last landmark is forgotten',Q(2*n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' landmarks + ('+qs(x)+' + 1) stretches = '+r});
/* behaviour-tree: each place goes with a trend of +, 0 or − */
nl('31·logic.trend',{cite:'the behaviour-tree technique',mk:()=>({}),
  say:(p,x,nm)=>'a quantity can stand in '+nm+' places against its landmarks, and its trend is +, 0 or −; give how many states, place with trend, it can be in',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=300?Q(3*n):null; },
  w:x=>{ const n=wh(x); return n?W_r31logic(Q(3*n),[['the trend’s 0 is forgotten',Q(2*n)],['the trend is added as three more states',Q(n+3)],['the places alone are counted',Q(n)]]):[]; },
  ln:(x,p,r)=>qs(x)+' places × 3 trends = '+r});
/* false-branch: each return branches three ways; for a spring with no rubbing only one path is real */
nl('31·logic.false',{cite:'the false-branch technique',mk:()=>({}),
  say:(p,x,nm)=>'a swing told in signs comes back to its start '+nm+' times, and each return branches three ways: swings that grow, stay or shrink; give how many paths of the tree a spring with no rubbing cannot follow, its kept energy leaving one',
  f:x=>{ const n=wh(x); return n&&n>=1&&n<=6?Q(Math.pow(3,n)-1):null; },
  w:x=>{ const n=wh(x); return n?W_r31logic(Q(Math.pow(3,n)-1),[['the real path is counted among the false',Q(Math.pow(3,n))],['two false branches are added at each return, not multiplied',Q(2*n)],['the branches are taken to multiply by two',Q(Math.pow(2,n)-1)]]):[]; },
  ln:(x,p,r)=>'3^'+qs(x)+' − 1 = '+r});
sd('31·logic.counts','31·logic','quantities, landmarks, places and returns',()=>pick([1,2,3,4,5,6]));
sd('31·logic.few','31·logic','numbers of quantities',()=>pick([2,3,4]));
