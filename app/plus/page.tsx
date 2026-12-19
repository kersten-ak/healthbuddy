import Buddy from '../buddy'
import {requireUser} from '../auth'
export const dynamic='force-dynamic'
export default async function PlusPage(){
 await requireUser('/plus')
 return <Buddy showPlus/>
}
