import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {loadSchema,validateAgainstSchema,assertProfileQuality} from './validator.mjs';
const root=process.cwd();
const base=process.env.GITHUB_BASE_REF?'origin/'+process.env.GITHUB_BASE_REF:'main';
let changed=[];
try{
  changed=execFileSync('git',['diff','--name-only',base+'...HEAD','--','data/profiles'],{cwd:root,encoding:'utf8'})
    .split(/\r?\n/).filter(x=>x.endsWith('.json')&&!path.basename(x).startsWith('_'));
}catch{
  console.log('Changed-profile quality gate skipped: base branch is not available locally.');
  process.exit(0);
}
const schema=await loadSchema(root);
for(const file of changed){
  const profile=JSON.parse(await fs.readFile(path.join(root,file),'utf8'));
  validateAgainstSchema(profile,schema,file);
  assertProfileQuality(profile,file);
  console.log('PASS profile quality: '+file);
}
console.log('Checked '+changed.length+' changed profile file(s).');
