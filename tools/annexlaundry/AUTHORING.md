# annexlaundry: Laundry for the annexes added since the Wikipedia sweep

Andrew 2026-12-27 00:44Z: "go into the annexes and figure out the laundry for them, especially the web walk ... hammer out the questions".
Scope: the 1,703 annexes added from 0.86.0 on (list: added.json, [file, label, title, rung]). Pilot first: 24 annexes, then floor by floor.

## What one annex gets

One file `<stem>.js` (stem = page file name without .html, e.g. r09strc2) in up to four sections, each opened by a line that is exactly
`//@nl`, `//@st`, `//@src` or `//@rg`. The template is `pilot/r09strc2.js`: read it first, all of it.

1. `//@st` WEB STATIONS (the most important part: Word Problems are web walks; the same stations also feed Work and Check Proofs).
   `T(id, step, inUnit, outUnit, cite, mk, say, f, w, extra)`, one link per TECHNIQUE (Andrew's ONE UNIT RULE: never a link or a unit per
   material, machine or scene; the material is a dealt case, said in the sentence or carried as q.sub).
   - id `<label>.<word>`, unique across the whole web (grep randomizer.js for `'<id>'` before using it). step = the annex label, e.g. '9·strc2'.
   - inUnit/outUnit: REUSE units of the live web wherever the quantity is the same (units.txt lists them, most used first:
     metres, seconds, newtons, watts, kilopascals, millimetres, grams, dollars ...). A new unit is allowed only when no existing one means
     the same thing; then add its singular to SING (`SING['millimetres of taper']='millimetre of taper';`) and make sure some link leads
     out of it again, or it is a dead end. Every station must touch at least one existing unit, so the annex joins the mainland.
   - mk(q): q.v is an exact rational ({p,q}; build with Q(p,q), qm, qd, qa, qn; qf(v) gives a float; nice(v) means q<=12 and p<=60000).
     Return the parameters for this case, or null when the incoming amount does not suit (too big, not nice, out of range). Pick from
     small tables of cases with pk(). If mk takes two arguments `(q,c)=>` the station is NOT walked back; with one argument BACK also makes
     `<id>.back` automatically (its sentence = your sentence + ": work back ..."), so use `(q,c)` when walking back reads wrongly.
   - say(p): ONE sentence about "that" amount (the walk hands it in), stating every factor used, ending ": find <what> in <unit>".
     It must read right whatever story came before: describe the amount ("that is the strength of a fibre ..."), not a person.
   - f(p,x): the right move. w(p,x): three wrong moves [[value, 'why, as a slip a learner makes']], each a real slip the page warns of or
     an obvious misuse; the three values must differ from each other and from the right one.
   - extra `{par:1}` marks a station whose factor is added, not multiplied (no walk back).
2. `//@src` SOURCES: `S(id, step, unit, label, ()=>({v:Q(n), story, sub?}))`, one or two per annex, a short story that hands over a first
   quantity: `w+' ... at '+AT()+': '+n+' grams.'` with `w=pk(WHO)` (the name bank) and AT() a place. Big numbers via toLocaleString('en-US').
3. `//@nl` NUMBER LINKS for techniques that take and give a plain number (counts, ratios, shares, math and logic steps):
   `nl(id,{cite, mk:()=>p, say:(p,x,nm)=>..., f:(x,p)=>value|null, w:(x,p)=>[[why,value],...], ln:(x,p,r)=>proof line})`.
   nm is the words "the number in hand"; x the rational coming in. f returns null when x does not suit. ln is the worked line shown in
   Work and Check Proofs answers, ending "= "+r. Seeds: `sd(id, step, label, ()=>number or Q)`, one per annex with nl links.
   Helpers in scope: Q, qa, qm, qn, qi, qd, qsub, qe, qs (shows a rational), qpow, qlt, qpos, wh (whole or null), pick, rint, sm.
   Math and logic annexes with nothing to compute get nl links on whatever IS a number on the page (counts of cases, rows, moves, sizes);
   an annex with truly nothing numeric gets no link: say so in a comment at the top of its file.
4. `//@rg` READ GRAPH, one kind where the page has a curve, chart or table worth reading (not required everywhere; aim for half the pilot):
   `K({id:'<label>.<word>',step:'<label>',title,make(){ ... return card(this,{ix,fig:plot({x:[a,b],y:[c,d],sx,sy,xl,yl,parts:[...]},alt),ask,right,opts:four(right,[wrongs]),why}); }})`
   parts: {t:'fn',f,from,to,n}, {t:'line',pts:[[x,y]..]}, {t:'dots',pts}, {t:'bars',bins:[[from,to,h]..]}, {t:'text',at:[x,y],s}.
   Answers as fractions or whole numbers where exact (not 0.38 for 3/8). Helpers: plot, four, pk, ri, sh, dec, sg, uniq.

## Rules (Andrew's, standing)

- Ask about the SUBJECT's technique. No people's names or props from the page's examples in any ask, why or sentence
  (stories in //@src use WHO and AT(), not the page's people). Cite the page's own technique name: 'the full-load technique'.
- Numbers: only values the page gives, or textbook constants; never invent a "fact" about a real thing. Made-up teaching numbers
  are fine when said as a case ("a fibre 0.01 mm wide").
- No maths ahead of the rung: an annex on rung r may use only what the ladder has built by then. Before rung 5, whole numbers only
  (no fractions, no negatives); squares of non-counting numbers wait for 5f, higher powers for 5i; logs/exponentials not before ~17;
  roots of non-squares, trig, calculus only on their floors. When in doubt keep the arithmetic to + − × ÷ on small rationals.
- Plain text everywhere (no TeX, no $): use ×, ÷, −, ², ³, unicode subscripts.
- A change of magnitude (grams to kilograms) is a real step, never filler.
- Sentences: plain, short, British spelling as the pages use (metres, litres), "a" for per ("12 grams a cubic centimetre").

## Build and test (each helper uses its OWN stage and draft folder)

    S=/tmp/stage_<you>; rm -rf $S && mkdir -p $S && cp -r /home/user/heavenward-ladder/docs $S/docs
    python3 /mnt/project-files/ladder-work/annexlaundry/splice.py $S/docs/randomizer.js /mnt/project-files/ladder-work/annexlaundry/drafts/<you>
    cd /tmp && SHOW=3 node /mnt/project-files/ladder-work/annexlaundry/test.js $S/docs '^(9·strc2|12·phys3)' 12000

Redo the copy + splice after every edit (splice is rerun-safe, but start from a clean copy if it throws). The test deals word, work,
proof and read cards with every step open and prints how often each of your ids is drawn, bad cards (undefined/NaN/[object] in what a
learner sees: must be 0) and examples. Every station and nl link should be drawn at least once in 12,000 word cards plus the work and
proof deals; if one never is, its mk or f is returning null too often (loosen the cases). Read the SHOW examples as a learner would.
A syntax error shows as a throw when loading: fix it before anything else (`node -e "new Function(require('fs').readFileSync(F,'utf8'))"`
on the spliced randomizer.js gives the line).

## Gotchas found in floor 1
- `qsub` is in scope only in the //@nl section. A station that calls it fails silently and is never dealt: define your own subtract helper in a station file.
- `tooBig` drops any card whose text holds a number of more than 5 digits. Spell big constants in words and keep wrong answers at or below 99,999.
- `qlt` is also missing in //@st, and `qf` and `nice` are missing in //@nl: a ReferenceError is caught silently and the link is never dealt. Define local helpers (e.g. `F_<stem>=a=>a.p/a.q`).
- A number-link answer or slip is dropped unless its numerator is at most 999 and its denominator at most 12. Apply the same limits before cutting slips to three.
- POWER RULE: a station that takes watts (milli/kilo/mega) and gives power back is shut at build time unless it is a transformer link. Power-to-power steps must be number links or go to another unit (percent, watt hours).

- HANG (round 5 find): a link that returns a value with denominator 0 (e.g. dividing by n+a+b when n is negative) froze the whole walk inside 8·phys.sci. Every link must refuse non-positive counts. splice.py sm() now also drops any value whose denominator is below 1, and sciParts refuses such values.
- RUNG-8 DISPLAY (round 6 find): from rung 8 the walk writes amounts as 1.0-999.9 with an SI prefix; a right answer or slip with more significant figures silently kills the card even when nice() passed (e.g. 1837.6 kJ). Keep answers to four figures or fewer, or check the display yourself.
- Stations ending in a unit nothing leaves (e.g. "times") are never drawn: give every new unit a way out.
- qpow is also out of scope in //@st (fails silently like qsub/qlt). A number link and a station in one annex cannot share an id.
- Your test stage holds only your own drafts, so units fed or left by other batches look like dead ends there; the merged web has more ways in and out.
- A word walk ends on a whole number or quarters, so links giving thirds etc. are only drawn mid-chain.

- Coulombs and joules show raw in cards (e.g. "6800 joules", "900 coulombs"), with no SI prefix. Keep station outputs in those units at 99,999 or below, and expect the 4-figure check to drop some exact values (48,250 coulombs).
- Moles a litre is nearly an island at rung 17 (about 5 ways in and out): prefer number links for concentration steps.
- Small decimals written into a sentence can be rounded by the card display (0.00066 showed as 0.0007). Write them in words ("66 millionths") or as a case the display keeps.
- qpos is also out of scope in //@st (like qsub/qlt): it fails silently and the station is never dealt. Define a local pos_<stem>.
- nice() itself rejects a denominator over 12, so a station adding 1.85 m (twentieths) is never dealt. Pick units that keep sums in twelfths or better (centimetres, milliseconds).
- 'dollars a year' has no station leading out in the live web: a station ending there is an island.
- Back walks are built only for proportional stations (the code tests f(2) = 2f(1)): a station like a − b·x gets no .back even with a one-argument mk.
- A test stage holds only the batch's own drafts, so a unit can look like a dead end there that has ways in and out in the merged web.
- A number link's say() must not compute from x: in work mode x is undefined and the sentence shows NaN. Use a station with a two-argument mk if the sentence needs x-scaled numbers.
- Grep the live randomizer.js for the annex's label prefix before writing: some annexes (21·mech) already hold stations.
- A display check that scales by while(f>=1000) f/=1000 loops forever on Infinity (a huge rational): guard with if(!isFinite(f)) return false first. This hung a floor-5 test (r29nav9 and nine siblings).
- Almost no station takes years as input (only a few 29·phys links): a station ending in years is rarely dealt, and one starting from years is effectively never dealt, like 'dollars a year'.
