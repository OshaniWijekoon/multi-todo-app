function TodoItem({ todo, toggle, remove }) {
  return (
    <li className={`todo-item ${todo.completed ? "done" : ""}`}>
      <div onClick={() => toggle(todo.id)}>
        <strong>{todo.text}</strong>
        <p className="meta">
          {todo.category} {todo.date && `• 📅 ${todo.date}`}
        </p>
      </div>
      <button className="delete-btn" onClick={() => remove(todo.id)}>
        ❌
      </button>
    </li>
  );
}

export default TodoItem;
