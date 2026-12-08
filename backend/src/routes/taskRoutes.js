const express = require('express');
const controller = require('../controllers/taskController');
const { validateCreate, validateUpdate } = require('../middlewares/validateTask');

const router = express.Router();

router.get('/search', controller.searchTasks);
router.get('/assignee/:name', controller.getTasksByAssignee);

router.post('/', validateCreate, controller.createTask);
router.get('/', controller.getAllTasks);
router.get('/:id', controller.getTaskById);
router.put('/:id', validateUpdate, controller.updateTask);
router.patch('/:id', validateUpdate, controller.updateTask);
router.delete('/:id', controller.deleteTask);

module.exports = router;
