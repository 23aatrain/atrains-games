// Prints world coordinates on a golf hole, for writing golf plays. Usage: node tools/hole-spots.js albany-7 [yds-override]
// Without an id it lists every hole. World units: 260 wide, 440 tall; tee at the bottom, green at the top.
const path=require('path');global.window={};require(path.join(__dirname,'..','golf-holes.js'));const G=window.GOLF,C=window.GOLF_COURSES;
const id=process.argv[2];
if(!id){for(const k in C)C[k].holes.forEach((h,i)=>console.log(k+'-'+(i+1)+'  par '+h.par+' · '+h.yds+' yds · '+(h.map.t||[]).join('; ')));process.exit(0)}
const ref=process.argv[3]?{id,yds:+process.argv[3]}:id,h=G.hole(ref);if(!h){console.log('no such hole: '+id);process.exit(1)}
const g=G.geom(h);console.log(h.course+' No. '+h.no+' · par '+h.par+' · '+h.yds+' yds\n'+h.notes.map(t=>'  - '+t).join('\n'));
console.log('tee: '+JSON.stringify(G.spot(ref,h.yds))+'   flag: '+JSON.stringify(g.flag)+'   fairway half-width: '+g.fwW/2+' units ('+(g.fwW/2*h.yds/340).toFixed(0)+' yds)');
console.log('fairway centre by yards to the green (add "across" yards: node -e with GOLF.spot(id, yards, across)):');
for(let y=h.yds-25;y>=10;y-=25)console.log('  '+String(y).padStart(3)+' yds: '+JSON.stringify(G.spot(ref,y))+'   20 left '+JSON.stringify(G.spot(ref,y,-20))+'   20 right '+JSON.stringify(G.spot(ref,y,20)));
console.log('Views: whole hole [-63, 0, 323, 440]; top half (approach) [-10, 20, 270, 339]; bottom half (tee) [-10, 121, 270, 440]. Keep the 280:319 shape.');
