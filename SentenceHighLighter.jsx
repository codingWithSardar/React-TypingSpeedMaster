import React from 'react'

const SentenceHighLighter = ({ sentence, input }) => {
  return (
    <div>
      {sentence.split("").map((char, index) => {
        let color = "";
        if (index < input.length) {
          color = char === input[index] ? 'text-green-800' : 'text-red-800'
        };
        return (
          <span key={index} className={color}>
            {char}
          </span>
        )
      })}
    </div>
  )
}

export default SentenceHighLighter