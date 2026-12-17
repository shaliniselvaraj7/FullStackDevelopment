import {useState} from "react";

function Counter(){
    const [count, setCount]=useState(0);

    const handleClick=() =>{
        setCount(count+1);
    }
    return(
        <div>
            <h1>Counter</h1>
            <h2>Count: {count} </h2>
            <button onClick={handleClick}>Add</button> <br/>  <br/> 
            <button onClick={() => setCount(count -1)}>Subtract</button> <br/> <br/>
            <button onClick={()=> setCount(0)}> Reset</button>
        </div>
    )
}

export default Counter;