// Adds (or refreshes) courses from the golf live page's course file into golf-holes.js. Existing courses stay.
// Usage: node tools/import-holes.js path/to/courses.json
// The file is prop-card's golf-data/courses.json (github.com/23aatrain/prop-card). Each course becomes ids like "albany-7".
const fs=require('fs'),path=require('path');
const src=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),file=path.join(__dirname,'..','golf-holes.js');
let js=fs.readFileSync(file,'utf8');const m=/\/\*DATA\*\/([\s\S]*?)\/\*END\*\//.exec(js),data=JSON.parse(m[1]);
for(const c of src){if(!c.maps||!c.holes)continue;data[c.id]={course:c.course,event:c.event||'',holes:c.holes.map((h,i)=>({par:h[0],yds:h[1],map:c.maps[i]}))};console.log('course '+c.id+' ('+c.course+'): ids '+c.id+'-1 to '+c.id+'-'+c.holes.length)}
js=js.replace(m[0],'/*DATA*/'+JSON.stringify(data)+'/*END*/');fs.writeFileSync(file,js);
