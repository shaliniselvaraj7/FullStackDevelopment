import { useEffect } from "react";
import { useState } from "react";
function UseEffectExample(){
    const [count, setCount] = useState(0);
    //mount
    useEffect(()=> {
        handleFetch()

    },[]);

    //update example
    useEffect(() => {
        console.log("component update");
    }, [count]);

    //unmount
    useEffect(() => {
    return () => {
        //your logic
        }
    }, [])

    const handleFetch=()=>{
        console.log("Component rendered");
    }

    const handleAdd = () => {
        setCount(count + 1);
    };
    return(
        <div>
            <h1>UseEffect Learning</h1>
            <button onClick={handleAdd}>Add</button>
            <h1>Counter : {count} </h1>
        </div>
    )
}

export default UseEffectExample;