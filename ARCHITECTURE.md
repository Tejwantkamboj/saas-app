# Architecture

This boilerplate follows clean architecture boundaries with feature modules. HTTP controllers translate requests and responses, services coordinate business workflows, repositories own persistence, models define database shape, and shared integrations live under `src/services`.

## Request Flow

1. Route
2. Middleware: auth, authorization, validation, rate limit
3. Controller
4. Service
5. Repository
6. Model/database or external integration
7. Response helper

## Production Notes

- Keep controllers thin.
- Keep repositories persistence-focused.
- Put orchestration and transactions in services.
- Use queues for slow or retryable work.
- Use Agenda for scheduled database-backed jobs.
- Emit Socket.IO events from services after durable state changes.

