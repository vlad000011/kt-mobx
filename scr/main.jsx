import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import App from './App'

import { worker } from './api/server'
import { StoreProvider } from './store/StoreContext'

async function enableMocking() {
  await worker.start()
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <StoreProvider>
        <App />
      </StoreProvider>
    </React.StrictMode>
  )
})
