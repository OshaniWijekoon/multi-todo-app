function Completed({ todos }) {
  const completed = todos.filter((t) => t.completed);

  return (
    <div className="page">
      <h1>Completed Tasks ✅</h1>

      {completed.length === 0 ? (
        <p>No completed tasks yet 🌱</p>
      ) : (
        <ul className="todo-list">
          {completed.map((todo) => (
            <li key={todo.id} className="todo-item done">
              <span>{todo.text}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Completed;
