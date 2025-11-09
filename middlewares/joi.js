import Joi from 'joi';

const movieSchema = Joi.object({
  name:      Joi.string().min(1).max(255).required(),
  type:      Joi.string().valid('movie','tv_show').required(),
  director:  Joi.string().min(1).required(),
  budget:    Joi.number().min(0).required(),
  location:  Joi.string().min(1).required(),
  duration:  Joi.number().integer().min(1).required(),
  year:      Joi.number().integer().min(1888).required(),
  time:      Joi.string().pattern(/^\d{2}:\d{2}:\d{2}$/).required(), 
});

export const validateMovieBody = (req, res, next) => {
  const { error, value } = movieSchema.validate(req.body, { abortEarly: false });
  if (error) {
    const details = error.details.map(d => ({
      field: d.path.join('.'),
      message: d.message
    }));
    return res.status(400).json({ errors: details });
  }
  req.validatedBody = value;
  next();
};
