import {createRoot} from 'react-dom/client'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/manrope'
import './app/globals.css'
import Buddy from './app/buddy'
createRoot(document.getElementById('root')!).render(<Buddy/>)
