/* 2·inde How Do You Strip a Job Down to What Matters? (industrial engineering, rung 2: whole numbers only). Techniques:
   seven-wastes, spaghetti, four-questions, five-steps. No amount with a unit on the page, so no stations and no sources: number
   links on the counts the page sifts (steps of a job, places on a floor, things at a bench), and one Read Graph kind, a bar chart
   of waste steps logged in the seven classes. No technique is left without a link. */
//@nl
/* seven-wastes: J minus the value steps V, minus the needed steps N, is the waste W */
nl('2·inde.waste',{cite:'the seven-wastes technique',mk:()=>({v:pick([2,3,4,5,6,7]),k:pick([1,2,3])}),
  say:(p,x,nm)=>'a job is written down as '+nm+' steps; '+p.v+' of them change the product as the buyer wants, and '+p.k+' more are needed steps the work cannot yet run without; give how many steps are waste',
  f:(x,p)=>{ const n=wh(x), r=n===null?0:n-p.v-p.k; return n!==null&&r>=1&&n<=60&&r!==p.v+p.k&&n-p.v!==p.v+p.k?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the needed steps are cut as waste along with the rest',Q(n-p.v)],['the value and needed steps are counted, not what is left over',Q(p.v+p.k)],['every step is taken as waste',Q(n)]]; },
  ln:(x,p,r)=>'waste = every step − value − needed = '+qs(x)+' − '+p.v+' − '+p.k+' = '+r});
/* spaghetti: once the places are moved, the trips form a chain, each place joined only to the next */
nl('2·inde.chain',{cite:'the spaghetti technique',mk:()=>({}),
  say:(p,x,nm)=>'a floor has '+nm+' places, set out so that every trip runs to the next place in the order of the work, a chain; give how many trips the chain holds from start to end',
  f:x=>{ const n=wh(x); return n!==null&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['a trip is counted for each place',Q(n)],['each trip is counted with its return, as on the tangled plan',Q(2*(n-1))],['the first and the last places are both left out',Q(n-2)]]; },
  ln:(x,p,r)=>'a chain joins each place to the next: '+qs(x)+' − 1 = '+r});
/* four-questions: sieves one under another; a step falls through to the next question only if no earlier one caught it */
nl('2·inde.ecrs',{cite:'the four-questions technique',mk:()=>({e:pick([1,2,3]),c:pick([1,2])}),
  say:(p,x,nm)=>'of '+nm+' waste steps, '+p.e+' can be eliminated, and of the rest '+p.c+' can be combined with another; give how many steps go on to be asked whether they can be rearranged',
  f:(x,p)=>{ const n=wh(x), r=n===null?0:n-p.e-p.c; return n!==null&&r>=1&&n<=60&&r!==p.e+p.c&&n-p.e!==p.e+p.c?Q(r):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the steps already combined are asked again',Q(n-p.e)],['the steps caught are counted, not those that fall through',Q(p.e+p.c)],['every step is asked every question',Q(n)]]; },
  ln:(x,p,r)=>'falls through eliminate and combine: '+qs(x)+' − '+p.e+' − '+p.c+' = '+r});
/* five-steps: sort keeps what the work there uses and red-tags the rest, B minus K */
nl('2·inde.redtag',{cite:'the five-steps technique',mk:()=>({k:pick([3,4,5,6])}),
  say:(p,x,nm)=>'a workplace holds '+nm+' things, and '+p.k+' of them are used there for its work; give how many get a red tag in the sort',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n-p.k>=1&&n!==2*p.k&&n<=60?Q(n-p.k):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the things kept are tagged instead',Q(p.k)],['everything is tagged and moved out',Q(n)],['sort is taken as tidying it all into drawers, so nothing is tagged',Q(0)]]; },
  ln:(x,p,r)=>'tag what is not used there: '+qs(x)+' − '+p.k+' = '+r});
sd('2·inde.steps','2·inde','steps, places and things',()=>pick([5,6,7,8,9,10,11,12,14]));
//@rg
/* seven-wastes: a bar chart of the waste steps logged in each of the seven classes, one class to each step */
K({id:'2·inde.wastes',step:'2·inde',title:'waste steps in each class',make(){
  const names=['overproduction','waiting','transport','over-processing','inventory','motion','defects'], L=['O','W','T','P','I','M','D'];
  const h=names.map(()=>pk([1,2,3,4,5])), m=pk([0,1,2,3,4,5,6]); h[m]=6;
  const parts=[{t:'bars',bins:h.map((v,i)=>[i+0.6,i+1.4,v])}].concat(h.map((v,i)=>({t:'text',at:[i+0.9,v+0.4],s:L[i]})));
  const fig=plot({x:[0,8],y:[0,8],sx:1,sy:1,xl:'class: O, W, T, P, I, M, D',yl:'waste steps logged',parts},'the waste steps logged in each of the seven classes');
  const key='The bars count the waste steps logged on a line, one class to each step: O overproduction, W waiting, T transport, P over-processing, I inventory, M motion, D defects. ';
  if(pk([0,1])){ const i=pk([0,1,2,3,4,5,6].filter(j=>j!==m)), right=String(h[i]);
    const o=four(right,[String(i+1),...h.filter((v,j)=>j!==i).map(String),'7']); if(!o) return null;
    return card(this,{ix:'n'+i+':'+h.join(''),fig,ask:key+'How many steps were logged as '+names[i]+'?',right,opts:o,
      why:'Seven-wastes technique: each waste step is sorted by what it is into exactly one class, so each bar counts its own steps and no step stands in two bars. The '+L[i]+' bar, '+names[i]+', stands at '+right+'. '+(i+1)+' is its place in the list, not its height.'}); }
  const right=names[m], o=four(right,[names[0]===right?names[1]:names[0],names[(m+1)%7],names[(m+3)%7],names[(m+5)%7]]); if(!o) return null;
  return card(this,{ix:'top'+m+':'+h.join(''),fig,ask:key+'Which class has the most steps logged?',right,opts:o,
    why:'Seven-wastes technique: the steps are sorted into seven classes that do not overlap, and the tallest bar, '+L[m]+' at 6, is '+right+'. '+(m===0?'Overproduction is also counted the worst waste, because it makes the others; here it is the tallest bar too, but that is the count, not the reason.':'Overproduction is counted the worst waste because it makes the others, but the bars count steps, so the worst class need not be the tallest bar.')}); }});
