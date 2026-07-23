export function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(error, _req, res, _next) {
  console.error(error);

  if (error.name === "ValidationError") {
    const message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
    return res.status(400).json({ success: false, message });
  }

  const status = error.status || 500;
  return res.status(status).json({
    success: false,
    message: status === 500 ? "Something went wrong on the server." : error.message,
  });
}
