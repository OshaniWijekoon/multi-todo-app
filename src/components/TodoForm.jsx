import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Work");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo({
      text,
      category,
      date,
    });

    setText("");
    setDate("");
  };

  return (
    <form className="todo-form cute-form" onSubmit={submit}>
      <input
        className="cute-input"
        placeholder="✨ What do you want to do?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="row">
        <select
          className="cute-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>💼 Work</option>
          <option>📚 Study</option>
          <option>💖 Personal</option>
        </select>

        <input
          type="date"
          className="cute-date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button className="cute-btn">➕ Add Task</button>
    </form>
  );
}

export default TodoForm;
