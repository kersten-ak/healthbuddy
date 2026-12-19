import {env} from 'cloudflare:workers'
import {randomBytes,pbkdf2,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {cookies} from 'next/headers'
import {cookieName,hashToken} from '../../auth'
const derive=promisify(pbkdf2)
const random=()=>randomBytes(32).toString('hex')
export async function POST(req:Request){
 const origin=new URL(req.url).origin
 if(req.headers.get('origin')!==origin || !req.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))return new Response(null,{status:403})
 const go=(path:string,cookie?:string)=>new Response(null,{status:303,headers:{
   Location:origin+path,'Cache-Control':'no-store',...(cookie!==undefined?{'Set-Cookie':cookieName+'='+cookie+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+(cookie?28800:0)}:{})
 }})
 const db=env.DB!, body=await req.formData(), action=body.get('action')
 if(action==='logout'){
   const token=(await cookies()).get(cookieName)?.value
   if(token)await db.prepare('DELETE FROM hb_sessions WHERE digest=?').bind(hashToken(token)).run()
   return go('/login','')
 }
 const name=String(body.get('username')||'').trim().toLowerCase()
 const password=String(body.get('password')||'')
 const fail=()=>go('/login?error=1')
 if(!['login','register'].includes(String(action))||!/^[-a-z0-9_.]{3,32}$/.test(name)||password.length<12||password.length>128)return fail()
 const now=Date.now(), windowId=Math.floor(now/600000)
 const key=hashToken((req.headers.get('cf-connecting-ip')||'local')+':'+windowId)
 const limit=await db.prepare('INSERT INTO hb_limits VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET attempts=attempts+1 RETURNING attempts').bind(key,now+600000).first<{attempts:number}>()
 if(!limit||limit.attempts>30)return go('/login?error=limit')
 const row=await db.prepare('SELECT * FROM hb_accounts WHERE username=?').bind(name).first<{id:string,salt:string,digest:string}>()
 const salt=row?.salt||random()
 const digest=await derive(password,salt,600000,32,'sha256')
 let id=row?.id
 if(action==='register'){
   if(row)return fail()
   id=crypto.randomUUID()
   const result=await db.prepare('INSERT OR IGNORE INTO hb_accounts VALUES (?,?,?,?)').bind(name,id,salt,digest.toString('hex')).run()
   if(!result.meta.changes)return fail()
 }else if(!row||!timingSafeEqual(digest,Buffer.from(row.digest,'hex')))return fail()
 const token=random()
 await db.batch([
   db.prepare('DELETE FROM hb_sessions WHERE expires<=?').bind(now),
   db.prepare('DELETE FROM hb_limits WHERE expires<=?').bind(now),
   db.prepare('INSERT INTO hb_sessions VALUES (?,?,?)').bind(hashToken(token),id!,now+28800000)
 ])
 return go(body.get('plus')==='1'?'/plus':'/',token)
}
