import {spawnSync} from 'node:child_process';
const files=['app.js','contributors.js','scripts/build-data.mjs','scripts/enrich-github.mjs','scripts/validator.mjs','scripts/validate-changed-profiles.mjs'];
let failed=false;
for(const file of files){
  const result=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});
  if(result.status!==0){failed=true;console.error(result.stderr||result.stdout||('Syntax check failed: '+file));}
  else console.log('PASS syntax: '+file);
}
if(failed)process.exit(1);
