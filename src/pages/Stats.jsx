function Stats({ todos }) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="page">
      <h1>Stats 📊</h1>
      <div className="stats-box">
        <p>📌 Total Tasks: <strong>{total}</strong></p>
        <p>✅ Completed: <strong>{completed}</strong></p>
        <p>⏳ Pending: <strong>{pending}</strong></p>
      </div>
    </div>
  );
}

export default Stats;
