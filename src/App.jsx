import React, { useState, useEffect } from 'react';
import './App.css';
const Confetti = () => {
    const confettiCount = 100;
    const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722', '#795548'];

    return (
        <div className="confetti">
            {Array.from({ length: confettiCount }).map((_, i) => {
                const style = {
                    left: `${Math.random() * 100}%`,
                    backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animation: `fall ${3 + Math.random() * 2}s linear ${Math.random() * 5}s forwards`,
                };
                return <div key={i} className="confetti-piece" style={style}></div>;
            })}
        </div>
    );
};
function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [theme, setTheme] = useState('light');
  const [showConfetti, setShowConfetti] = useState(false);
  const [editingTodoId, setEditingTodoId] = useState(null);
  const [editingTodoText, setEditingTodoText] = useState('');
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  useEffect(() => {
    const allCompleted = todos.length > 0 && todos.every(todo => todo.completed);
    if (allCompleted) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000); 
      return () => clearTimeout(timer);
    }
  }, [todos]);
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    setTodos([
      ...todos,
      { id: Date.now(), text: inputValue, completed: false }
    ]);
    setInputValue("");
  };
  const handleToggleTodo = (id) => {
    if (editingTodoId === id) return; 
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };
  const handleEdit = (todo) => {
    setEditingTodoId(todo.id);
    setEditingTodoText(todo.text);
  };
  const handleSaveEdit = (id) => {
    if (editingTodoText.trim() === "") {
        handleDeleteTodo(id); 
        setTodos(
            todos.map(todo =>
                todo.id === id ? { ...todo, text: editingTodoText } : todo
            )
        );
    }
    setEditingTodoId(null);
    setEditingTodoText('');
  };
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  return (
      <div className="todo-app-container">
        {showConfetti && <Confetti />}
        <header className="header">
          <h1>My Tasks</h1>
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
            {theme === 'light' ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            )}
          </button>
        </header>
        <p className="subtitle">What are you up to today, boss?</p>
        <form className="add-task-form" onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="task-input"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Add a new task..."
          />
          <button type="submit" className="add-task-btn">Add</button>
        </form>

        {todos.length > 0 && (() => {
            const completedCount = todos.filter(todo => todo.completed).length;
            const progressPercentage = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;
            return (
                <div className="progress-section">
                    <div className="progress-header">
                        <p>Task Progress</p>
                        <span>{completedCount} / {todos.length}</span>
                    </div>
                    <div className="progress-bar-background">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>
            );
        })()}

        {todos.length > 0 ? (
          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id}>
                <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                    <div className="checkbox" onClick={() => handleToggleTodo(todo.id)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>

                    {editingTodoId === todo.id ? (
                        <input
                            type="text"
                            className="edit-task-input"
                            value={editingTodoText}
                            onChange={(e) => setEditingTodoText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit(todo.id);
                                if (e.key === 'Escape') setEditingTodoId(null);
                            }}
                            onBlur={() => handleSaveEdit(todo.id)}
                            autoFocus
                        />
                    ) : (
                        <span className="todo-item-text" onClick={() => handleToggleTodo(todo.id)}>
                            {todo.text}
                        </span>
                    )}

                    <div className="todo-item-actions">
                        <button onClick={() => handleEdit(todo)} className="edit-btn" aria-label="Edit task">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button onClick={() => handleDeleteTodo(todo.id)} className="delete-btn" aria-label="Delete task">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
            <div className="empty-state">
                <p>You're all done! Add a new task to get started.</p>
            </div>
        )}
      </div>
  );
}

export default App;

