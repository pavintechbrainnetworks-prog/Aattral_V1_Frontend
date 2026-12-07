 import React from 'react'
import Signuppage from '../src/components/signuppage/Signuppage'
import Signinpage from '../src/components/signinpage/Signinpage'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from '../src/components/role/dashboard/Dashboard'
import Samplepage from '../src/components/role/foruser/Samplepage'
import PasswordAssistance from '../src/components/password/PasswordAssistance'
import CreateNewPassword from '../src/components/password/CreateNewPassword'
import HomePage from './components/homepage/HomePage'
import OAuthCallback from './components/oauth/OAuthCallback'
import PrivacyPolicy from './components/legal/PrivacyPolicy'
import TermsOfService from './components/legal/TermsOfService'
import DataDeletion from './components/legal/DataDeletion'

function App() {
  return ( 
    
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signinpage/>} />
        <Route path="/sign-in" element={<Signinpage/>} />
        <Route path="/sign-up" element={<Signuppage/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/sample" element={<Samplepage/>} />
        <Route path="/password-assistance" element={<PasswordAssistance/>} />
        <Route path="/create-new-password" element={<CreateNewPassword/>} />
        <Route path="/oauth-callback" element={<OAuthCallback/>} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
        <Route path="/terms" element={<TermsOfService/>} />
        <Route path="/data-deletion" element={<DataDeletion/>} />
        <Route path="/home" element={<HomePage/>} />
        <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>

      </BrowserRouter>
      
  )

}

export default App