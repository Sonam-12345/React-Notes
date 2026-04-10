import React from "react";

const ToDoList = ({ taskArray, handleTaskDelete, handleIsCompleted }) => {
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
      <h4>Task List</h4>
      {taskArray.length == 0 && <span>No list available</span>}
      {taskArray.length > 0 && (
        <ol class="list-group list-group-numbered">
          {taskArray.map((t, i) => (
            <li class="list-group-item d-flex justify-content-between align-items-start">
              <div class="ms-2 me-auto">
                <div class="fw-bold">
                  {t.id} |{t.date}
                </div>
                {t.description}
                <span
                  onClick={() => handleIsCompleted(t.id)}
                  className={
                    t.isCompleted
                      ? "badge rounded-pill text-bg-success"
                      : "badge rounded-pill text-bg-warning"
                  }
                >
                  {t.isCompleted ? "Completed" : "Pending"}
                </span>
              </div>
              <button
                className="btn btn-danger"
                onClick={() => handleTaskDelete(t.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default ToDoList;
