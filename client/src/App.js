import { useEffect, useState } from "react";
import axios from "axios";
import TodoList from "./components/TodoList";
import ModalConfirm from "./components/ModalConfirm";

const API_URL = "http://localhost:3000/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Lấy dữ liệu từ API
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch {
      setError("Lỗi tải dữ liệu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Thêm công việc
  const addTodo = async () => {
    if (!newTodo.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (todos.some((t) => t.title === newTodo.trim())) {
      setError("Tên công việc không được trùng");
      return;
    }
    try {
      await axios.post(API_URL, { title: newTodo.trim(), completed: false });
      setNewTodo("");
      setError("");
      fetchTodos();
    } catch {
      setError("Lỗi khi thêm công việc");
    }
  };

  // Xóa công việc
  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const deleteTodo = async () => {
    try {
      await axios.delete(`${API_URL}/${deleteId}`);
      setShowModal(false);
      setDeleteId(null);
      fetchTodos();
    } catch {
      setError("Lỗi khi xóa công việc");
    }
  };

  // Toggle completed
  const toggleTodo = async (id, completed) => {
    try {
      await axios.patch(`${API_URL}/${id}`, { completed: !completed });
      fetchTodos();
    } catch {
      setError("Lỗi khi cập nhật công việc");
    }
  };

  // Nếu tất cả completed
  useEffect(() => {
    if (todos.length > 0 && todos.every((t) => t.completed)) {
      alert("Hoàn thành công việc 🎉");
    }
  }, [todos]);

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>Quản lý công việc</h1>

      <div>
        <input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Nhập công việc..."
        />
        <button onClick={addTodo}>Thêm</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <TodoList todos={todos} onDelete={confirmDelete} onToggle={toggleTodo} />
      )}

      {showModal && (
        <ModalConfirm
          onCancel={() => setShowModal(false)}
          onConfirm={deleteTodo}
        />
      )}
    </div>
  );
}

export default App;
