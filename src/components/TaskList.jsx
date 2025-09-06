import { useState } from "react";
import Task from "./Task";

export default function TaskList({ tasks, setTasks }) {
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input }]);
      setInput("");
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (id) => {
    const newText = prompt("Edit Task:");
    if (newText) {
      setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
    }
  };

  return (
    <div>
      <div className="task-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      {tasks.map((task) => (
        <Task key={task.id} task={task} onDelete={deleteTask} onEdit={editTask} />
      ))}
    </div>
  );
}
