const { readTasks } = require('../data/db');

function completedReport(req, res) {
  const tasks = readTasks().filter((t) => t.status === 'completed');
  res.json({ success: true, completedCount: tasks.length, data: tasks });
}

function pendingReport(req, res) {
  const tasks = readTasks().filter((t) => t.status !== 'completed');
  res.json({ success: true, pendingCount: tasks.length, data: tasks });
}

function summaryReport(req, res) {
  const tasks = readTasks();
  const today = new Date().toISOString().slice(0, 10);

  const countBy = (field) =>
    tasks.reduce((acc, t) => {
      const key = t[field] || 'belirtilmemiş';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

  const completed = tasks.filter((t) => t.status === 'completed').length;
  const overdue = tasks.filter((t) => t.status !== 'completed' && t.dueDate && t.dueDate.slice(0, 10) < today).length;

  res.json({
    success: true,
    data: {
      totalTasks: tasks.length,
      completionRate: tasks.length ? `%${Math.round((completed / tasks.length) * 100)}` : '%0',
      overdueTasks: overdue,
      byStatus: countBy('status'),
      byPriority: countBy('priority'),
      byAssignee: countBy('assignee'),
      byProject: countBy('project'),
    },
  });
}

module.exports = { completedReport, pendingReport, summaryReport };
