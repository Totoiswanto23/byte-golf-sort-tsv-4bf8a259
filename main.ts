import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
let f=d("/input")[0],a=(r("/input/"+f)+"").split("\n")
a.pop()
a=a.map(x=>[x.split("\t")[1].replace(/\d+/g,m=>(BigInt(m)+"").padStart(99,0)),x])
 .sort((p,q)=>p[0]<q[0]?-1:p[0]>q[0])
 .map(x=>x[1])
w("/output/"+f.slice(0,-2)+"out",a.join("\n")+"\n")
