import Joi from 'joi';
export const sortValidation = { sortBy: Joi.string().trim().default('createdAt'), sortOrder: Joi.string().valid('asc', 'desc').default('desc') };

