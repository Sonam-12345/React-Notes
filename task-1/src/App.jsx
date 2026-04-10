import { useState } from "react";
import Counter from "./components/Counter";
import ToDoForm from "./components/ToDoForm";
import ToDoList from "./components/ToDoList";

function App() {
  const [tasks, setTask] = useState({
    id: "",
    description: "",
    isCompleted: false,
    date: "",
  });

  const [taskArray, setTaskArray] = useState([]);

  const handleChange = (e) => {
    const { name, type, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: type === "radio" ? value === "true" : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTaskArray((prev) => [...prev, { ...tasks }]);
  };

  const handleTaskDelete = (id) => {
    //console.log(id);
    const newTaskList = taskArray.filter((task) => task.id !== id);
    setTaskArray(newTaskList);
  };

  const handleIsCompleted = (id) => {
    setTaskArray((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, isCompleted: !p.isCompleted } : p,
      ),
    );
  };

  return (
    <>
      <div className="d-flex">
        <div>
          <Counter></Counter>
          <ToDoForm
            task={tasks}
            handleSubmit={handleSubmit}
            handleChange={handleChange}
          ></ToDoForm>
        </div>
        <ToDoList
          taskArray={taskArray}
          handleTaskDelete={handleTaskDelete}
          handleIsCompleted={handleIsCompleted}
        ></ToDoList>
      </div>
    </>
  );
}

export default App;
