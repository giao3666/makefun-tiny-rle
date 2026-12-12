import y from'fs'
let[f]=y.globSync('/input/*')
y.writeFileSync(`/output/${f.slice(7,-2)}out`,`${y.readFileSync(f)}`.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))