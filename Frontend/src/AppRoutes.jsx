import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Home from './pages/general/Home'
import ProtectedRoute from './ProtectedRoute'
import Interview from './features/pages/Interview'
import Report from './features/pages/Report'

const AppRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/' element={
                <ProtectedRoute>
                    <Home/>
                </ProtectedRoute>
                }/>
            <Route path='/interview' element={
                <ProtectedRoute>
                    <Interview/>
                </ProtectedRoute>
                }/>
            <Route path='/report' element={
                <ProtectedRoute>
                    <Report/>
                </ProtectedRoute>
                }/>
        </Routes>
    </div>
  )
}

export default AppRoutes