import Joi from 'joi';

export const advertisementValidation = {
  create: Joi.object({ body: Joi.object({ name: Joi.string().trim().max(120), metadata: Joi.object().default({}) }), query: Joi.object(), params: Joi.object() }),
  update: Joi.object({ body: Joi.object({ name: Joi.string().trim().max(120), status: Joi.string(), metadata: Joi.object() }).min(1), query: Joi.object(), params: Joi.object({ id: Joi.string().hex().length(24).required() }) }),
};

