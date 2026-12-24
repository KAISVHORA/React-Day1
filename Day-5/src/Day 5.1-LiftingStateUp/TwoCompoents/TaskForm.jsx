import { useRef, useState } from "react"


function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    const trimmed = title.trim();
    if (!trimmed) {
      setError("Task title is required.");
      inputRef.current.focus();
      return;
    }

    onAddTask(trimmed);
    setTitle("");
    setError("");
    inputRef.current.focus();
  }

  return (
    <div className="container">
      <div className="TaskItem-grop">
        <form onSubmit={handleSubmit} className="task-form">
          <label htmlFor="task-title">New task:-</label>
          <br />
          <input
            id="task-title"
            ref={inputRef}
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              setError("");
            }}
            placeholder="e.g. Practise lifting state"
          />
          <button type="submit">Add</button>
          {error && <p id="task-title-error" className="error">{error}</p>}
        </form>
      </div>
    </div>
  )
}

export default TaskForm