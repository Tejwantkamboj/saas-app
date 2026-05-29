import Joi from 'joi';
import { ROLES } from '../../../constants/roles.js';

export const createUserValidation = Joi.object({
  body: Joi.object({
    name: Joi.string().trim().min(2).max(120).required(),
    email: Joi.string().email().lowercase().required(),
    phone: Joi.string().allow('', null),
    password: Joi.string().min(8).required(),
    role: Joi.string().valid(...Object.values(ROLES)).default(ROLES.CUSTOMER),
    permissions: Joi.array().items(Joi.string()).default([]),
  }).required(),
  query: Joi.object(),
  params: Joi.object(),
});

