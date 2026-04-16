import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'  // Keep this import
import { BrowserRouter, Routes, Route } from "react-router-dom"
import AuthContext from './context/AuthContext.jsx'
import AdminContext from './context/AdminContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename="/admin">
    <AuthContext>
      <AdminContext>
        <Routes>
          <Route path="/*" element={<App />} />  {/* Use App instead of AdminApp */}
        </Routes>
      </AdminContext>
    </AuthContext>
  </BrowserRouter>
)