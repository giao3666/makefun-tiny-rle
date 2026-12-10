import x from'fs'
let[f]=x.readdirSync('/input');x.writeFileSync('/output/'+f.slice(0,-2)+'out',(''+x.readFileSync('/input/'+f)).trim().split(/\s+/).slice(1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join`\n`)
