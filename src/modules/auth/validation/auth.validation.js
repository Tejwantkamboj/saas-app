import Joi from 'joi';

export const registerValidation = Joi.object({
  body: Joi.object({
    name: Joi.string().trim().min(2).max(120).required(),
    email: Joi.string().email().lowercase().required(),
    password: Joi.string().min(8).required(),
    phone: Joi.string().allow('', null),
  }).required(),
  query: Joi.object(),
  params: Joi.object(),
});

export const loginValidation = Joi.object({
  body: Joi.object({
    email: Joi.string().email().lowercase().required(),
    password: Joi.string().required(),
  }).required(),
  query: Joi.object(),
  params: Joi.object(),
});

export const refreshValidation = Joi.object({
  body: Joi.object({
    refreshToken: Joi.string().required(),
  }).required(),
  query: Joi.object(),
  params: Joi.object(),
});

