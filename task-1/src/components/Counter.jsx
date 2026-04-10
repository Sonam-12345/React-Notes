import React from "react";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div
        style={{
          border: "2px solid grey",
          width: "420px",
          padding: "12px",
          margin: "30px",
        }}
      >
        <p>Counter : {count}</p>
        <hr></hr>
        <button
          className="btn btn-success me-2"
          onClick={(e) => setCount((prev) => prev - 1)}
        >
          -
        </button>
        <button
          className="btn btn-warning me-2"
          onClick={(e) => setCount((prev) => prev + 1)}
        >
          +
        </button>
        <button className="btn btn-secondary me-2" onClick={(e) => setCount(0)}>
          Reset
        </button>
      </div>
    </>
  );
};

export default Counter;
