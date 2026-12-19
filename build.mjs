import {build} from 'esbuild'
import fs from 'node:fs'
fs.cpSync('public','docs',{recursive:true})
await build({entryPoints:['entry.tsx'],alias:{'@':process.cwd()},bundle:true,minify:true,jsx:'automatic',splitting:true,format:'esm',outdir:'docs',loader:{'.png':'file','.woff2':'file','.woff':'file'}})
fs.writeFileSync('docs/index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Health Buddy | Guest</title><link rel="icon" href="./favicon.svg"><link rel="stylesheet" href="./entry.css"></head><body><div id="root"></div><script type="module" src="./entry.js"></script></body></html>')


fs.writeFileSync('docs/.nojekyll','')
