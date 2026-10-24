import { useState } from 'react'
import assets from '../../assets/assets'
import './Login.css'
import background from '../../assets/background.png' 

const Login = () => {


    const [currState,setCurrState]=useState("Sign Up"); 

  return (
<div className="login"  style={{ backgroundImage: `url(${background})` }}>
        <img src={assets.logo_big} alt="" className='logo' /> 
        <form className="login-form" > 
            <h2>{currState}</h2> 
            {currState==="Sign Up"?<input type="name" placeholder='username' className='form-input' required/>:null}  
            <input type="email" placeholder='Email Address' className='form-input' required /> 
            <input type="password" placeholder='Enter password' className='form-input' required /> 
            <button type="submit" >{currState==="Sign Up"?"Create account":"Login Now "}</button> 
            
    <div className='login-term'>
     <input type='checkbox' />
     <p>Agree to the terms of use & privacy policy for our services</p>
    </div>

    <div className='login-forgot'>
        {currState==="Sign Up"
        ?<p className='login-toggle'>Already have an account? <span onClick={()=>setCurrState("Login")}>Login Here</span> </p> 
        :<p className='login-toggle'>Create an account <span onClick={()=>setCurrState("Sign Up")}>Click Here</span> </p> 
        }  


    </div>
        </form>
</div>
  )
}

export default Login 