import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

function Home({ todos, setTodos }) {
  const addTodo = (todo) =>
    setTodos([...todos, { id: Date.now(), ...todo, completed: false }]);

  const toggle = (id) =>
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

  const remove = (id) =>
    setTodos(todos.filter((t) => t.id !== id));

  return (
    <div className="page">
      <h1>My To-Do List 💖</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggle={toggle} remove={remove} />
    </div>
  );

  const toggleTodo = (id) => {
  const audio = new Audio("/ding.mp3");

  setTodos(
    todos.map(todo => {
      if (todo.id === id) {
        if (!todo.completed) audio.play(); // Play sound only on completing
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    })
  );
};


}

export default Home;
