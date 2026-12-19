import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import Buddy from '../app/buddy'
import {emptyProfile,schema} from '../lib/health'
import {assess} from '../lib/assess'
import '../app/globals.css'
import '../app/tracker.css'
import './login.css'

const utf=new TextEncoder()
const bytes=(n:number)=>crypto.getRandomValues(new Uint8Array(n))
const json=(body:unknown,status=200)=>Response.json(body,{status})
const network=window.fetch.bind(window)
async function unlock(username:string,password:string,register:boolean){
 const id='healthbuddy:v1:'+username
 const original=localStorage.getItem(id)
 if(register===!!original)throw Error()
 const record=original?JSON.parse(original):{salt:Array.from(bytes(16))}
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:new Uint8Array(record.salt),iterations:600000,hash:'SHA-256'},
  await crypto.subtle.importKey('raw',utf.encode(password),'PBKDF2',false,['deriveKey']),
  {name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const additionalData=utf.encode(id)
 let snapshot=original
 let state=original?JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt(
  {name:'AES-GCM',iv:new Uint8Array(record.iv),additionalData},key,new Uint8Array(record.payload)))):{data:emptyProfile(username),version:0}
 async function save(next:typeof state){
  const iv=bytes(12)
  const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData},key,utf.encode(JSON.stringify(next)))
  const value=JSON.stringify({salt:record.salt,iv:Array.from(iv),payload:Array.from(new Uint8Array(encrypted))})
  await navigator.locks.request(id,()=>{
   if(localStorage.getItem(id)!==snapshot)throw Error()
   localStorage.setItem(id,value)
   snapshot=value
   state=next
  })
 }
 if(register)await save(state)
 window.fetch=async(input,opts)=>{
  if(typeof input!=='string'||!input.startsWith('/api/'))return network(input,opts)
  const path=input.split('?')[0]
  if(path==='/api/state'){
   if(opts?.method==='PUT'){
    const {data,version}=JSON.parse(String(opts.body))
    if(version!==state.version)return json({error:'Sign in again to refresh your profile.'},409)
    try{await save({data:schema.parse(data),version:version+1})}
    catch{return json({error:'Save failed. Check browser storage or sign in again if another tab changed your profile.'},409)}
   }
   return json({...state,backend:'Encrypted in this browser',vision:false,billing:false,plus:false,payments:[]})
  }
  if(path==='/api/assessment'){
   const {food,day,verified}=JSON.parse(String(opts?.body))
   return json({...assess(emptyProfile(''),food,day,verified),personalized:false})
  }
  if(path==='/api/product')return product(new Request(new URL(input,location.origin)))
  return json({error:'This feature needs a server connection and is unavailable here.'},503)
 }
 document.addEventListener('submit',e=>{
  if((e.target as HTMLFormElement).getAttribute('action')==='/api/session'){e.preventDefault();location.reload()}
 })
}
function App(){
 const [open,setOpen]=useState(false),[create,toggle]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState('')
 if(open)return <Buddy/>
 return <main className="gate"><section>
 <img src="./favicon.svg" width="56" alt=""/><h1>Health Buddy</h1>
 <p>{create?'Create a profile in this browser':'Sign in to your profile'}</p>
 <form onSubmit={async e=>{
  e.preventDefault()
  const fields=new FormData(e.currentTarget)
  setBusy(true);setMessage('')
  try{await unlock(String(fields.get('user')).toLowerCase(),String(fields.get('password')),create);setOpen(true)}
  catch{setMessage(create?'Choose a different username or check browser storage.':'Check your username and password and use the browser where you registered.')}
  finally{setBusy(false)}
 }}>
 <label>Username<input name="user" autoComplete="username" pattern="[a-zA-Z0-9_.\-]{3,32}" placeholder="3–32 letters, numbers, dots, - or _" required/></label>
 <label>Password<input type="password" name="password" autoComplete={create?'new-password':'current-password'} minLength={12} maxLength={128} placeholder="At least 12 characters" required/></label>
 {message&&<p role="alert">{message}</p>}
 <button disabled={busy} className="solid">{busy?'Please wait…':create?'Create profile':'Sign in'}</button>
 <button disabled={busy} type="button" className="link" onClick={()=>{toggle(!create);setMessage('')}}>{create?'Back to sign in':'Create a new profile'}</button>
 </form><aside>Profiles are encrypted in this browser only. No cloud sync or password recovery. Clearing site data deletes your profile.</aside>
 </section></main>
}
createRoot(document.getElementById('root')!).render(<App/>)

import {keys,type Facts} from '@/lib/health'
async function product(request:Request){
 
 const code=new URL(request.url).searchParams.get('code')||''
 if(!/^\d{8,14}$/.test(code))return json({error:'Check the barcode digits.'},400)
 try{
  const url='https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields=product_name,brands,quantity,ingredients_text,ingredients_text_en,ingredients_text_hi,ingredients_text_de,nutriments,nutrition_data_per,serving_size,allergens_tags,traces_tags'
  const r=await fetch(url,{headers:{'User-Agent':'HealthBuddyDemo/1.0 ('+new URL(request.url).origin+')'},signal:AbortSignal.timeout(9500)})
  const p=((await r.json()) as any)?.product
  if(!r.ok||!p)throw Error()
  const m=p.nutriments||{},facts:Facts={}
  const names=['energy-kcal','proteins','carbohydrates','fat','sugars','sodium','added-sugars']
  const basis=p.serving_size&&m['energy-kcal_serving']!=null?'serving':'100g'
  keys.forEach((k,i)=>{const v=m[names[i]+'_'+basis];if(typeof v==='number'&&v>=0)facts[k]=+(v*(k==='sodium'?1000:1)).toFixed(3)})
  const listing=[p.ingredients_text_en,p.ingredients_text_de,p.ingredients_text_hi,p.ingredients_text].filter(Boolean)[0]||''
  const extra=(name:string)=>p[name]?.map((v:string)=>v.replace(/^..:/,'')).join(', ')
  return json({name:[p.brands,p.product_name,p.quantity].filter(Boolean).join(' · ').slice(0,120),measure:basis==='100g'?'100 g or 100 ml':String(p.serving_size).slice(0,90),facts,ingredients:[listing,extra('allergens_tags')?'Contains '+extra('allergens_tags'):'',extra('traces_tags')?'May contain '+extra('traces_tags'):''].filter(Boolean).join('\n').slice(0,6000)})
 }catch{return json({error:'No verified match. Photograph the label or enter the details below.'},404)}
}

