import React from "react";

export const AppCounter = ({ onIncrement, onDecrement }) => {
  return (
    <div>
      <button className="btn btn-primary me-1" onClick={onIncrement}>
        +
      </button>
      <button className="btn btn-danger" onClick={onDecrement}>
        -
      </button>
    </div>
  );
};
