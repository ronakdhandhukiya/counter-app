import { useState } from "react";
import "./App.css";

function App() {


  const [count, setCount] = useState(0);

  
  const increase = () => {
    setCount(count + 1);
  };

  
  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  
  const reset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      
      <div className="card">
        <h1>Counter App</h1>

        <h2 className="number">{count}</h2>

        <div className="buttons">

          <button onClick={increase}>Increase</button>
          <button onClick={decrease}>Decrease</button>
          <button onClick={reset}>Reset</button>

        </div>
      </div>
    </div>
  );
}

export default App;
