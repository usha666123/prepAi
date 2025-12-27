import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './login'
import Signup from './signup'
import Home from './Home'
import Dashboard from './Dashboard'



function App() {
  const [login,setLogin]=useState(false);
  const [reg,setreg]=useState(false);
  return (
    <div>
      {reg && <Signup />}
      {login && <Login />}
      
    </div>
  )
}

export default App
