import Joi from 'joi';
export const phone = () => Joi.string().pattern(/^\\+?[1-9]\\d{7,14}$/);

