import Joi from 'joi';

const jobPayloadSchema = Joi.object({
  company_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  category_id: Joi.string().guid({ version: 'uuidv4' }).required(),
  title: Joi.string().trim().required(),
  description: Joi.string().required(),
  job_type: Joi.string().required(),
  experience_level: Joi.string().required(),
  location_type: Joi.string().required(),
  location_city: Joi.string().allow('', null).optional(),
  salary_min: Joi.number().integer().min(0).allow(null).optional(),
  salary_max: Joi.number().integer().min(0).allow(null).optional(),
  is_salary_visible: Joi.boolean().default(false),
  status: Joi.string().required(),
});

export {
  jobPayloadSchema as addJobSchema,
  jobPayloadSchema as updateJobSchema,
};
