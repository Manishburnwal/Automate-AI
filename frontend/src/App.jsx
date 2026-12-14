import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import { me } from './features/auth'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'

function App() {
  const dispatch = useDispatch()
  useEffect(()=>{
    const fetch = async ()=>{
      try {
        const data = await me()
        dispatch(setUserData(data))
      } catch (error) {
        console.log(error)
      }
    }
    fetch()
  },[])

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
