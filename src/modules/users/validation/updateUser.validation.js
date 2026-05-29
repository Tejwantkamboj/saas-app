import Joi from 'joi';
import { ROLES } from '../../../constants/roles.js';

export const updateUserValidation = Joi.object({
  body: Joi.object({
    name: Joi.string().trim().min(2).max(120),
    phone: Joi.string().allow('', null),
    role: Joi.string().valid(...Object.values(ROLES)),
    permissions: Joi.array().items(Joi.string()),
    isActive: Joi.boolean(),
  }).min(1),
  query: Joi.object(),
  params: Joi.object({ id: Joi.string().hex().length(24).required() }),
});

