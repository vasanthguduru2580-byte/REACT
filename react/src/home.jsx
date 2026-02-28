import React from "react";
import { useNavigate } from 'react-router-dom'
const Home = ()=>{
    let navigate=useNavigate()
    function next() {
        navigate('\about')
    }
    return(
        <div>
            <h1>this is home page content</h1>
            <p>Lorem ipsum color</p>
            <button onClick={next}>Next</button>
        </div>
    )
}
export default Home;