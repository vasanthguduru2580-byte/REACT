import React from 'react'
import ChildB from  './ChildB'
const ChildA=({}) => {
    return(
        <div className='childA'>
            <h1>CHILD-A</h1>
            <ChildB/>
        </div>
    )
}
export default ChildA