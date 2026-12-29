import fs from 'node:fs';
const [inp,out]=process.argv.slice(2);
const lines=fs.readFileSync(inp,'utf8').split('\n');lines.pop();
const last=new Map();lines.forEach((l,i)=>last.set(l,i));
const kept=lines.filter((l,i)=>last.get(l)===i);
fs.writeFileSync(out,kept.join('\n')+(kept.length?'\n':''));
