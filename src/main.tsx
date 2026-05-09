import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import ThemeProvider from '@/context/ThemeProvider'
import AppRouter    from '@/router/AppRouter'
import '@/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { borderRadius: '10px', fontSize: '13px' },
        }}
      />
    </ThemeProvider>
  </React.StrictMode>
)