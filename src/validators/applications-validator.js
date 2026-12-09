
import Joi from 'joi';

const addApplicationSchema = Joi.object({
  user_id: Joi.string().uuid().required(),
  job_id: Joi.string().uuid().required(),
  status: Joi.string().required(),
});

const updateApplicationStatusSchema = Joi.object({
  status: Joi.string().required(),
});

export {
  addApplicationSchema,
  updateApplicationStatusSchema,
};
