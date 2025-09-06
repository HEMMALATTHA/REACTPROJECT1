import { useState, useEffect } from "react";

export default function Task({ task, onDelete, onEdit }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="task-card">
      <div className="task-info">
        <p>{task.text}</p>
        <small>Time: {time}s</small>
      </div>
      <div className="task-actions">
        <button className="edit" onClick={() => onEdit(task.id)}>Edit</button>
        <button className="delete" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
