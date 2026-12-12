y=require('fs')
y.writeFileSync('/output'+(f=''+y.globSync('/input/*')).slice(6,-2)+'out',(''+y.readFileSync(f)).replace(/^.*\n|(.)\1*/g,(e,c)=>c?e.length+c:''))