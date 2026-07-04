import { useState, useEffect } from "react";
import api from "../services/api";

function Todo() {

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    setLoading(true);
    const response = await api.get("/todos");
    setTodos(response.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {

    if (!title.trim()) return;

    await api.post("/todos", {
      title: title,
    });

    setTitle("");

    fetchTodos();
  };

  const deleteTodo = async (id) => {

    await api.delete(`/todos/${id}`);

    fetchTodos();
  };

  const toggleStatus = async (todo) => {

    await api.put(`/todos/${todo.id}`, {
      title: todo.title,
      completed: !todo.completed,
    });

    fetchTodos();
  };

  const getColor = (index) => {
  const colors = ["#f97316", "rgba(249, 115, 22, 0.6)", "#f97316", "rgba(249, 115, 22, 0.6)", "#f97316"];
  return colors[index % colors.length];
  };

  return (
  <div className="body-bg"> 
    <div className="container">
      <div className="row justify-content-center align-items-center min-vh-100">
        <div className="col-12"> 
          <div className="card shadow-lg p-4 card-box">
          <div className="card-overlay"></div> 
        <div className="card-content">    
        <h2 className="text-center mb-4">
          Todo List App
        </h2>

        <div className="input-group mb-4 justify-content-center">

          <input
            type="text"
            className="form-control enter-todo"
            placeholder="Enter Todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            className="btn add-btn"
            onClick={addTodo}
          >
            Add
          </button>

        </div>
        
        {todos.map((todo, index) => (

          <div
            key={todo.id}
            className="d-flex justify-content-between align-items-center border rounded p-3 mb-2"
            style={{ backgroundColor: getColor(index) }}
          >

            <span
              style={{
                textDecoration:
                  todo.completed
                    ? "line-through"
                    : "none",
              }}
            >
              {todo.title}
            </span>

            <div>

              <button
                className="btn btn-add btn-sm me-2"
                onClick={() => toggleStatus(todo)}
              >
                <i className={`add-icon ${ 
                   todo.completed
                    ? "fa-solid fa-rotate-left"
                    : "fa-solid fa-circle-check"
                  }`}
                ></i>
              </button>

              <button
                className="btn btn-delete btn-sm"
                onClick={() => deleteTodo(todo.id)}
              >
                <i className="fa-solid fa-trash delete-icon"></i>
                <i className="fa-solid fa-trash-alt hover-icon"></i>
              </button>

            </div>

          </div>
       
        ))}

      </div>
       </div>
        </div>
      </div>
    </div>
  </div>  
  );
}

export default Todo;