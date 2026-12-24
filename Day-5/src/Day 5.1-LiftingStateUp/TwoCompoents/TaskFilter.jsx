

const FILTER = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" }
]

function TaskFilter({ filter, onFilterChange }) {
  return (
    <div className="filters">
      {FILTER.map((item) => (
        <button
          type="button"
          key={item.value}
          className={filter === item.value ? "active" : ""}
          onClick={() => onFilterChange(item.value)}
        >{item.label}
        </button>
      ))}
    </div>
  )
}

export default TaskFilter