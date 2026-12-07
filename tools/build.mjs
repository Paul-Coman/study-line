// Builds web/index.html (the PWA, also published as the Claude artifact) from src/.
import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const rd=p=>fs.readFileSync(path.join(root,p),'utf8');
const ls=d=>fs.readdirSync(path.join(root,d)).sort();
const css=ls('src/css').map(f=>rd('src/css/'+f).trimEnd()).join('\n');
const kt={};for(const f of ls('runner/playground'))if(f.endsWith('.kt'))kt[f.slice(0,-3)]=rd('runner/playground/'+f);
const js=ls('src/js').map(f=>{let s=rd('src/js/'+f).trimEnd();if(f.startsWith('42-'))s='const KT='+JSON.stringify(kt)+';\n'+s;return s}).join('\n');
const out=rd('src/shell.html').replace('/*@CSS*/',()=>css).replace('/*@JS*/',()=>js);
fs.writeFileSync(path.join(root,'web/index.html'),out);
console.log('web/index.html',out.length,'bytes');
