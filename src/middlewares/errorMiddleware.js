const notFound = (req, res) => {
  res.status(404).json({ message: `Không tìm thấy ${req.originalUrl}` });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(res.statusCode >= 400 ? res.statusCode : 500).json({
    message: err.message || 'Lỗi máy chủ nội bộ',
  });
};

module.exports = { notFound, errorHandler };
