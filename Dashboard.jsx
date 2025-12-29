// components/Dashboard.jsx
import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiCheck } from 'react-icons/fi';

const Dashboard = ({ 
  tasks, 
  onAddTask, 
  onToggleTask, 
  onDeleteTask, 
  onEditTask,
  onClearCompleted 
}) => {
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(newTask);
    setNewTask('');
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    onEditTask(id, editText);
    setEditingId(null);
  };

  return (
    <div className="dashboard">
      <form onSubmit={handleSubmit} className="input-group">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </form>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="empty-state">No tasks yet. Add one above!</li>
        ) : (
          tasks.map(task => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                className="task-checkbox"
              />
              
              {editingId === task.id ? (
                <div className="input-group">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="task-input"
                    autoFocus
                  />
                  <button 
                    type="button" 
                    onClick={() => saveEdit(task.id)}
                    className="add-button"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <span className="task-text">{task.text}</span>
                  <div className="task-actions">
                    <button 
                      onClick={() => startEdit(task)}
                      className="icon-button"
                      title="Edit"
                    >
                      <FiEdit2 />
                    </button>
                    <button 
                      onClick={() => onDeleteTask(task.id)}
                      className="icon-button"
                      title="Delete"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))
        )}
      </ul>

      {tasks.length > 0 && (
        <div className="stats">
          <span>{stats.pending} pending, {stats.completed} completed</span>
          {stats.completed > 0 && (
            <button 
              onClick={onClearCompleted}
              className="clear-completed"
            >
              Clear completed
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;