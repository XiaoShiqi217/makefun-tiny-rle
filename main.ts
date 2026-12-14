import fs from'fs'
process.umask(18)
try{fs.mkdirSync('/output')}catch{}
fs.globSync('/input/{*,.*}.in').map(f=>fs.writeFileSync(`/output${f.slice(6,-2)}out`,(fs.readFileSync(f)+'').match(/[A-Z]+/g).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)+`
`).join``))