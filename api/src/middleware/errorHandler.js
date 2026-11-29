/**
 * Central error-handling middleware.
 */
function errorHandler(err, _req, res, _next) {
  console.error("[Error]", err.stack || err.message);
  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.message || "Internal server error",
  });
}

module.exports = { errorHandler };
