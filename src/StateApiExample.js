import axios from "axios";
import { useState } from "react";

function StateApiExample(){

    const [userData, setUserData]= useState([]);

    const handleFetchData= async()=>{
        const response=  await axios.get("https://jsonplaceholder.typicode.com/users",);
        console.log(response.data);
        setUserData(response.data);
    }
    return(
        <div>
            <h1>State Api Example</h1>
            
            <button onClick={handleFetchData}>Click to call API</button>
            <hr/>

            {userData.length > 0 && (
        <>
            <h1>User Data</h1>
            {userData.map((item) => {
                
                return(
                    <div> 
                        Name: <h1>{item.name}-{item.username}</h1>
                        Email: <p>{item.email}-</p>
                        City: <p>{item.address.city}</p>
                        Company:<p>{item.company.name}</p>
                    </div>
                    
                );
                
            })}
            </>
            )}
        </div>
    )
}

export default StateApiExample;