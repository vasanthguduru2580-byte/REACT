import React from 'react'
import { Link  } from 'react-router-dom'
import {Outlet} from 'react-router-dom'
const Signup = () => {
    let navigate=useNavigate()
     function prev(){navigate('/about')} 
    function next(){navigate('/contact')} 
    return(
        <div>
            <nav style={{display:'flex',gap:100}}>
                <Link to="login">Login</Link>
                <Link to="register">Register</Link>
            </nav>
            <Outlet/>
        </div>
    )
}