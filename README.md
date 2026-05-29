# SaaS Backend Boilerplate

Production-grade Express backend using ES modules, MongoDB/Mongoose, Redis, Socket.IO, BullMQ, Agenda, Passport JWT, Swagger, AWS S3, Firebase, Nodemailer, Winston, and a feature/module based architecture.

## Quick Start

```bash
cp .env.example .env
npm install
npm run dev
```

API docs are available at `/api/docs`.

## Architecture

- `src/config`: infrastructure clients and application configuration
- `src/modules`: feature modules with controller, service, repository, routes, validation, model, and swagger files
- `src/middleware`: HTTP middleware for auth, validation, logging, rate limiting, cache, upload, and errors
- `src/services`: cross-cutting integrations such as cache, S3, Firebase, Nodemailer, notifications, payments, and maps
- `src/queues`: BullMQ producers, workers, and consumers
- `src/jobs`: Agenda and cron jobs
- `src/templates`: email, SMS, push, notification, and PDF templates
