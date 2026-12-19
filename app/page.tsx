import Buddy from './buddy'
import {requireUser} from './auth'
export const dynamic='force-dynamic'
export default async function Page(){
 await requireUser('/')
 return <Buddy/>
}

