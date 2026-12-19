import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Tracker,blank} from '../../app/tracker'
import {tracking,type Tracking} from '../../lib/coach'

const key='sprout.tracker.v1'
function DeviceTracker(){
 const [data,setData]=useState(()=>{
  try{return tracking.parse(JSON.parse(localStorage.getItem(key)||'null'))}catch{return blank}
 })
 async function save(next:Tracking){
  try{
   localStorage.setItem(key,JSON.stringify(tracking.parse(next)))
   setData(next)
   return true
  }catch{return false}
 }
 return <Tracker data={data} save={save}/>
}
const host=document.createElement('div')
host.id='health-goals'
const picks=document.getElementById('picks')!
picks.insertBefore(host,picks.firstChild)
createRoot(host).render(<DeviceTracker/>)


