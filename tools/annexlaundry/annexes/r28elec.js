/* 28·elec Why Do Two Grounds Make a Hum? (electrical engineering, rung 28). Techniques: one-point, hum-ring.
   The live web already holds this annex’s stations: 28·elec.shared (one-point: amps to volts through a shared return), 28·elec.vring,
   28·elec.area and 28·elec.sixty (hum-ring), and the source 28·elec.hum. This file adds one source on the page’s own case: a motor’s
   current in a shared return wire (10 amperes on the page; other currents are made-up cases).
   No new link: the hum-ring push B₀A·2πf brings in π; twisting and the other cures (sheath at one end, a difference, no metal) say
   which way a push goes, not how big it is; the probe-lead loop is the hum-ring technique again, already linked by 28·elec.area. */
//@src
S('28·elec.s_motor','28·elec','amps','a motor on a shared return',()=>{ const n=pk([2,4,5,10,20]), w=pk(WHO); return {v:Q(n),story:w+' finds a motor and a microphone amplifier sharing one return wire at '+AT()+'; the motor draws '+n+' amps.'}; });
