import React from 'react'

const Results = ({ input, sentence, time }) => {
  if (time === 0) {
    return null;
  }
  const correctChars = input.split("").filter((char, index) => char === sentence[index]).length;
  const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 0;

  const wordsTyped = input.length / 5;
  const minutes = time / 60;
  const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;
  return (
    <div>
      <h2>Accuracy : {accuracy}%</h2>
      <h2>WPM : {wpm}</h2>
    </div>
  )
}

export default Results