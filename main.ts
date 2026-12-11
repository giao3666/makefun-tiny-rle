import x from'fs'
let[f]=x.globSync('/input/*')
x.writeFileSync(`/output/${f.slice(7,-2)}out`,`${x.readFileSync(f)}`.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))