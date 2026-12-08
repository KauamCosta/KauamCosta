import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  define: {
    __RESUME_PATHS__: JSON.stringify({
      pt: existsSync('public/resumes/Kauam_Costa_Curriculo_PT.pdf') ? '/resumes/Kauam_Costa_Curriculo_PT.pdf' : null,
      en: existsSync('public/resumes/Kauam_Costa_Resume_EN.pdf') ? '/resumes/Kauam_Costa_Resume_EN.pdf' : null,
    }),
    __PORTRAIT_PATH__: JSON.stringify(existsSync('public/images/kauam-professional.webp') ? '/images/kauam-professional.webp' : '/images/kauam-profile.webp'),
  },
})
