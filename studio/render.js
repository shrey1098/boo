const fs0=require('fs');const NAME=process.argv[2];
new Function('require','process','NAME',['lib.js','engine.js','eps1.js','eps2.js','main.js'].filter(f=>fs0.existsSync(f)).map(f=>fs0.readFileSync(f,'utf8')).join('\n'))(require,process,NAME);
