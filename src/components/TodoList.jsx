function TodoList({ todos, toggle, remove }) {
  // Sort: completed tasks go to the bottom
  const sortedTodos = [...todos].sort((a, b) => a.completed - b.completed);

  return (
    <ul className="todo-list">
      {sortedTodos.map((todo) => (
        <li
          key={todo.id}
          className={`todo-item ${todo.completed ? "done" : ""}`}
          onClick={() => toggle(todo.id)}
        >
          <span>
            {todo.completed && <span className="checkmark">✔️</span>}
            {todo.text}
          </span>

          {todo.completed && <span className="badge">Completed</span>}

          <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              remove(todo.id);
            }}
          >
            🗑️
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
