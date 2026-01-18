import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Completed from "./pages/Completed";
import Stats from "./pages/Stats";
import About from "./pages/About";

function App() {
  const [dark, setDark] = useState(false);
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/completed">Completed</Link>
        <Link to="/stats">Stats</Link>
        <Link to="/about">About</Link>

        <button className="toggle" onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Home todos={todos} setTodos={setTodos} />}
        />
        <Route
          path="/completed"
          element={<Completed todos={todos} />}
        />
        <Route
          path="/stats"
          element={<Stats todos={todos} />}
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
