const fs0=require('fs');const NAME=process.argv[2];
new Function('require','process','NAME',['lib.js','engine.js',...fs0.readdirSync('.').filter(f=>/^eps.*\.js$/.test(f)).sort(),'main.js'].map(f=>fs0.readFileSync(f,'utf8')).join('\n'))(require,process,NAME);
