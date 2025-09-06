import { useLocalStorage } from "./hooks/useLocalStorage";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import TaskList from "./components/TaskList";
import "./App.css";

function AppContent() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const { toggleTheme } = useTheme();

  return (
    <div className="app-container">
      <div className="header">
        <h1>Task Manager</h1>
        <button className="theme-btn" onClick={toggleTheme}>Switch Theme</button>
      </div>
      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
