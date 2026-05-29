import Joi from 'joi';
export const mongoIdParamValidation = { id: Joi.string().hex().length(24).required() };

