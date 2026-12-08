import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import UserProfile from './components/UserProfile.tsx'
import { initializeTheme } from './lib/theme'

initializeTheme()

const root = document.getElementById('root')!
const app = <StrictMode><UserProfile initialLanguage={document.documentElement.lang.startsWith('pt') ? 'pt' : 'en'} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
