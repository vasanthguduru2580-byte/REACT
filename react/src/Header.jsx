import React from 'react'
import {Link } from 'react-router-dom'
const Header = () => {
let navigate=useNavigate()
    function Click() {
        navigate('/')
    return(
        <div>
        <button onClick={Click}>H</button>
            <nav style={{display:'flex',gap:100}}>
                <Link to="">HOME</Link>
                <Link to="about">ABOUT</Link>
                <Link to="signup">SIGNUP</Link>
            </nav>
        </div>
    )
}
}