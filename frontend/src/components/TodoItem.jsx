function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <label className="checkbox-container">
          <input 
            type="checkbox" 
            checked={todo.completed}
            onChange={() => onToggle(todo._id, todo.completed)}
          />
          <span className="checkmark"></span>
        </label>
        <span className="todo-text">{todo.title}</span>
      </div>
      <button 
        className="delete-btn" 
        onClick={() => onDelete(todo._id)}
        aria-label="Delete task"
        title="Delete task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;
