// Dashboard page - Main task management interface
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import FilterBar from '../components/FilterBar';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskComplete
} from '../services/taskService';
import '../styles/Dashboard.css';

const Dashboard = () => {
  // State management
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({});
  const [error, setError] = useState('');

  // Fetch all tasks - wrapped in useCallback to fix dependency warning
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getTasks(filters);
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [filters]); // fetchTasks depends on filters

  // Fetch tasks on component mount and when filters change
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]); // Now includes fetchTasks as dependency

  // Handle create task
  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      await fetchTasks(); // Refresh task list
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  // Handle update task
  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask(editingTask._id, taskData);
      await fetchTasks(); // Refresh task list
      setEditingTask(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  // Handle delete task
  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
        await fetchTasks(); // Refresh task list
        setError('');
      } catch (err) {
        setError(err.message || 'Failed to delete task');
        console.error('Error deleting task:', err);
      }
    }
  };

  // Handle toggle task completion
  const handleToggleTask = async (taskId) => {
    try {
      await toggleTaskComplete(taskId);
      await fetchTasks(); // Refresh task list
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to toggle task');
      console.error('Error toggling task:', err);
    }
  };

  // Handle edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  // Handle cancel form
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="dashboard">
      <Navbar />
      
      <div className="dashboard-container">
        {/* Error Message */}
        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {/* Dashboard Header */}
        <div className="dashboard-header">
          <h2>My Tasks</h2>
          <button 
            className="btn-create"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '✕ Cancel' : '+ New Task'}
          </button>
        </div>

        {/* Task Form */}
        {showForm && (
          <TaskForm
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            initialData={editingTask}
            onCancel={handleCancelForm}
          />
        )}

        {/* Filter Bar */}
        <FilterBar 
          filters={filters}
          onFilterChange={handleFilterChange}
        />

        {/* Task List */}
        <TaskList
          tasks={tasks}
          onToggle={handleToggleTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Dashboard;