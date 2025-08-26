import React from 'react'
import './App.css'
import UserContext from './context/user-context'
import Login from './components/login'
import Profile from './components/profile'
import UserContextProvider from './context/user-context-provider'

function App() {

  return (
    <UserContextProvider>
    <h1>Mini context api</h1>
    <Login />
    <Profile />
    </UserContextProvider>
  )
}

export default App
