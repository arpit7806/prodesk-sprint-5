import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, text: "Fix navbar bug", status: "todo", priority: "medium" },
          { id: 2, text: "Deploy to Render", status: "inProgress", priority: "high" },
          { id: 3, text: "Write README", status: "done", priority: "low" },
        ];
  });

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskPriority, setNewTaskPriority] = useState("medium");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (newTaskText.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTaskText, status: "todo", priority: newTaskPriority }]);
    setNewTaskText("");
    setNewTaskPriority("medium");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const moveTask = (id, newStatus) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: editingText } : t)));
    setEditingId(null);
  };

  const renderColumn = (status, label, nextStatus, nextLabel) => (
    <div className="column">
      <h2>{label}</h2>
      {tasks.filter((t) => t.status === status).map((t) => (
        <div className={`card priority-${t.priority}`} key={t.id}>
          {editingId === t.id ? (
            <input
              value={editingText}
              onChange={(e) => setEditingText(e.target.value)}
              onBlur={() => saveEdit(t.id)}
              onKeyDown={(e) => e.key === "Enter" && saveEdit(t.id)}
              autoFocus
            />
          ) : (
            <p onClick={() => startEditing(t)}>{t.text}</p>
          )}
          <div className="card-actions">
            {nextStatus && <button onClick={() => moveTask(t.id, nextStatus)}>{nextLabel}</button>}
            <button onClick={() => deleteTask(t.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="add-task">
        <input value={newTaskText} onChange={(e) => setNewTaskText(e.target.value)} placeholder="Enter a new task..." />
        <select value={newTaskPriority} onChange={(e) => setNewTaskPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div className="board">
        {renderColumn("todo", "To Do", "inProgress", "Start")}
        {renderColumn("inProgress", "In Progress", "done", "Finish")}
        {renderColumn("done", "Done", null, null)}
      </div>
    </div>
  );
}

export default App;