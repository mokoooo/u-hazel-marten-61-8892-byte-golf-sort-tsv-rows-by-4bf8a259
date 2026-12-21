process.umask(0);f=require('fs');({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env)
n=f.readdirSync(i)[0];c={}
t=s=>c[s]??=s.split('	')[1].replace(/\d+/g,d=>d.padStart(99,0))
f.writeFileSync(o+'/'+n.replace(/in$/,'out'),f.readFileSync(i+'/'+n,'utf8').slice(0,-1).split('\n').sort((a,b)=>t(a)<t(b)?-1:t(a)>t(b)).join('\n')+'\n')