import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import BiometricsProvider from './context/BiometricsProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BiometricsProvider>
      <App />
    </BiometricsProvider>
  </StrictMode>,
)
