function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, message: 'Geçersiz JSON formatı.' });
  }

  console.error('Beklenmeyen hata:', err);
  res.status(500).json({ success: false, message: 'Sunucu hatası oluştu.' });
}

module.exports = errorHandler;
