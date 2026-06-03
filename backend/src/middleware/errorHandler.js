const errorHandler = (err, req, res, next) => {

  if (process.env.NODE_ENV === 'development') {
    console.error('Error stack:', err.stack);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong on the server';

  res.status(statusCode).json({
    success: false,
    error: message,

    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;