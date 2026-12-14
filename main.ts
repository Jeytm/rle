f=require('fs');[i]=f.globSync('/in*/*')
f.writeFileSync(`/output${i.slice(6,-2)}out`,`${f.readFileSync(i)}`.replace(/([A-Z])\1*|\d+\n/g,(m,c)=>c?m.length+c:''))