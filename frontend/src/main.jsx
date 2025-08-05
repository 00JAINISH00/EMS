import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import AuthContextProvider from './context/AuthCountext.jsx' // ✅ Correct import (filename and name)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthContextProvider>  {/* ✅ Context wrapper */}
      <App />
    </AuthContextProvider>
  </React.StrictMode>
)
