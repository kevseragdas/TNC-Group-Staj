// /tasks altındaki tüm endpoint'ler
const express = require('express');
const controller = require('../controllers/taskController');
const { validateCreate, validateUpdate } = require('../middlewares/validateTask');

const router = express.Router();

// ÖNEMLİ: /search ve /assignee/:name, /:id'den ÖNCE tanımlanmalı;
// aksi halde "search" kelimesi id olarak yorumlanır.
router.get('/search', controller.searchTasks);
router.get('/assignee/:name', controller.getTasksByAssignee);

// CRUD
router.post('/', validateCreate, controller.createTask);        // Ekleme
router.get('/', controller.getAllTasks);                        // Listeleme
router.get('/:id', controller.getTaskById);                     // Detay
router.put('/:id', validateUpdate, controller.updateTask);      // Güncelleme
router.patch('/:id', validateUpdate, controller.updateTask);    // Kısmi güncelleme (aynı işlem)
router.delete('/:id', controller.deleteTask);                   // Silme

module.exports = router;
