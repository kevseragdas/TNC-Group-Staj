// Basit JSON dosyası tabanlı veri katmanı.
// Veriler data/tasks.json dosyasında saklanır; sunucu kapansa bile kaybolmaz.
const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'tasks.json');

function readTasks() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const content = fs.readFileSync(DATA_FILE, 'utf-8');
  return content.trim() ? JSON.parse(content) : [];
}

function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

// Yeni görev için bir sonraki id'yi bulur (en büyük id + 1)
function nextId(tasks) {
  return tasks.length === 0 ? 1 : Math.max(...tasks.map((t) => t.id)) + 1;
}

module.exports = { readTasks, writeTasks, nextId };
