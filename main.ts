f=require('fs'),{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],t=''+f.readFileSync(i+'/'+n)
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',t.replace(/.*\n/,'').replace(/(.)\1*/g,q=>q.length+q[0]))
