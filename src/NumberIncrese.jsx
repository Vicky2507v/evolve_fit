import { useState } from "react"

export const Number = () => {
    
    const [count, setCount] = useState(0);

    const handleFunction = () => {
        setCount(()=> count+1);
    }
    
    
    return (
        <>
            <h2>{count}</h2>
            <button onClick={handleFunction}>Click Here</button>
        </>
    )
}