


import TaskForm from './TaskForm';
import TaskFilter from './TaskFilter';
import TaskStats from './TaskStats';
import TaskList from './TaskList';

import './Taskgroup.css';
import { useEffect, useState } from 'react';

const STORAGE_KEY = "tasks-v1";

function loadTask() {
  try {
    const save = localStorage.getItem(STORAGE_KEY)
    return save ? JSON.parse(save) : [];
  } catch {
    return [];
  }
}

function TaskGroup() {
  const [tasks, setTasks] = useState(loadTask);
  const [filter, setFilter] = useState("all");  // "all" | "active" | "completed"

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks]);

  function addTask(title) {
    const newTask = { id: crypto.randomUUID(), title, completed: false };
    setTasks((prev) => [newTask, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function editTask(id, title) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((task) => !task.completed));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  })

  return (
    <div className='container'>
      <h1 className='name-card'>Task Manager</h1>
      <TaskForm onAddTask={addTask} />
      <TaskFilter filter={filter} onFilterChange={setFilter} />
      <TaskStats tasks={tasks} onClearCompleted={clearCompleted} />
      <TaskList
        tasks={visibleTasks}
        onEdit={editTask}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}

export default TaskGroup;