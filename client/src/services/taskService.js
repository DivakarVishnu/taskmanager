// Task API service
import api from './api';

/**
 * Get all tasks
 * @param {object} filters - Optional filters (status, priority, sort)
 * @returns {Promise} API response
 */
export const getTasks = async (filters = {}) => {
  try {
    const params = new URLSearchParams(filters);
    const response = await api.get(`/tasks?${params}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch tasks' };
  }
};

/**
 * Get single task by ID
 * @param {string} id - Task ID
 * @returns {Promise} API response
 */
export const getTask = async (id) => {
  try {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to fetch task' };
  }
};

/**
 * Create new task
 * @param {object} taskData - Task data
 * @returns {Promise} API response
 */
export const createTask = async (taskData) => {
  try {
    const response = await api.post('/tasks', taskData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to create task' };
  }
};

/**
 * Update task
 * @param {string} id - Task ID
 * @param {object} taskData - Updated task data
 * @returns {Promise} API response
 */
export const updateTask = async (id, taskData) => {
  try {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to update task' };
  }
};

/**
 * Delete task
 * @param {string} id - Task ID
 * @returns {Promise} API response
 */
export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to delete task' };
  }
};

/**
 * Toggle task completion status
 * @param {string} id - Task ID
 * @returns {Promise} API response
 */
export const toggleTaskComplete = async (id) => {
  try {
    const response = await api.patch(`/tasks/${id}/toggle`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Failed to toggle task' };
  }
};