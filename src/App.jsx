import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import { Routes, Route, useNavigate, } from 'react-router-dom'
import Login from "./pages/Login/Login"
import Player from './pages/Player/Player'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {

  

  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/login' element={<Login />}/>
        <Route path='/' element={<Home />}/>
        <Route path='/player/:id' element={<Player />}/>
      </Routes>
       
    </div>
  )
}

export default App