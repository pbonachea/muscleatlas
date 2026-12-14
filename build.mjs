import {cp,mkdir,readFile,readdir,rm,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
await rm('dist',{recursive:true,force:true}); await mkdir('dist');
const jsFiles=(await readdir('src')).sort();
const icons=(await readdir('icons')).sort().map(x=>'icons/'+x);
const inputs=['index.html','manifest.webmanifest','sw.template.js',...jsFiles.map(x=>'src/'+x),...icons];
const hash=createHash('sha256');
for(const f of inputs){hash.update(f+'\0');hash.update(await readFile(f));}
const version=hash.digest('hex').slice(0,12), release='release/'+version;
for(const x of ['manifest.webmanifest','src','icons']) await cp(x,'dist/'+x,{recursive:true});
await mkdir('dist/release');
await cp('src','dist/'+release,{recursive:true});
const html=(await readFile('index.html','utf8')).replaceAll('./src/','./'+release+'/');
await writeFile('dist/index.html',html);
const list=['./','./index.html','./manifest.webmanifest',...icons.map(f=>'./'+f),...jsFiles.map(f=>'./'+release+'/'+f)];
await writeFile('dist/sw.js',(await readFile('sw.template.js','utf8')).replace('__VERSION__',version).replace('__FILES__',JSON.stringify(list)));
await writeFile('dist/.nojekyll','');
console.log('MuscleAtlas build '+version+': '+list.length+' offline assets');
