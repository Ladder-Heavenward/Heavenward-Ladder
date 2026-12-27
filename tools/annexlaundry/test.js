// node test.js DOCS 'regex' [N]: deal N word cards (and N/4 work, proof, read) with every step open; count draws of the ids that
// match regex; bad = undefined/NaN/[object/Infinity in the text a learner sees (index and a3 are ids, left out); prints one example each
const D=process.argv[2], RE=new RegExp(process.argv[3]), N=+process.argv[4]||20000;
const {R}=require('/mnt/project-files/ladder-work/annexlaundry/load.js')(D);
const seen=t=>JSON.stringify({s:t.story,l:t.lines,a:t.ask,r:t.right,o:t.opts,w:t.why,f:t.fig?1:0});
const out={};
for(const [mode,n] of [['word',N],['work',N/4],['proof',N/4],['read',N/4]]){ const hits={}, ex={}; let bad=0, tot=0, badex=null;
  for(let i=0;i<n;i++){ let q; try{ q=R.build(mode); }catch(e){ bad++; badex='THROW '+e.message; continue; } if(!q||!q.index) continue; tot++;
    const ids=(q.index.match(new RegExp(RE.source.replace(/^\^/,'')+'[\\w·.~]*','g'))||[]); if(!ids.length) continue;
    if(/undefined|NaN|\[object|Infinity/.test(seen(q))){ bad++; badex=seen(q).slice(0,400); }
    ids.forEach(id=>{ id=id.replace(/[~\[].*$/,''); hits[id]=(hits[id]||0)+1; if(!ex[id]) ex[id]=q; }); }
  console.log('\n=== '+mode+': cards',tot,'touching',Object.values(hits).reduce((a,b)=>a+b,0),'bad',bad); console.log(JSON.stringify(hits)); if(badex) console.log('BAD',badex);
  if(process.env.SHOW) Object.values(ex).slice(0,+process.env.SHOW).forEach(q=>{ console.log('---',q.index.slice(0,120)); if(q.story) console.log('STORY',q.story); (q.lines||[]).forEach(l=>console.log('  ',Array.isArray(l)?l[0]+' ['+l[1]+']':l)); console.log(' ASK',q.ask,'\n RIGHT',q.right,'\n OPTS',(q.opts||[]).join(' | '),'\n WHY',q.why); }); }
