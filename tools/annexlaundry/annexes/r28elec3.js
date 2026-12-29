/* 28·elec3 How Does a Transformer Trade Volts for Amps? (electrical engineering, rung 28). Techniques: shared-field, turns, trade,
   change-only, seen-load, loss. The live web already links every technique with an amount: 28·elec3.turns, .trade, .passed, .lost and
   .seen, and the circuit ckt.xfmr. This file adds one source on the page’s own loads: a loudspeaker of 8 ohms and a lamp of 6 ohms
   (4 and 16 ohms are made-up cases of loudspeakers).
   No link: the shared-field technique says what joins two coils, and the change-only technique that a steady voltage passes nothing
   (its answer is always 0). */
//@src
S('28·elec3.s_load','28·elec3','ohms','a load for a transformer',()=>{ const c=pk([[4,'a loudspeaker'],[8,'a loudspeaker'],[16,'a loudspeaker'],[6,'a lamp']]), w=pk(WHO); return {v:Q(c[0]),story:w+' has '+c[1]+' to feed through a transformer at '+AT()+': it measures '+c[0]+' ohms.'}; });
