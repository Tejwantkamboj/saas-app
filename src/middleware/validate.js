import { AppError } from '../helpers/errors/AppError.js';

export const validate = (schema) => (req, _res, next) => {
  const { error, value } = schema.validate(
    { body: req.body, query: req.query, params: req.params },
    { abortEarly: false, stripUnknown: true },
  );

  if (error) {
    return next(new AppError('Validation failed', 400, error.details.map((detail) => detail.message)));
  }

  req.body = value.body || {};
  req.query = value.query || {};
  req.params = value.params || {};
  return next();
};

