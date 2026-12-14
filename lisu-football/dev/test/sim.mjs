import { Sim, DT } from '../src/sim.js';
import { defaultTeam, rivalTeam, FORMATS } from '../src/data.js';
for (const format of ['futsal','seven','eleven']) {
  const tot = { g:0, shots:0, on:0, passes:0, ok:0, tk:0, cor:0, saves:0, fouls:0, poss:[0,0], sets:{} , end:0};
  const N = 8;
  for (let m = 0; m < N; m++) {
    const s = new Sim({ format, teams:[defaultTeam(), rivalTeam()], halfLen:150, weather: m%2?'rain':'sunny', difficulty:'normal', humans:[] , cup: m%4===0});
    let i = 0, lastPh = '';
    while (s.ph !== 'full' && i < 60*900) {
      s.step(); i++;
      if (s.ph !== lastPh) { if (s.ph==='set') tot.sets[s.set.type]=(tot.sets[s.set.type]||0)+1; lastPh = s.ph; }
      const b = s.ball; if (![b.x,b.y,b.z].every(Number.isFinite)) throw new Error('NaN ball '+format);
      for (const p of s.players) if (!Number.isFinite(p.x+p.z+p.stam)) throw new Error('NaN player');
      if (i%600===0) JSON.stringify(s.snapshot());
    }
    if (s.ph==='full') tot.end++;
    tot.g += s.score[0]+s.score[1];
    for (const st of s.stats) { tot.shots+=st.shots; tot.on+=st.on; tot.passes+=st.passes; tot.ok+=st.passOk; tot.tk+=st.tackles; tot.cor+=st.corners; tot.saves+=st.saves; tot.fouls+=st.fouls; }
  }
  const a = (v)=>(v/N).toFixed(1);
  console.log(format, `ended ${tot.end}/${N} goals ${a(tot.g)} shots ${a(tot.shots)} on ${a(tot.on)} saves ${a(tot.saves)} passes ${a(tot.passes)} ok ${(tot.ok/tot.passes*100).toFixed(0)}% tackles ${a(tot.tk)} fouls ${a(tot.fouls)}`, JSON.stringify(tot.sets), 'snap', JSON.stringify(new Sim({format,teams:[defaultTeam(),rivalTeam()],halfLen:150,humans:[]}).snapshot()).length,'B');
}
