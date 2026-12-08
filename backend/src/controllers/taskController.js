// Görev (Task) işlemlerinin iş mantığı - CRUD + filtreleme/arama/sayfalama
const { readTasks, writeTasks, nextId } = require('../data/db');

const SORTABLE_FIELDS = ['id', 'title', 'priority', 'status', 'createdAt', 'updatedAt', 'dueDate'];
const PRIORITY_ORDER = { low: 1, medium: 2, high: 3 };

// Yardımcı: URL'deki id'yi sayıya çevirip görevi bulur
function findTaskIndex(tasks, idParam) {
  const id = Number(idParam);
  return tasks.findIndex((t) => t.id === id);
}

// ---------------------------------------------------------------
// 1) GÖREV EKLEME  -  POST /tasks
// ---------------------------------------------------------------
function createTask(req, res) {
  const tasks = readTasks();
  const now = new Date().toISOString();

  const newTask = {
    id: nextId(tasks),
    title: req.body.title.trim(),
    description: req.body.description || '',
    status: req.body.status || 'pending',
    priority: req.body.priority || 'medium',
    assignee: req.body.assignee.trim(),
    project: req.body.project || null,
    dueDate: req.body.dueDate || null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({ success: true, message: 'Görev oluşturuldu.', data: newTask });
}

// ---------------------------------------------------------------
// 2) GÖREV LİSTELEME  -  GET /tasks
//    İsteğe bağlı: ?status= &priority= &assignee= &project= &sort= &order= &page= &limit=
// ---------------------------------------------------------------
function getAllTasks(req, res) {
  let tasks = readTasks();
  const { status, priority, assignee, project, sort, order, page, limit } = req.query;

  // Filtreleme
  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);
  if (assignee) tasks = tasks.filter((t) => t.assignee.toLowerCase() === assignee.toLowerCase());
  if (project) tasks = tasks.filter((t) => (t.project || '').toLowerCase() === project.toLowerCase());

  // Sıralama  (örn. ?sort=createdAt&order=desc)
  if (sort) {
    if (!SORTABLE_FIELDS.includes(sort)) {
      return res.status(400).json({
        success: false,
        message: `sort şu alanlardan biri olmalıdır: ${SORTABLE_FIELDS.join(', ')}`,
      });
    }
    const direction = order === 'desc' ? -1 : 1;
    tasks.sort((a, b) => {
      let x = a[sort];
      let y = b[sort];
      if (sort === 'priority') {
        x = PRIORITY_ORDER[x];
        y = PRIORITY_ORDER[y];
      }
      if (x === y) return 0;
      if (x === null || x === undefined) return 1;
      if (y === null || y === undefined) return -1;
      return x > y ? direction : -direction;
    });
  }

  const total = tasks.length;

  // Sayfalama  (örn. ?page=1&limit=10)
  if (page || limit) {
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);
    const startIndex = (pageNum - 1) * limitNum;
    tasks = tasks.slice(startIndex, startIndex + limitNum);

    return res.json({
      success: true,
      count: tasks.length,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      data: tasks,
    });
  }

  res.json({ success: true, count: total, data: tasks });
}

// ---------------------------------------------------------------
// 3) GÖREV DETAYI  -  GET /tasks/:id
// ---------------------------------------------------------------
function getTaskById(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} id'li görev bulunamadı.` });
  }
  res.json({ success: true, data: tasks[index] });
}

// ---------------------------------------------------------------
// 4) GÖREV GÜNCELLEME  -  PUT /tasks/:id  (gönderilen alanlar güncellenir)
// ---------------------------------------------------------------
function updateTask(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} id'li görev bulunamadı.` });
  }

  // Sadece izin verilen alanlar güncellenebilir (id, createdAt değiştirilemez)
  const allowed = ['title', 'description', 'status', 'priority', 'assignee', 'project', 'dueDate'];
  const updates = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) updates[key] = req.body[key];
  }

  tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
  writeTasks(tasks);

  res.json({ success: true, message: 'Görev güncellendi.', data: tasks[index] });
}

// ---------------------------------------------------------------
// 5) GÖREV SİLME  -  DELETE /tasks/:id
// ---------------------------------------------------------------
function deleteTask(req, res) {
  const tasks = readTasks();
  const index = findTaskIndex(tasks, req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `${req.params.id} id'li görev bulunamadı.` });
  }

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);

  res.json({ success: true, message: 'Görev silindi.', data: deleted });
}

// ---------------------------------------------------------------
// EK: GÖREV ARAMA  -  GET /tasks/search?keyword=backend
// ---------------------------------------------------------------
function searchTasks(req, res) {
  const keyword = (req.query.keyword || '').trim().toLowerCase();
  if (!keyword) {
    return res.status(400).json({ success: false, message: 'keyword parametresi zorunludur.' });
  }

  const results = readTasks().filter(
    (t) => t.title.toLowerCase().includes(keyword) || t.description.toLowerCase().includes(keyword)
  );
  res.json({ success: true, count: results.length, data: results });
}

// ---------------------------------------------------------------
// EK: KULLANICI BAZLI LİSTELEME  -  GET /tasks/assignee/:name
// ---------------------------------------------------------------
function getTasksByAssignee(req, res) {
  const name = req.params.name.toLowerCase();
  const results = readTasks().filter((t) => t.assignee.toLowerCase() === name);
  res.json({ success: true, count: results.length, data: results });
}

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  searchTasks,
  getTasksByAssignee,
};
