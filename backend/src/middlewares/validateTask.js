const PRIORITIES = ['low', 'medium', 'high'];
const STATUSES = ['pending', 'in-progress', 'completed'];

function checkFields(body, isUpdate) {
  const errors = [];
  const { title, description, priority, assignee, status, dueDate } = body;

  if (!isUpdate || title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3) {
      errors.push('title zorunludur ve en az 3 karakter olmalıdır.');
    }
  }

  if (description !== undefined && (typeof description !== 'string' || description.length > 500)) {
    errors.push('description metin olmalı ve en fazla 500 karakter olmalıdır.');
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    errors.push(`priority şu değerlerden biri olmalıdır: ${PRIORITIES.join(', ')}.`);
  }

  if (!isUpdate || assignee !== undefined) {
    if (typeof assignee !== 'string' || assignee.trim().length === 0) {
      errors.push('assignee (atanan kişi) zorunludur ve boş olamaz.');
    }
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push(`status şu değerlerden biri olmalıdır: ${STATUSES.join(', ')}.`);
  }

  if (body.project !== undefined && body.project !== null && typeof body.project !== 'string') {
    errors.push('project metin olmalıdır.');
  }

  if (dueDate !== undefined && dueDate !== null && isNaN(Date.parse(dueDate))) {
    errors.push('dueDate geçerli bir tarih olmalıdır (örn. 2026-12-31).');
  }

  return errors;
}

function validate(isUpdate) {
  return (req, res, next) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ success: false, message: 'İstek gövdesi JSON nesnesi olmalıdır.' });
    }
    if (isUpdate && Object.keys(req.body).length === 0) {
      return res.status(400).json({ success: false, message: 'Güncellenecek en az bir alan gönderilmelidir.' });
    }

    const errors = checkFields(req.body, isUpdate);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: 'Doğrulama hatası', errors });
    }
    next();
  };
}

module.exports = {
  validateCreate: validate(false),
  validateUpdate: validate(true),
  PRIORITIES,
  STATUSES,
};
