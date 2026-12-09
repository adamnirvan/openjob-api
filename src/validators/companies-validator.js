import Joi from 'joi';

const companyPayloadSchema = Joi.object({
  name: Joi.string().required(),
  location: Joi.string().required(),
  description: Joi.string().allow('', null).optional(),
});

export { companyPayloadSchema };
