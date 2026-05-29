import { AppError } from '../helpers/errors/AppError.js';

export const authorize = (...permissions) => (req, _res, next) => {
  const userPermissions = req.user?.permissions || [];
  const isAllowed = permissions.every((permission) => userPermissions.includes(permission));
  if (!isAllowed) {
    return next(new AppError('Insufficient permissions', 403));
  }
  return next();
};

