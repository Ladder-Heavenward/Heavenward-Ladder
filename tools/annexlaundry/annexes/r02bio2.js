/* 2·bio2 How Do You Name a Living Thing by Asking Questions? (classification, rung 2: whole numbers only). Techniques: key, card,
   nesting, road, record, four-why. No amount with a unit on the page, so no stations and no sources: number links only, on the
   kinds a key names (six trees, five questions on the page), the doubling of the names a chain can end in (1g1), and the cards
   left on the needle.
   No link: nesting, road, record and four-why sort into groups, classes, fields and cells, whose number does not move with a
   number in hand (the page's seven roads and four cells are fixed). */
//@nl
/* key: each question is a partition into two, so a key that names n kinds holds n − 1 questions */
nl('2·bio2.questions',{cite:'the key technique',mk:()=>({}),
  say:(p,x,nm)=>'a key names '+nm+' kinds, each yes-or-no question sending to a next question or to a name, every name at the end of one chain; give how many questions the key holds',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=40?Q(n-1):null; },
  w:x=>[['a question is counted for every kind',x],['the names are counted with the questions',Q(2*x.p-1)],['the answers are counted, a yes and a no for each question',Q(2*x.p-2)]],
  ln:(x,p,r)=>'each question splits one open set in two, from one set to '+qs(x)+' names: '+qs(x)+' − 1 = '+r});
/* key: one more question at the end of every chain at most doubles the names the chains can end in */
nl('2·bio2.double',{cite:'the key technique',mk:()=>({}),
  say:(p,x,nm)=>'the chains of a key can end in at most '+nm+' names; one more yes-or-no question is put at the end of every chain; give the most names the chains can now end in',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=32?Q(2*n):null; },
  w:x=>[['one more question is taken to add one name',Q(x.p+1)],['the question is taken to add no names',x],['the old ends are counted as names beside the new ones',Q(3*x.p)]],
  ln:(x,p,r)=>'each question at most doubles the names: '+qs(x)+' × 2 = '+r});
/* card: the needle keeps the cards with a whole hole, ruled out; the notched cards fall, the matches */
nl('2·bio2.needle',{cite:'the card technique',mk:()=>({k:pick([1,2,3,4,5])}),
  say:(p,x,nm)=>'a deck holds '+nm+' cards, one for each kind; '+p.k+' of them are notched for a feature the twig shows, and a needle through that hole is lifted; give how many cards stay on the needle, the kinds ruled out',
  f:(x,p)=>{ const n=wh(x); return n&&n>p.k&&n<=40&&n-p.k!==p.k?Q(n-p.k):null; },
  w:(x,p)=>[['the notched cards, the ones that fall, are counted',Q(p.k)],['every card is taken to stay on the needle',x],['the fallen cards are counted again with those that stay',Q(x.p+p.k)]],
  ln:(x,p,r)=>'whole holes stay on the needle: '+qs(x)+' − '+p.k+' = '+r});
sd('2·bio2.kinds','2·bio2','kinds in a key or a deck',()=>pick([3,4,5,6,6,8,10,12]));
