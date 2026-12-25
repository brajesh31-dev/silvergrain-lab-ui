import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const root=JSON.parse(await readFile('package.json')),dirs=Object.keys(root.exports).map(x=>x.slice(2));let assets=0;
for(const d of dirs){const p=JSON.parse(await readFile(d+'/package.json'));assert.equal(p.name,'@brajesh31-dev/silver-'+d);assert.equal(p.exports['.'],'./'+d+'.js');assert.ok(p.files.includes('art'));for(const f of [d+'.js',d+'.css','index.html','demo.css','README.md','LICENSE','NOTICE.md'])assert.ok((await stat(d+'/'+f)).size>0);execFileSync(process.execPath,['--check',d+'/'+d+'.js']);for(const f of await readdir(d+'/art')){const bytes=await readFile(d+'/art/'+f);assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');assets++}}
assert.equal(dirs.length,36);assert.equal(assets,108);execFileSync(process.execPath,['--check','gallery.js']);console.log(dirs.length+' components, '+assets+' original WebP assets validated');
