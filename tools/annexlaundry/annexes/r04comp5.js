/* 4·comp5 How Do Letters Become Bytes? (computing, rung 4: whole numbers only). Techniques: control, top-half, escape, lead-byte,
   regroup, undo, same-form, levels, reversal, insertion. Numbers only from the page: the seven-bit table (A 65, G 71, [ 91, @ 64),
   control codes 0 to 31, the 64s bit; top half 128 to 255 (м 205 to M 77); escapes ESC $ B and ESC ( B, three codes each, two bytes a
   grid character; lead-byte rows 128, 2048, 65536; 3 bytes make 4 signs; 7 bytes make 8 seven-bit letters (140 to 160);
   insertion: codes passed times (letters + 1) plus the place (124 · 6 + 1 = 745).
   No link: undo, same-form, levels and reversal work on strings and orders, not on amounts. */
//@nl
/* control: the code Ctrl sends with a drawn character is that character's code with the 64s bit cleared */
nl('4·comp5.ctrl',{cite:'the control technique',mk:()=>({}),
  say:(p,x,nm)=>'a drawn character has code '+nm+' in the seven-bit table; give the control code the Ctrl key sends with it, the code with its 64s bit cleared',
  f:x=>{ const n=wh(x); return n!==null&&n>=64&&n<=95?Q(n-64):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the 32s bit, which tells a capital from a small letter, is cleared instead',Q(n-32)],['the 64s bit is set again instead of cleared',Q(n+64)],['the letters are counted from A as 0, so 65 is taken off',n>65?Q(n-65):Q(n+1)]]; },
  ln:(x,p,r)=>'clear the 64s bit: '+qs(x)+' − 64 = '+r});
/* top-half: a letter of the trick table loses its top bit on a seven-bit link, so 128 comes off */
nl('4·comp5.top',{cite:'the top-half technique',mk:()=>({}),
  say:(p,x,nm)=>'a Cyrillic letter has code '+nm+' in the top-half table laid out with the trick; give the code that is left when a seven-bit link drops the top bit',
  f:x=>{ const n=wh(x); return n!==null&&n>=128&&n<=255?Q(n-128):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['the top bit is taken to be kept',Q(n)],['only the 64s bit is dropped',Q(n-64)],['127, the largest seven-bit code, is taken off instead of 128',Q(n-127)]]; },
  ln:(x,p,r)=>'drop the top bit: '+qs(x)+' − 128 = '+r});
/* lead-byte: how many bytes a character's number takes */
nl('4·comp5.lead',{cite:'the lead-byte technique',mk:()=>({}),
  say:(p,x,nm)=>'a character has number '+nm+' in the one table; the lead-byte scheme writes a number below 128 in one byte, below 2048 in two and below 65536 in three: give how many bytes it takes',
  f:x=>{ const n=wh(x); return n===null||n<0?null:Q(n<128?1:n<2048?2:n<65536?3:4); },
  w:x=>{ const n=wh(x); if(n===null||n<0) return []; const r=n<128?1:n<2048?2:n<65536?3:4;
    const e=Math.ceil(Math.max(1,n.toString(2).length)/8), out=[];
    [[e,'the marking bits are forgotten, so the number is fitted in whole bytes of eight bits'],[r+1,'the lead byte is counted again on top of the bytes the pattern gives'],[r-1,'the row above the right one in the table is read'],[r+2,'the row two below the right one in the table is read'],[1,'the number is taken to fit one byte because the screen draws it as one character']]
      .forEach(([v,why])=>{ if(v>=1&&v<=4&&v!==r&&!out.some(o=>wh(o[1])===v)) out.push([why,Q(v)]); }); return out.slice(0,3); },
  ln:(x,p,r)=>qs(x)+(wh(x)<128?' is below 128':wh(x)<2048?' is from 128 up to 2047':' is from 2048 up to 65535')+', so the bytes are '+r});
/* regroup: phone letters are seven bits each, so every 7 bytes carry 8 letters */
nl('4·comp5.pack',{cite:'the regroup technique',mk:()=>({}),
  say:(p,x,nm)=>'a text message of '+nm+' bytes carries letters of seven bits each, so every 7 bytes hold 8 letters; give how many letters it holds',
  f:x=>{ const n=wh(x); return n!==null&&n>0&&n%7===0?Q(n/7*8):null; },
  w:x=>{ const n=wh(x); return n===null?[]:[['each byte is taken as one letter',Q(n)],['the bits are counted, not cut into sevens',Q(n*8)],['the groups of seven bytes are counted, not the letters in them',Q(n/7)]]; },
  ln:(x,p,r)=>qs(x)+' ÷ 7 × 8 = '+r});
/* insertion: one count says both the codes passed and the place */
nl('4·comp5.insert',{cite:'the insertion technique',mk:()=>{ const L=pick([3,4,5,6]); return {L,i:rint(1,L)}; },
  say:(p,x,nm)=>'a letter is '+nm+' codes past 128 and is to go at place '+p.i+', counting from 0, among '+p.L+' plain letters, which leave '+(p.L+1)+' places; give the one count that says both',
  f:(x,p)=>{ const n=wh(x); return n!==null&&n>=1&&n*(p.L+1)+p.i<=999?Q(n*(p.L+1)+p.i):null; },
  w:(x,p)=>{ const n=wh(x); return n===null?[]:[['the places are counted as the letters, not the gaps between and around them',Q(n*p.L+p.i)],['the place is left off',Q(n*(p.L+1))],['the place is added before multiplying',Q((n+p.i)*(p.L+1))]]; },
  ln:(x,p,r)=>qs(x)+' · '+(p.L+1)+' + '+p.i+' = '+r});
sd('4·comp5.codes','4·comp5','character codes',()=>pick([pick([7,14,21,70,140,350,124]),pick([64,65,71,72,77,82,91,95]),pick([64,65,71,72,77,82,91,95]),pick([201,205,210,233,252,194,200])]));
//@st
SING['characters']='character';
/* regroup: bytes to six-bit signs, 3 bytes to 4 signs */
T('4·comp5.signs','4·comp5','bytes','signs','the regroup technique',
  q=>q.v.q===1&&q.v.p%3===0&&q.v.p<=30000?{}:null,
  ()=>'those bytes are lined up as bits and cut into pieces of six, each sent as one safe sign, so every 3 bytes make 4 signs: find the signs sent',
  (p,x)=>qm(qd(x,Q(3)),Q(4)),
  (p,x)=>[[qm(x,Q(8)),'the bits are counted and not cut into sixes'],[x,'each byte is taken as one sign'],[qd(x,Q(3)),'the groups of three bytes are counted, not the signs they make']]);
/* lead-byte: characters to bytes, by the row of the table their numbers fall in; the script rides as q.sub */
T('4·comp5.utf','4·comp5','characters','bytes','the lead-byte technique',
  (q,c)=>{ if(q.v.q!==1) return null; const m=q.sub?([['Greek letters',2,'from 128 up to 2047']].find(a=>a[0]===q.sub)):pk([['Greek letters',2,'from 128 up to 2047'],['Japanese characters',3,'from 2048 up to 65535']]); return m?{sub:m[0],k:m[1],r:m[2],dealt:!q.sub}:null; },
  p=>'the characters are '+p.sub+', and their numbers in the one table run '+p.r+'; the lead-byte scheme writes a number below 128 in one byte, below 2048 in two and below 65536 in three: find the bytes they take',
  (p,x)=>qm(x,Q(p.k)),
  (p,x)=>p.k===2?[[x,'every character is taken as one byte'],[qm(x,Q(3)),'the lead byte is counted again on top of the follow byte'],[qm(x,Q(8)),'the bits of one byte are counted for each character']]
    :[[x,'every character is taken as one byte'],[qm(x,Q(2)),'every character past the seven-bit table is taken to need two bytes'],[qm(x,Q(4)),'the lead byte is counted again on top of the follow bytes']]);
/* escape: a run of grid characters between two escapes of three codes each */
T('4·comp5.escape','4·comp5','characters','bytes','the escape technique',
  (q,c)=>q.v.q===1&&q.v.p<=20000&&(!q.sub||q.sub==='Japanese characters')?{}:null,
  ()=>'those characters are from the Japanese grid, sent as one run between the escape ESC $ B and the escape ESC ( B; each escape is three codes and each grid character is two bytes: find the bytes the run takes',
  (p,x)=>qa(qm(x,Q(2)),Q(6)),
  (p,x)=>[[qm(x,Q(2)),'the escapes are left out'],[qa(x,Q(6)),'each grid character is taken as one byte'],[qa(qm(x,Q(2)),Q(3)),'the escape back to the seven-bit table is forgotten']]);
//@src
S('4·comp5.s_pic','4·comp5','bytes','a small file to mail',()=>{ const n=pk([300,600,900,1200,3000,6000,9000,12000]), w=pk(WHO); return {v:Q(n),story:w+' has a small picture to mail from '+AT()+': it is '+n.toLocaleString('en-US')+' bytes.'}; });
S('4·comp5.s_note','4·comp5','characters','a note in another script',()=>{ const n=pk([10,20,30,40,50,100]), s=pk(['Greek letters','Japanese characters','Japanese characters']), w=pk(WHO); return {v:Q(n),sub:s,story:w+' types a short note at '+AT()+': '+n+' '+s+'.'}; });
