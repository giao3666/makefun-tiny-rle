import x from'fs'
let[f]=x.readdirSync('/input')
x.writeFileSync(`/output/${f.slice(0,-2)}out`,`${x.readFileSync(`/input/${f}`)}`.match(/[A-Z]+/g).join`\n`.replace(/(.)\1*/g,m=>m.length+m[0]))
