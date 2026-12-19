'use client'
import React,{useState} from 'react'
import {metrics,type Tracking} from '../lib/coach'
import {stamp,type Data} from '../lib/health'

const units=['mmHg','mg/dL','%','mg/dL','mg/dL','g/day']
export const blank:Tracking={selected:'Blood pressure',targets:{},entries:[],replies:[]}
export function progress(start:number,value:number,target:number){
 const distance=Math.abs(start-target)
 return distance===0?(value===target?100:0):Math.max(0,Math.min(100,Math.round(100*(1-Math.abs(value-target)/distance))))
}
type Props={data:Tracking,save:(next:Tracking)=>Promise<boolean>,profile?:Data,busy?:boolean}
export function Tracker({data,save,profile,busy}:Props){
 const [metric,choose]=useState(data.selected)
 const [panel,show]=useState(''),[error,fail]=useState(''),[pending,wait]=useState(false)
 const [question,ask]=useState('')
 const today=stamp(),unit=units[metrics.indexOf(metric)],bp=metric===metrics[0]
 const target=data.targets[metric]
 const entries=data.entries.map((e,i)=>({...e,i})).filter(e=>e.metric===metric).reverse().sort((a,b)=>b.day.localeCompare(a.day))
 const readings=entries.filter(e=>e.values).map(e=>({day:e.day,values:e.values!}))
 for(const r of profile?.readings||[])if(r.type===metric&&(!bp||r.low)&&r.when.slice(0,10)<=today)
  readings.push({day:r.when.slice(0,10),values:bp?[r.value,r.low!]:[r.value]})
 readings.sort((a,b)=>b.day.localeCompare(a.day))
 const latest=readings[0],start=readings[readings.length-1]
 const replies=data.replies.filter(r=>r.metric===metric)
 const locked=pending||busy
 function toggle(name:string){fail('');show(panel===name?'':name)}
 async function commit(changes:Partial<Tracking>){
  if(await save({...data,...changes,selected:metric})){show('');fail('');return true}
  fail('Could not save. Check storage or reload and try again.')
  return false
 }
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const f=new FormData(e.currentTarget),field=(key:string)=>String(f.get(key)||'').trim()
  const values=(bp?['first','second']:['first']).map(k=>Number(field(k)))
  if(bp&&values.some(Boolean)&&(!values[1]||values[0]<=values[1]))return fail('Enter both numbers with systolic above diastolic.')
  if(panel==='target')return commit({targets:{...data.targets,[metric]:values}})
  const food=field('food'),fitness=field('fitness')
  if(!food&&!fitness&&!values[0])return fail('Add a reading or a routine change.')
  return commit({entries:[...data.entries,{metric,day:field('day'),values:values[0]?values:undefined,food,fitness}]})
 }
 async function help(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault()
  const share=new FormData(e.currentTarget).has('share')
  const context=share?JSON.stringify({metric,unit,target,start,readings:readings.slice(0,5),changes:entries.slice(0,5)}):''
  wait(true);fail('')
  try{
   const local=!profile,android=location.hostname==='appassets.androidplatform.net'
   const r=await fetch((android?'http://127.0.0.1:4174':'')+'/api/coach',{method:'POST',headers:{'Content-Type':'application/json',...(local?{'X-Sprout':'demo'}:{})},body:JSON.stringify({question,context})})
   const x=await r.json() as {answer?:string,error?:string}
   if(!r.ok||!x.answer)return fail(x.error||'AI unavailable.')
   if(await commit({replies:[{metric,day:stamp(),question,answer:x.answer},...data.replies].slice(0,30)}))ask('')
  }catch{fail('Could not reach the AI service. Check your connection.')}
  finally{wait(false)}
 }
 const scores=latest&&target?target.map((v,i)=>progress(start.values[i],latest.values[i],v)):[]
 const score=scores.length?Math.min(...scores):undefined
 return <section className="goalTrack" aria-label="Health goal tracker">
 <fieldset disabled={locked}>
 <div className="gtRow"><h2>Health goals</h2><button type="button" onClick={()=>toggle('ai')}>✦ Ask AI</button></div>
 <div className="gtTabs">{metrics.map(m=><button type="button" key={m} aria-pressed={metric===m} onClick={()=>{choose(m);show('');fail('')}}>{m}</button>)}</div>
 <div className="gtSummary">
 <div className="gtRing" style={{background:'conic-gradient(#117957 '+(score||0)+'%,#d7e9df 0)'}}><strong>{score==null?'—':score+'%'}</strong></div>
 <div style={{flex:1}}><b>{metric} · {unit}</b>
 <div className="gtStats">{[['Start',start?.values],['Latest',latest?.values],['Target',target]].map(([label,v])=><div key={String(label)}><small>{label}</small><strong>{Array.isArray(v)?v.join('/'):'—'}</strong></div>)}</div>
 <small>{!target?'Set a personal target agreed with your clinician.':!latest?'Log a starting reading to measure progress.':latest.day+' · '+(bp?'Systolic '+scores[0]+'% · Diastolic '+scores[1]+'%':'Progress toward target')}</small></div>
 <div className="gtActions"><button className="gtPrimary" onClick={()=>toggle('log')}>＋ Log change</button><button onClick={()=>toggle('target')}>{target?'Edit':'Set'} target</button></div>
 </div>
 {(panel==='log'||panel==='target')&&<form key={metric+panel} onSubmit={submit}>
 <b>{panel==='target'?'Your target':'Reading or routine change'} · {unit}</b>
 <div className="gtFields">
 {panel==='log'&&<label>Date<input name="day" type="date" required defaultValue={today} max={today}/></label>}
 {(bp?['Systolic','Diastolic']:[metric]).map((name,i)=><label key={name}>{name}<input type="number" name={i?'second':'first'} step="0.1" min="0.1" max={metric==='Body fat'?100:10000} required={panel==='target'} defaultValue={panel==='target'?target?.[i]:undefined}/></label>)}</div>
 {panel==='log'&&<div className="gtFields"><label>Food change<input name="food" maxLength={200} placeholder="What changed in your meals?"/></label><label>Fitness change<input name="fitness" maxLength={200} placeholder="Activity and duration"/></label></div>}
 <button className="gtPrimary">Save {panel==='target'?'target':'change'}</button> <button type="button" onClick={()=>toggle(panel)}>Cancel</button></form>}
 {panel==='ai'&&<form onSubmit={help}><label>Ask about your habits<textarea required maxLength={500} value={question} onChange={e=>ask(e.target.value)} placeholder="What patterns do you see in my routine?"/></label>
 <label><input type="checkbox" name="share"/> Include this goal, starting reading and up to five recent readings and changes</label>
 <small>Your question and any included data go to OpenRouter and its model provider. Avoid identifying details. The tracker keeps the last 30 answers. For general guidance only. Discuss medical decisions with your clinician.</small>
 <button className="gtPrimary" disabled={!question.trim()}>{pending?'Asking…':'Send question'}</button></form>}
 {error&&<p role="alert">{error}</p>}
 {replies.length>0&&<details key={replies.length} open><summary>AI notes · {replies.length}</summary>{replies.map((r,i)=><article key={i}><small>{r.day} · AI guidance</small><b>{r.question}</b><p>{r.answer}</p><button onClick={()=>commit({replies:data.replies.filter(a=>a!==r)})}>Remove answer</button></article>)}</details>}
 <details><summary>Progress history · {entries.length} changes</summary>
 <small>Progress measures how much of the original gap to your current target has closed. Passing the target increases the gap again. Blood pressure shows the lower of the two percentages.</small>
 {entries.map(e=><article key={e.i}><b>{e.day} {e.values&&' · '+e.values.join('/')+' '+unit}</b>{e.food&&<p>Food · {e.food}</p>}{e.fitness&&<p>Fitness · {e.fitness}</p>}<button onClick={()=>commit({entries:data.entries.filter((_,i)=>i!==e.i)})}>Remove change</button></article>)}
 {profile&&(bp||metric==='Blood glucose')&&<small>Also includes readings from Health profile. Manage those measurements there.</small>}
 </details>
 {!profile&&<small>Tracker saved on this device, including after logout.</small>}
 </fieldset></section>
}

