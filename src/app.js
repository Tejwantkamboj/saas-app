import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import passport from 'passport';
import swaggerUi from 'swagger-ui-express';
import { env } from './config/env.js';
import './config/passport.js';
import { swaggerSpec } from './config/swagger.js';
import { errorHandler, httpLogger, notFound, rateLimiter } from './middleware/index.js';
import { apiRouter } from './routes/index.js';

export const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(httpLogger);
app.use(rateLimiter);
app.use(passport.initialize());

app.get('/health', (_req, res) => res.json({ success: true, status: 'ok' }));
app.use(`${env.apiPrefix}/docs`, swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(env.apiPrefix, apiRouter);

app.use(notFound);
app.use(errorHandler);

