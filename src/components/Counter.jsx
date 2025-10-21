import React from 'react'
import { useState } from 'react'
import './count.css'

const Counter = () => {
    const [count,setCount] = useState(0)
    function add(){
        setCount((a)=>{return (a+1)})
    }
    function sub(){
        
        setCount((a)=>{
            if(a>1){
                return a-1
            }
            else{
                return 0
            }
        })
    }
    function reset(){
        setCount((a)=>{return a=0})
    }

  return (
    <div className='container'>
      <p>Count: {count}</p>  
        <button onClick={sub}>-</button>
        <button onClick={reset}>Reset</button>
        <button onClick={add}>+</button>


    </div>
  )
}

export default Counter
