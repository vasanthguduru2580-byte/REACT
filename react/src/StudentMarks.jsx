import React from 'react'
import { useParams} from 'react-router-dom'
import { useRef } from 'react'
const studentMarks = () => {
    let name=useRef()
    function click() {
        let a=name.current.style
        a.color="red"
        a.backgroundcolor="aqua"
    }
    let {studentmarks}=useParams()
    return(<div>
            <h1 refstudentMarks{studentMarks}</h1>
        </div>
    )
}
export default StudentMarks