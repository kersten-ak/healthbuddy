import {build} from 'esbuild'
import {cpSync,readFileSync,writeFileSync} from 'node:fs'
cpSync('public','docs',{recursive:true})
await build({
 external:['/*.png','/*.jpg'],entryPoints:['pages/main.tsx'],outfile:'docs/health.js',bundle:true,minify:true,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},
 plugins:[{name:'pages',setup(b){
 b.onLoad({filter:/[\\/](app|lib)[\\/][^\\/]+\.tsx?$/},({path})=>({
 loader:'tsx',contents:readFileSync(path,'utf8')
 .replaceAll('with my signed-in account in Health Buddy and its Neo4j database','encrypted in this browser only')
 .replaceAll('Graph sync is pending.','Encrypted in this browser only.')
 .replace(/(["'`])\/(favicon\.svg|sprout\/|scanner\.png|recognition|food\.tflite|labels-en\.txt|[a-z]+\.jpg)/g,'$1/healthbuddy/$2')
 }))
 }}]
})

writeFileSync('docs/health.css',readFileSync('docs/health.css','utf8').replaceAll('url(/','url(./'))
