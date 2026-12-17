import Nesting from "../Nesting";

function Learning(props){
    console.log(props)

    const handleData = () =>{
        props.sendDataFromChild("Data from Learning");
    }; 

    return(
        <div>
          <h1>Welcome</h1> 
          <hr/>
          <h1>Welcome {props.nameData} </h1>
          <p>Branch is {props.branchData}</p>
          <Nesting />

          {/*<button onClick={() => props.sendDataFromChild("data from child")}>
        Send Data to parent
      </button>*/}

        <button onClick={handleData}> Send Data</button>
        </div>
    )
}

export default Learning;