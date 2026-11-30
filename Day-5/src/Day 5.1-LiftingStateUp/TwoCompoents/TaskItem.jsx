import { useEffect, useRef, useState } from "react"


function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsediting] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const editRef = useRef(null);

  useEffect(() => {
    if(isEditing) editRef.current.focus();
  }, [isEditing]);

  function save(){
    const trimmed = draft.trim();
    if(trimmed) onEdit(task.id, trimmed);
    else setDraft(task.title);
    setIsediting(false);
  }

  function handleKeyDown(event){
    if(event.key === "Enter") save();
    if(event.key === "Escape") {
      setDraft(task.title);
      setIsediting(false);
    }
  }


  return (
    <li className={task.completed ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as completed`}
      />
      {isEditing ? (
        <input
          ref={editRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={save}
        />
      ) : (
        <span onDoubleClick={() => setIsediting(true)}>{task.title}</span>
      )}

      <button onClick={() => setIsediting(true)}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  )
}

export default TaskItem