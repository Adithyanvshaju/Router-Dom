import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  
    const navigate =useNavigate()
  const handleClick =()=>{
    navigate("/Home")

  }
  return (
    <div>
      <h1>LOGIN</h1>
      
      <input type='text' placeholder='Enter your username'/>
      <br/>
      <br/>
      <input type='text' placeholder='Login'/>
      <br/>
      <br />
      <button onClick={handleClick} >Login</button>

    </div>
  )
}

export default Login