import React, { useEffect, useState } from 'react'
import Sentence from './Sentence'
import sentences from '../Data/data';
import Input from './Input';
import SentenceHighLighter from './SentenceHighLighter';
import Timer from './Timer';
import Results from './Results';

const App = () => {
    const [sentence, setSentence] = useState("");
    const [input, setInput] = useState("");
    const [time, setTime] = useState(0);
    const [isActive, setIsActive] = useState(false)
    // Display Sentence Logic
    useEffect(() => {
        setSentence(sentences[Math.floor(Math.random() * sentences.length)]);
    }, []);

    useEffect(() => {
        let interval;
        if (isActive) {
            interval = setInterval(() => {
                setTime((prev) => prev + 1)
            }, 1000);
        }
        return ()=> clearInterval(interval)
    }, [isActive])


    useEffect(() => {
      if (input.length === 1 && !isActive){
        setIsActive(true)
      }
      if (input === sentence){
        setIsActive(false)
      }
    }, [input , sentence , isActive])
    
    return (
        <div>
            <Timer time={time}/>
            <Sentence sentence={sentence} />
            <Input input={input} setInput={setInput} />
            <SentenceHighLighter sentence={sentence} input={input} />
            <Results input={input} sentence={sentence} time={time}/>
        </div>
    )
}

export default App