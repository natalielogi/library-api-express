export function notFound(req, res, next) {
  res.status(404).json({ error: 'Not Found' });
}

export function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err);

  if (err.name === 'CastError') {
    return res.status(404).json({ error: 'Entity not found' });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'ValidationError',
      details: Object.values(err.errors).map(e => e.message)
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'DuplicateKey', details: err.keyValue });
  }

  res.status(500).json({ error: 'Internal Server Error' });
}
