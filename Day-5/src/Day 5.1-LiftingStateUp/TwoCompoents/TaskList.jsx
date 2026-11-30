


import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleTask, onEdit, onDeleteTask }) {

  if (tasks.length === 0) {
    return <p className="empty">No tasks to show.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />))
      }
    </ul>
  )
}

export default TaskList