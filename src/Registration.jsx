import React from 'react'
import { useNavigate } from 'react-router-dom'

function Registration() {
  const navigate =useNavigate()
  const handle =()=>{
    navigate("/Login")

  }
  return (
    <div>
      <h1>REGISTRATION</h1>
      
      <input type='text' placeholder='Enter your name'/>
      <br/>
      <br/>
      <input type='text' placeholder='Password'/>
      <br/>
      <br />
      <button onClick={handle} >Register</button>

    </div>
  )
}

export default Registration