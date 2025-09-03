import React from 'react'

const Sentence = ({ sentence }) => {
    return (
        <div className='text-center mb-4 text-xl font-semibold mt-4'>
            <h2 className='text-purple-900 font-extrabold'>Typing Speed Checker</h2>
            {sentence}
        </div>
    )
}

export default Sentence