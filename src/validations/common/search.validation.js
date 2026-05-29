import Joi from 'joi';
export const searchValidation = { search: Joi.string().trim().max(120).allow('', null) };

