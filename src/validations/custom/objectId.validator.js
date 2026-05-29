import Joi from 'joi';

export const objectId = () =>
  Joi.string().hex().length(24).messages({ 'string.length': '{{#label}} must be a valid MongoDB ObjectId' });

