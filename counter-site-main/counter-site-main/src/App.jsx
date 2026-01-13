import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <div className="card">
        <h1>Counter</h1>

        <div className="counter-box">
          <h2>{count}</h2>

          <div className="btn-group">
            <button
              className="btn increase"
              onClick={() => setCount(count + 1)}
            >
              Increase
            </button>

            <button
              className="btn decrease"
              onClick={() => setCount(count - 1)}
            >
              Decrease
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
