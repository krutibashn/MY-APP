import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { sayHello } from './utils';
import Message from './Message';
import { add } from './math';
import Welcome from './Welcome';
import Welcome1 from './Welcome1';

let name = "Krutibash";

function App() {

const [age, setAge] = useState("");
  return (
    <>
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <h2>React JS File Execution</h2>
      <button onClick={() => sayHello("Krutibash")}>
        Click Me
      </button>
        </header>
         <div style={{ margin: "40px", fontFamily: "Arial" }}>
          <h2>Age Verification</h2>

          <input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <br /><br />

          {/* Passing props */}
          <Welcome name={name} age={age} />
        <br /><br />
        <div>
      <Message />
    </div>
          <br /><br />
          <p>Welcome {name}!</p>
          <h2>Sum = {add(10, 20)}</h2>
    
    {/* Reading state */}
          <p>Your age is: <b>{age}</b></p>

          {/* Passing state as props */}
          <Welcome1 name={name} age={age} />

          <br />

          {/* Conditional rendering using state */}
          {age >= 18 && <p style={{ color: "green" }}>You are eligible to vote ✅</p>}
          {age > 0 && age < 18 && <p style={{ color: "red" }}>You are not eligible to vote ❌</p>}
        </div>
        </div>
    </>
  );
}

export default App;
