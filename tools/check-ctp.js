// Validates Call the Play slate files. Usage: node tools/check-ctp.js
const fs=require('fs'),path=require('path');global.window={};require(path.join(__dirname,'..','golf-holes.js'));
const dir=path.join(__dirname,'..','call-the-play','slates');let bad=0;const seen={};
const SPORTS=['nfl','nba','nhl','mlb','pga','golf','lax'];
for(const f of fs.readdirSync(dir).filter(f=>/^day-\d+\.js$/.test(f)).sort((a,b)=>parseInt(a.slice(4))-parseInt(b.slice(4)))){
  require(path.join(dir,f));const n=+f.match(/\d+/)[0],P=window.CTP_SLATES[n];const err=m=>{bad++;console.log(f+': '+m)};
  if(!Array.isArray(P)||P.length!==6){err('needs exactly 6 plays');continue}
  if(P.some(p=>!SPORTS.includes(p.sport)))err('every play needs a sport the engine draws: '+SPORTS.join(', '));
  for(const p of P){const e=m=>err(p.id+': '+m);
    for(const k of['sit','clip','id','sport','league','title','dur','view','setup','caps','after','actors','ball','options','answer','stamp','why','law','twist'])if(p[k]===undefined)e('missing '+k);
    if(!Array.isArray(p.sit)||p.sit.length!==3)e('sit must be [clock, score, down or spot]');if(!Array.isArray(p.to)||p.to.length!==2||p.to.some(n=>!(n>=0&&n<=7)))e('to must be [blue timeouts, red timeouts]');if(!p.clip||!p.clip.label)e('clip must link the source');if(seen[p.id])e('id already used in '+seen[p.id]);seen[p.id]=f;
    if(!(p.answer>=0&&p.answer<p.options.length))e('answer index out of range');
    if(p.options.length<2||p.options.length>3)e('2 or 3 options');
    if(p.options.some(o=>o.length>34))e('option over 34 characters');
    if(p.stamp.length>16)e('stamp over 16 characters');if(p.law.length>60)e('law over 60 characters');
    if(p.why.length>260)e('why over 260 characters');if(p.twist.length>120)e('twist over 120 characters');
    const keys=(k,w)=>{for(let i=1;i<k.length;i++)if(k[i][0]<k[i-1][0])e(w+' keyframe times not ascending')};
    // Golf: "pga" is a green close-up; "golf" is a whole hole from golf-holes.js (hole: "albany-7" or {id, yds, pin}).
    if(p.sport==='golf'&&!window.GOLF.hole(p.hole))e('golf play needs hole: a hole id from golf-holes.js (node tools/hole-spots.js lists them)');
    if(p.sport!=='golf'&&p.hole!==undefined)e('hole is only for golf plays');
    if(p.arc!==undefined&&(p.sport!=='lax'||!(p.arc==='pll'||(p.arc>=8&&p.arc<=20))))e('arc is for pro lacrosse plays: "pll" or a radius in yards');
    keys(p.ball,'ball');p.actors.forEach(a=>{keys(a.k,'actor '+(a.n||a.shape));if(!a.shape&&!['a','b','gk','ref'].includes(a.team))e('bad team '+a.team)});
    if(p.ball[p.ball.length-1][0]>p.dur+0.01)e('ball keyframe after dur');
    const last=p.caps[p.caps.length-1];if(p.caps[0][0]!==0||last[1]<p.dur)e('captions must cover 0..dur');
    const [x0,y0,x1,y1]=p.view;p.ball.forEach(k=>{if(k[0]>0&&(k[1]<x0-8*(x1-x0)/50||k[1]>x1+8*(x1-x0)/50||k[2]<y0-8*(y1-y0)/50||k[2]>y1+8*(y1-y0)/50))e('ball far outside view at t='+k[0])});
    if(p.sport==='mlb'){const fld=p.actors.filter(a=>!a.shape&&(a.team==='a'||a.team==='b')).reduce((m,a)=>{(m[a.team]=m[a.team]||[]).push(a);return m},{});
      for(const t in fld){const ns=fld[t].map(a=>+a.n);if(!ns.includes(1)||!ns.includes(2))continue; // the team with a pitcher and catcher is in the field
        if(new Set(ns).size!==ns.length)e('two fielders share a position number');if(ns.length>9||ns.some(n=>!(n>=1&&n<=9)))e('fielders must be numbered 1-9 by position');
        fld[t].forEach(a=>{const [,x,y]=a.k[0];if(+a.n>=7&&Math.hypot(x-100,y-127)<97)e('outfielder #'+a.n+' starts on the infield dirt (would look like an extra infielder)')})
        fld[t].forEach(a=>{if(![3,4,5,6].includes(+a.n))return;a.k.forEach(k=>{const vx=k[1]-100,vy=190-k[2];if(vy-Math.abs(vx)*64/62<-1.5||Math.hypot(k[1]-100,k[2]-127)>92)e('infielder #'+a.n+' leaves the infield (foul ground or outfield grass) at t='+k[0])})})}}
    if(p.clip&&!/^https:\/\//.test(p.clip.url))e('clip url must be https');
    // Full teams (Aidan, 1 Dec 2026): every team shows its correct number of players. A play that really is short-handed sets short: "reason".
    {const cnt={};p.actors.forEach(a=>{if(!a.shape)cnt[a.team]=(cnt[a.team]||0)+1});const A=cnt.a||0,B=cnt.b||0,G=cnt.gk||0;
      if(p.sport==='nfl'&&!p.short&&(A!==11||B!==11))e('NFL needs 11 Blue and 11 Red (has '+A+' and '+B+')');
      if(p.sport==='nba'&&(A!==5||B!==5))e('NBA needs 5 Blue and 5 Red (has '+A+' and '+B+')');
      if(p.sport==='nhl'&&(p.short?(A>6||B>6):(A!==5||B!==5)))e('NHL needs 5 skaters a side (has '+A+' and '+B+'); a pulled goalie, penalty or penalty shot needs short: "reason"');
      if(p.sport==='nhl'&&G>1)e('only one goalie should be in view');
      if(p.sport==='lax'&&!p.short&&(A!==6||B!==6||G!==1))e('lacrosse half field needs 6 Blue, 6 Red and the goalie (has '+A+', '+B+', '+G+')');
      if(p.sport==='mlb'){const t=['a','b'].find(t=>p.actors.some(a=>a.team===t&&a.n==='1')&&p.actors.some(a=>a.team===t&&a.n==='2'));const ns=t?p.actors.filter(a=>a.team===t).map(a=>+a.n):[];
        if(!t||[1,2,3,4,5,6,7,8,9].some(n=>!ns.includes(n)))e('MLB fielding team needs all nine fielders, numbered 1-9');}}
  }
}
require(path.join(dir,'latest.js'));const mx=Math.max(...Object.keys(window.CTP_SLATES).map(Number));if(window.CTP_LATEST!==mx){bad++;console.log('call-the-play/slates/latest.js says '+window.CTP_LATEST+' but the newest slate is day '+mx)}
console.log(bad?bad+' problem(s)':'All slates OK ('+Object.keys(window.CTP_SLATES).length+' days)');process.exit(bad?1:0);
