// Express uygulamasının kurulduğu dosya (middleware + route bağlantıları)
const express = require('express');

const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const taskRoutes = require('./routes/taskRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

// 1) Logger middleware: her isteği konsola ve logs/requests.log dosyasına yazar
//    (En başta olmalı ki bozuk JSON gibi hatalı istekler de loglansın)
app.use(logger);

// 2) Gelen JSON gövdesini (body) okuyabilmek için
app.use(express.json());

// Ana sayfa: API hakkında kısa bilgi
app.get('/', (req, res) => {
  res.json({
    name: 'TaskFlow API',
    version: '1.0.0',
    endpoints: {
      tasks: '/tasks',
      reports: '/reports/summary',
    },
  });
});

// 3) Route'lar (Routing yapısı)
app.use('/tasks', taskRoutes);
app.use('/reports', reportRoutes);

// 4) Tanımsız adresler için 404, beklenmeyen hatalar için 500
app.use(notFound);
app.use(errorHandler);

module.exports = app;
