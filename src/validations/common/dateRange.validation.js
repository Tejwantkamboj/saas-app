import Joi from 'joi';
export const dateRangeValidation = { startDate: Joi.date().iso(), endDate: Joi.date().iso().min(Joi.ref('startDate')) };

