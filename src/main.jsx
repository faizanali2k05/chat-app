import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { initOneko } from './components/oneko.js';
import onekoGif from './assets/oneko.gif';

function AppWithOneko({ children }) {
  useEffect(() => {
    initOneko(onekoGif)
  }, [])
  return children
}

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConvexProvider client={convex}>
      <AppWithOneko>
        <App />
      </AppWithOneko>
    </ConvexProvider>
  </StrictMode>,
)
