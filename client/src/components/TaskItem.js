// Task item component
import React from 'react';
import '../styles/TaskItem.css';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  // Format date to readable format
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Check if task is overdue
  const isOverdue = () => {
    return new Date(task.dueDate) < new Date() && !task.completed;
  };

  // Get priority class
  const getPriorityClass = () => {
    return `priority-${task.priority.toLowerCase()}`;
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      {/* Checkbox */}
      <div className="task-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id)}
          id={`task-${task._id}`}
        />
        <label htmlFor={`task-${task._id}`}></label>
      </div>

      {/* Task Content */}
      <div className="task-content">
        <h4 className="task-title">{task.title}</h4>
        {task.description && (
          <p className="task-description">{task.description}</p>
        )}
        
        <div className="task-meta">
          <span className={`priority-badge ${getPriorityClass()}`}>
            {task.priority}
          </span>
          <span className="due-date">
            📅 Due: {formatDate(task.dueDate)}
          </span>
          {isOverdue() && (
            <span className="overdue-badge">Overdue!</span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="task-actions">
        <button 
          className="btn-edit" 
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          ✏️
        </button>
        <button 
          className="btn-delete" 
          onClick={() => onDelete(task._id)}
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;