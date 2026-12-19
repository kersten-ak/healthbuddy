import {env} from 'cloudflare:workers'
import {cookies} from 'next/headers'
import {redirect} from 'next/navigation'
import {createHash} from 'node:crypto'

export const cookieName='__Host-hb_session'
export const hashToken=(value:string)=>createHash('sha256').update(value).digest('hex')
export async function currentUser(){
 const token=(await cookies()).get(cookieName)?.value
 if(!token)return null
 const row=await env.DB!.prepare('SELECT a.id,a.username FROM hb_sessions s JOIN hb_accounts a ON s.account=a.id WHERE s.digest=? AND s.expires>?')
 .bind(hashToken(token),Date.now()).first<{id:string,username:string}>()
 return row?{userId:'local:'+row.id,fullName:row.username,email:''}:null
}
export async function requireUser(path:string){
 if(!await currentUser())redirect(path==='/plus'?'/login?plus=1':'/login')
}
