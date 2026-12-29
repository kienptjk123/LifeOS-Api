# LifeOS API

NestJS 11 · PostgreSQL · Prisma 7 · Node.js 24 · npm

## Chạy local

Trong repo API, chạy `npm ci`. Nếu chưa có .env, sao chép .env.example thành .env. Điền DATABASE_URL của database PostgreSQL dành cho phát triển. Chạy `npm run start:dev`. Lệnh này sinh Prisma Client rồi chạy watch.

| URL | Kết quả |
| --- | --- |
| http://localhost:3001/api/v1/health/live | 200 khi API phục vụ được request |
| http://localhost:3001/api/v1/health/ready | 200 khi SELECT 1 thành công, 503 nếu mất kết nối |
| http://localhost:3001/docs | Swagger UI khi được bật |
| http://localhost:3001/docs-json | Đặc tả OpenAPI |

## Kiểm tra từ bản clone mới

```sh
npm ci
npm run prisma:generate
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Jest và Supertest dùng DB giả lập. Để kiểm tra thực tế hãy gọi hai endpoint health sau khi chạy API với DB riêng. Không cần migration cho phiên bản này.

- [Kiến trúc và quy ước](docs/architecture/backend.md)
- [Cấu hình và chạy production](docs/architecture/environment.md)
- [Kế hoạch và bàn giao](docs/changes/2026-12-29-BASE-04-api-foundation.md)
