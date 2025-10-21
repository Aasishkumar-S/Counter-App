import React from 'react'
import { useState } from 'react'

const Hideshow = () => {
    const [isVissible,setVissible] = useState(false)
    function toggleVissiblity(){    
        setVissible(!isVissible)

    }
  return (
    <div>
        <button onClick={toggleVissiblity}>
            {isVissible? 'Hide ' : 'Show '}message

        </button>
        {isVissible && <p>This is the message</p>}

      
    </div>
  )
}

export default Hideshow
