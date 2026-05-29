export const errorResponse = (res, { statusCode = 500, message = 'Internal server error', details = null } = {}) =>
  res.status(statusCode).json({ success: false, message, details });

