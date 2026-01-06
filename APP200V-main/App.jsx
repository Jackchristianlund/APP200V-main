import React, { useEffect, useState } from 'react';
import { SignUp, Login, Homepage, About, Chat, Activities, Profiles } from './pages';
import { Routes, Route } from 'react-router-dom';




const App = () => {

  const[token, setToken] = useState(false)

  if(token){
    sessionStorage.setItem('token',JSON.stringify(token))
  }

  useEffect(() => {
    if(sessionStorage.getItem('token')){
      let data =JSON.parse(sessionStorage.getItem('token'))
      setToken(data)
    }

  }, [])

  return (
    <div>
      <Routes>
        <Route path={'/signup'} element={<SignUp />}/>
        <Route path={'/'} element={<Login setToken={setToken} />}/>
        {token?<Route path={'/homepage'} element={<Homepage token={token} />}/>:""}
        {token?<Route path={'/about'} element={<About token={token} />}/>:""}
        {token?<Route path={'/chat'} element={<Chat token={token} />}/>:""}
        {token?<Route path={'/activities'} element={<Activities token={token} />}/>:""} 
        {token?<Route path={'/profiles'} element={<Profiles token={token} />}/>:""} 
      </Routes>
      
    </div>
  )
}

export default App
