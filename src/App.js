import logo from './logo.svg';
import './App.css';
import Learning from './components/Learning';
import Nesting from './Nesting';
import Counter from './Counter';
import StateApiExample from './StateApiExample';
import StateExample2 from './StateExample2';
import UseEffectExample from './UseEffectExample';


function App() {
  let name = "Credo";
  let branch="OMR";

  const sendDataFromChild = (data) => {
    console.log("Data from child component",data);
  };

  return (
    /*<div className="App">
      <h1>App</h1>
      <Learning nameData={name} branchData={branch} sendDataFromChild={sendDataFromChild}/>
      <Nesting nameData= {name} branchData={branch} />

      <Counter/>

      <StateApiExample/>

      <StateExample2/>*/
    <div>
      <UseEffectExample/>
    </div>
  );
}

export default App;
