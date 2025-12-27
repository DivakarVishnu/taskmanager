// Task routes
const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  toggleTaskComplete
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');

// All routes are protected (require authentication)
router.use(protect);

// Task CRUD operations
router.route('/')
  .get(getTasks)      // GET all tasks
  .post(createTask);  // CREATE new task

router.route('/:id')
  .get(getTask)       // GET single task
  .put(updateTask)    // UPDATE task
  .delete(deleteTask); // DELETE task

// Toggle task completion
router.patch('/:id/toggle', toggleTaskComplete);

module.exports = router;