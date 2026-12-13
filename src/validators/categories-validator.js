import Joi from 'joi';

const categoryPayloadSchema = Joi.object({
  name: Joi.string().trim().required(),
});

export { categoryPayloadSchema };