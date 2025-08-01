import React, { useState } from 'react'
import './Login.css'
import logo from "../../assets/logo.png"
import { Link, useNavigate } from 'react-router-dom'
import netflix_spinner from "../../assets/netflix_spinner.gif"

const Login = () => {

  const [signState, setSignState] = useState("Sign In")

  // Fixes:
  // 1. Define state variables for loading, name, email, and password.
  // 2. Define the user_auth function to handle form submission.
  // 3. Import Link from 'react-router-dom'.
  // 4. Fix the typo "Nedd Help?" to "Need Help?".
  // 5. Remove the Link wrapping the button and handle navigation after successful auth.



  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const user_auth = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate authentication delay
    setTimeout(() => {
      setLoading(false);
      // You can add real authentication logic here
      navigate('/');
    }, 1500);
  };



  

  return (
    loading? <div className="login-spinner">
      <img src={netflix_spinner} alt="" />
    </div> :
    <div className='login'> 
      <img src={logo} className='login-logo' alt="" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form >
          {signState === "Sign Up" ? 
          <input value={name}  
          type="text" placeholder='Your Name' />: <></>}
          <input value={email} type="email" placeholder='Email' />
          <input value={password}  type="password" placeholder='Password' />
          <Link to="/" >
            <button onClick={user_auth} type='submit'>{signState}</button>
          </Link>
          
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Nedd Help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign In"? 
            <p>New to NextFlix? <span onClick={() => {setSignState("Sign Up")}}>Sign Up Now</span></p>:
            <p>Already Have Account? <span onClick={() => {setSignState("Sign In")}}>Sign In Now</span></p>
          }
        </div>
      </div>
    </div>
  )
}

export default Login