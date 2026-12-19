import {buildSync} from 'esbuild'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const src=readFileSync('pages/main.tsx','utf8')
const code=buildSync({stdin:{contents:"import {emptyProfile,schema} from './lib/health';"+src.slice(src.indexOf('const utf='),src.indexOf('function App()'))+';export {unlock}',loader:'tsx',resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false}).outputFiles[0].text
const storage=new Map()
const window={fetch:globalThis.fetch}
const mod={exports:{}}
new Function('module','window','document','localStorage','navigator',code)(mod,window,{addEventListener(){}},{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},{locks:{request:(k,f)=>f()}})
const {unlock}=mod.exports
const pass=crypto.randomUUID()
await unlock('tester',pass,true)
const read=async()=> (await window.fetch('/api/state')).json()
const {data,version}=await read()
data.profile.name='PrivateName'
data.consentedAt=new Date().toISOString()
const res=await window.fetch('/api/state',{method:'PUT',body:JSON.stringify({data,version})})
assert.equal(res.status,200)
assert.ok(![...storage.values()][0].includes('PrivateName'))
await assert.rejects(unlock('tester','incorrect password',false))
await assert.rejects(unlock('tester',pass,true))
await unlock('tester',pass,false)
assert.equal((await read()).data.profile.name,'PrivateName')
console.log('Profile tests passed')
