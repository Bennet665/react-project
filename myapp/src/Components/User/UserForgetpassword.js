import React, { useState } from 'react'
import '../Assets/Styles/UserForgetpassword.css'

function Forgetpassword() {
    const[password, setpassword]=useState()
    const[confirmpassword, setconfirmpassword]=useState()
    const[message, setmessage]=useState()
  
    const Change=((e)=>{
      setpassword(e.target.value)
    })
    const Change1=((e)=>{
      setconfirmpassword(e.target.value)
    })
    const handlesubmit=((e)=>{
      e.preventDefault();
      if (!password || !confirmpassword) {
        const msg = 'Both fields are required';
        setmessage(msg);
        alert(msg);
      }
      else if (password !== confirmpassword) {
        const msg = 'password do not match';
        setmessage(msg);
        alert(msg);
      } else {
        const msg = 'Password reset successful';
        setmessage(msg);
        alert(msg);
      }
    })
  return (
    <div className='box2'>
    <form onSubmit={handlesubmit}>
        <h2>Reset Password</h2>
        <br/>
        <label>
          <p>Email ID</p>
          <input type='email' placeholder='Enter email' onChange={Change}/>
        </label>
        <br/>
        <label>
          <p>Password</p>
          <input type='password' placeholder='Enter password' onChange={Change}/>
        </label>
        <br/>
        <label>
          <p>Confirm Password</p>
          <input type='password' placeholder='confirm password' onChange={Change1}/>
        </label>
        <br/>
        <button type='submit' className="reset-button">Reset password</button>
        {message && <p>{message}</p>}
    </form>
    </div>
  )
}

export default Forgetpassword