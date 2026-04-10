import React from "react";
import { useState } from "react";

const ToDoForm = ({ task, handleSubmit, handleChange }) => {
  return (
    <div
      style={{
        border: "2px solid grey",
        width: "420px",
        padding: "12px",
        margin: "30px",
        backgroundColor: "#e4dcc5",
      }}
    >
      <h4>Do To List</h4>
      <hr></hr>
      <form onSubmit={handleSubmit}>
        <label>Id</label>
        <input
          className="form-control"
          name="id"
          type="number"
          onChange={handleChange}
        ></input>

        <label>Description</label>
        <textarea
          className="form-control"
          name="description"
          onChange={handleChange}
        ></textarea>
        <div>
          <label>Is Completed</label>
          <input
            name="isCompleted"
            className="form-check-input mx-2"
            type="radio"
            value="true"
            onChange={handleChange}
          />
          <input
            name="isCompleted"
            className="form-check-input me-2"
            type="radio"
            value="false"
            onChange={handleChange}
          />
        </div>

        <label>Date</label>
        <input
          className="form-control"
          name="date"
          type="date"
          onChange={handleChange}
        ></input>

        <button className="btn btn-success mt-2">Submit</button>
      </form>
    </div>
  );
};

export default ToDoForm;
