import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div>
       <div className= 'container'>
        <dev className='form-container'>
            <dev className='form-toggle'>
                <button className={isLogin ? 'active' :""} onClick={() => setIsLogin
                 (true)}>Login</button>
                <button className={!isLogin ? 'active' :""} onClick={()=> setIsLogin
                (false)}>SignUp</button>

            </dev>
            {isLogin ?<>
            <div className='form'> 
              <h2>Login Form</h2>
              <input type='email' placeholder='Email'/>
              <input type='password' placeholder='Password'/>
              <a href='#'>Forgot Password?</a>
              <button>Login</button>
              <p>Not a Member?<a href='#' onClick={()=> setIsLogin(false)}>SignUp now
              </a></p>
            </div>
            </> : <>
            <div className='form'>
          <h2>Signup Form</h2>
              <input type='email' placeholder='Email'/>
              <input type='password' placeholder='Password'/>
              <input type='password' placeholder='Confirm Password'/>
              </div>

              </>}
        </dev>

    </div>
    </div>
      
      
      
      
   
  );
}

export default App
