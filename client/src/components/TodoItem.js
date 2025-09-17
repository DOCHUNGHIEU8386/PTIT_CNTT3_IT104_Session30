function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", margin: 5 }}>
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
        />
        <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
          {todo.title}
        </span>
      </div>
      <button onClick={() => onDelete(todo.id)}>🗑</button>
    </div>
  );
}

export default TodoItem;
