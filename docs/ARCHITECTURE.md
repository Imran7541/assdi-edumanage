# ASSDI System Architecture Blueprint

## System Overview
The ASSDI Student Learning Progress, Feedback & Management System is an enterprise educational governance platform built using a unified TypeScript stack.

## Architecture Diagram

```mermaid
graph TD
    Client["Next.js Responsive Web & PWA (/apps/web)"]
    Gateway["Cloudflare Edge (WAF / HTTPS / CDN)"]
    API["NestJS Modular REST API (/apps/api)"]
    DB[("PostgreSQL 16 (Prisma ORM)")]
    Queue[("Redis 7 + BullMQ")]
    Worker["Async Reporting & Notification Worker (/apps/worker)"]
    Storage["S3-Compatible Object Storage (R2/S3)"]

    Client --> Gateway
    Gateway --> API
    API --> DB
    API --> Queue
    Queue --> Worker
    Worker --> Storage
    Worker --> DB
```

## Pinned Core Dependencies & Versions
- Node.js: `v20.x LTS`
- Package Manager: `pnpm v9.x`
- Next.js: `14.2.x` (App Router)
- React: `18.3.x`
- NestJS: `10.4.x`
- Prisma ORM: `5.19.x`
- PostgreSQL: `16.x`
- Redis: `7.x`
- BullMQ: `5.x`
- Tailwind CSS: `3.4.x`
- Zod: `3.23.x`

## Security & Compliance
- Role-Based Access Control (RBAC) with 5 roles: `SUPER_ADMIN`, `COORDINATOR`, `TEACHER`, `STUDENT`, `OBSERVER`.
- Object-level authorization policy (preventing BOLA/IDOR).
- Short-lived signed attendance QR tokens.
- Argon2id password hashing.
