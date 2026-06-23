import { useEffect, useState } from "react";

import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

function TodoApp({ signOut }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  async function loadTodos() {
    try {
      const data = await getTodos();

      setTodos(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);
  async function handleAdd() {
    try {
      await createTodo(title);

      setTitle("");

      await loadTodos();
    } catch (err) {
      console.error(err);
    }
  }

  async function handleToggle(todo) {
    await updateTodo(todo.id, !todo.done);

    loadTodos();
  }

  async function handleDelete(id) {
    await deleteTodo(id);

    loadTodos();
  }

  return (
    <main>
      <h1>Todo APP</h1>

      <input value={title} onChange={(e) => setTitle(e.target.value)} />

      <button onClick={handleAdd}>Thêm</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}

            <button onClick={() => handleToggle(todo)}>
              {todo.done ? "Hoàn tác" : "Hoàn thành"}
            </button>

            <button onClick={() => handleDelete(todo.id)}>Xóa</button>
          </li>
        ))}
      </ul>

      <button onClick={signOut}>Logout</button>
    </main>
  );
}

function App() {
  return (
    <Authenticator>
      {({ user, signOut }) => <TodoApp user={user} signOut={signOut} />}
    </Authenticator>
  );
}

export default App;
