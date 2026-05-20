
import React from 'react'
import { Routes, Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Customer from './pages/Customers'
import CreateInvoice from './pages/CreateInvoice'
import Invoices from './pages/Invoices'
import MLAnalytics from './pages/MLanalytics'
import Login from './pages/Login'
import Register from './pages/Register'
import Inventory from './pages/Inventory'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import { Toaster } from 'react-hot-toast';


function App() {
  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
       <Route path="/" element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } />
  <Route path="/profile" element={
    <ProtectedRoute>
     <Profile/>
    </ProtectedRoute>
  } />
        <Route path='/customer' element={<Customer/>}/>
        <Route path='/create-invoice' element={<CreateInvoice/>}/>
        <Route path='/invoice' element={<Invoices/>}/>
        <Route path='/ML' element={<MLAnalytics/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/inventory' element={<Inventory/>}/>
      </Routes>
      
    </div>
  )
}

export default App
