import { createRoot } from 'react-dom/client'
import '@fontsource/bangers/latin-400.css'
import '@fontsource/comic-neue/latin-700.css'
import './creative.css'
import { Creative } from './Creative'

createRoot(document.getElementById('root')!).render(<Creative />)
