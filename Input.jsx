import React, { useEffect, useRef } from 'react'

const Input = ({ input , setInput }) => {
    const inputRef = useRef(null) ;
    useEffect(() => {
      inputRef.current.focus()
    }, [])
    
    return (
        <div className='flex justify-center items-center'>
            <textarea cols="20" rows="4" value={input} placeholder='Type Here...' onChange={(e)=> setInput(e.target.value)}  className='w-sm border m-auto rounded-md ' ref={inputRef}></textarea>
        </div>
    )
}

export default Input