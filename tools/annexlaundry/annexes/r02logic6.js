/* 2·logic6 How Do You Answer the Other Side? (proof and deduction, rung 2: whole numbers only). Techniques: charity, ruling, reading,
   precedent, even-if, standing-case, value-test, four-move, thunder, turn, room-rule. No amount with a unit on the page, so no stations
   and no sources: number links only, on the counts the page works with. Numbers only from the page: three readings of a word (a table of
   things by readings); even-ifs in layers, each granting a doubt as a case; three speakers a team and one reply each side; a balloon
   round votes one speaker out until one is left.
   No link: charity, ruling, precedent, standing-case, value-test and four-move work on premises, rules and facts, true or false, not on
   amounts; thunder's test of two groups needs counting and shares, which the page leaves to rung 30. */
//@nl
/* reading: each thing in dispute is read three ways, by plain words, purpose and neighbours */
nl('2·logic6.cells',{cite:'the reading technique',mk:()=>({}),
  say:(p,x,nm)=>'a rule’s word is tested on '+nm+' things, and each is read by its plain words, by the rule’s purpose and by the words around it; give how many readings the table holds',
  f:x=>{ const n=wh(x); return n&&n>=2&&n<=60?Q(3*n):null; },
  w:x=>[['the three readings are counted once for all the things',qa(x,Q(3))],['each thing is given one reading',x],['the column naming the thing is counted as a fourth reading',qm(x,Q(4))]],
  ln:(x,p,r)=>'three readings a thing: '+qs(x)+' × 3 = '+r});
/* even-if: each doubt granted in a layer splits off one more case; n doubts make n + 1 cases */
nl('2·logic6.layers',{cite:'the even-if technique',mk:()=>({}),
  say:(p,x,nm)=>'a conclusion is defended in layers against '+nm+' doubts, each “even if” granting the last case’s doubt and showing the conclusion still follows; give how many cases the layers cover',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=8?Q(n+1):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the first case, where no doubt is granted, is forgotten',Q(n)],['every mix of doubts is made a case of its own, though a doubt is raised only inside the last case granted',Q(Math.pow(2,n))],['each doubt is taken to add two cases',Q(2*n)]]; },
  ln:(x,p,r)=>'the first case and one for each doubt granted: 1 + '+qs(x)+' = '+r});
/* turn: two teams speak in turn, then one reply speech from each side */
nl('2·logic6.speeches',{cite:'the turn technique',mk:()=>({}),
  say:(p,x,nm)=>'two teams of '+nm+' speakers debate a motion, every speaker giving one speech in turn, and at the end one speaker from each side gives a short reply; give how many speeches are made',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=12?Q(2*n+2):null; },
  w:x=>[['the replies are left out',qm(x,Q(2))],['one team’s speeches are counted',qa(x,Q(2))],['only one reply is counted',qa(qm(x,Q(2)),Q(1))]],
  ln:(x,p,r)=>'two teams and two replies: 2 × '+qs(x)+' + 2 = '+r});
/* room-rule: a balloon game votes one speaker out a round until one is left */
nl('2·logic6.rounds',{cite:'the room-rule technique',mk:()=>({}),
  say:(p,x,nm)=>'a balloon game starts with '+nm+' speakers, and each round the hearers vote one out until one is left; give how many rounds are played',
  f:x=>{ const n=wh(x); return n&&n>=3&&n<=30?Q(n-1):null; },
  w:x=>[['the last speaker is given a round of their own',x],['the first round is missed',qsub(x,Q(2))],['a round is added to name the winner',qa(x,Q(1))]],
  ln:(x,p,r)=>'one out a round until one is left: '+qs(x)+' − 1 = '+r});
sd('2·logic6.counts','2·logic6','speakers, doubts and things',()=>pick([3,4,5,6,8]));
