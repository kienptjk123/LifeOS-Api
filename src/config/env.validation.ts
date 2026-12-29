import Joi from 'joi';
export const mode = process.env.NODE_ENV ?? 'development';
export const envFilePath = mode === 'production' ? '.env.production' : '.env';
const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'production').required(),
  PORT: Joi.number().port().min(1).required(),
  API_PREFIX: Joi.string()
    .pattern(/^[a-z][a-z0-9-]*$/)
    .required(),
  API_VERSION: Joi.string()
    .pattern(/^[1-9][0-9]*$/)
    .required(),
  CORS_ORIGINS: Joi.string()
    .custom((s: string, h) => {
      try {
        if (
          s.split(',').every((x) => {
            const u = new URL(x.trim());
            return ['http:', 'https:'].includes(u.protocol) && u.origin === x.trim();
          })
        )
          return s;
      } catch {
        return h.error('any.invalid');
      }
      return h.error('any.invalid');
    })
    .required(),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgres', 'postgresql'] })
    .required(),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'log', 'debug').required(),
  SWAGGER_ENABLED: Joi.boolean().default(false),
}).unknown(true);
export function validate(config: Record<string, unknown>) {
  const { value, error } = schema.validate(config, { abortEarly: false });
  if (error) throw new Error('Invalid environment: ' + error.details.map((d) => d.path.join('.')).join(', '));
  if (value.NODE_ENV !== mode) throw new Error('Set NODE_ENV before starting the application');
  return value;
}
