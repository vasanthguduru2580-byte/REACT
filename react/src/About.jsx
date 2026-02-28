import React from "react"
import { useNavigate } from 'react-router-dom'
const About = ()=> {
    let navigate=useNavigate()
    function prev(){navigate('/')} 
    function next(){navigate('/signup')} 
    return(<div>
            <h1>this is About page content</h1>
            <p>Lorem ipsum dolor</p>
            <button onclick={prev}>prev</button>
            <button onclick={next}>Next</button>
        </div>
    )
}
export default About;