# BASE-04 · Nền tảng API NestJS

**Đã duyệt** · Bản 1 · 2026-12-29

## LifeOS-Api · origin/main · bước 1

Mục tiêu v0.1.0 là chạy được API NestJS độc lập từ bản clone mới, kiểm tra cấu hình, kết nối PostgreSQL và có một module mẫu để team phát triển tiếp. HEAD ban đầu 1e3514c. Giữ npm, ESLint, Prettier, Commitlint và Husky hiện có. Đưa cấu hình tooling API cần thiết đang nằm local vào commit sau khi rà soát.

## Tổ chức theo be-wms-service

Đưa nội dung tương đương apps/be-wms-service/src vào src của repo độc lập. Đặt phần tương đương libs/shared/src tại src/shared, dùng alias @shared và @modules, kiểm tra cả lúc chạy bản build.

~~~text
src/
  main.ts
  app.module.ts
  config/
    app.config.ts
    database.config.ts
    env.validation.ts
  swagger/
    index.ts
    swagger.constant.ts
    swagger.options.ts
  shared/
    common/
      filters/
      interceptors/
    constants/
    utilities/
  modules/
    health/
      controllers/health.controller.ts
      services/health.service.ts
      dto/health-response.dto.ts
      health.module.ts
    database/
      database.module.ts
      services/prisma.service.ts
prisma/schema.prisma
test/health.e2e-spec.ts
docs/architecture/
~~~

Controller xử lý HTTP và DTO, service điều phối nghiệp vụ, repository của từng module đảm trách truy vấn khi có dữ liệu nghiệp vụ. Module khai báo provider và export có chủ đích. Dùng index.ts cho public API khi cần. Tạo resources, process, guards, repositories và các module identity, workspace theo nhu cầu ở các story sau. Không sao chép cấu hình riêng của WMS.

## Các bước thực hiện

1. Cấu hình Nest CLI, TypeScript, scripts start:dev, build, start:prod, lint, typecheck, test, test:e2e và prisma:generate. Chọn phiên bản tương thích Node 24, khóa bằng package-lock.json.
2. Tạo .env local, .env.example để clone mới và .env.production riêng trên máy với ô cấu hình chưa cấp. Track thêm .env.production.example để bàn giao. Bỏ qua .env và .env.production trong Git. Không sao chép secret WMS. NODE_ENV chọn đúng một file, biến môi trường runtime ưu tiên cao hơn. Production không fallback sang local. Dùng @nestjs/config và Joi kiểm tra trước khi khởi động.
3. Biến dự kiến gồm NODE_ENV, PORT (local 3001), API_PREFIX (api), API_VERSION (1), CORS_ORIGINS (local http://localhost:3000), DATABASE_URL, LOG_LEVEL, SWAGGER_ENABLED (tắt ở production). Không log URL DB hoặc thông tin xác thực.
4. Cài @nestjs/common, core, platform-express, reflect-metadata, rxjs, class-validator, class-transformer, helmet, @nestjs/swagger và @nestjs/terminus. Bật prefix, URI versioning, CORS allowlist, ValidationPipe, filter lỗi và interceptor ghi thời gian kèm request ID.
5. PostgreSQL qua Prisma theo roadmap LifeOS, khác TypeORM trong mẫu. Dùng prisma, @prisma/client, @prisma/adapter-pg và pg. Chỉ kiểm tra kết nối bằng SELECT 1. Không chạy migration hay sửa dữ liệu. Chưa cài Redis, Kafka, Elasticsearch, Camunda hoặc thư viện nghiệp vụ chưa dùng.
6. GET /api/v1/health/live trả 200 khi tiến trình hoạt động. GET /api/v1/health/ready trả 200 khi DB sẵn sàng, 503 khi lỗi kết nối mà không lộ thông tin. Swagger local tại /docs. Không thêm đăng nhập hay thay đổi frontend trong phạm vi này.
7. Cập nhật README, docs/architecture/backend.md và environment.md với lệnh chạy local, quy tắc thêm module, lựa chọn ORM, biến bắt buộc và xử lý lỗi.

## Kiểm thử và bàn giao

- Chạy npm ci, generate, lint, typecheck, Jest, Supertest qua @nestjs/testing, build và smoke test bản build. Kiểm tra env thiếu/sai, runtime override, Swagger tắt, CORS, readiness và liveness. Tách test mock khỏi kết quả PostgreSQL thật. Nếu thiếu DB, ghi rõ giới hạn.
- Kiểm tra git check-ignore và diff staged. Không đưa thông tin xác thực vào Git. Khi đạt, commit Conventional Commits và push API trước, xác minh SHA. Nếu lỗi build hoặc env, sửa và chạy lại. Quay lui bằng revert commit API và cập nhật gitlink sau khi xác minh.

## Lịch sử duyệt và kết quả

Người dùng duyệt bản 1 ngày 2026-12-29, chọn Prisma. Sau triển khai ghi quyết định, kết quả kiểm thử, tài liệu, commit, trạng thái push và giới hạn còn lại.

Đã triển khai. Xem README.md và docs/architecture để chạy lại. npm ci, generate, lint, typecheck, build thành công. Jest đạt 11/11 gồm 5 E2E với mock. Bản build kết nối PostgreSQL 17 tạm thành công ở development và production giả lập. Khi dừng cụm tạm, ready trả 503 và live trả 200. /docs-json trả 200 ở development và 404 ở production. Chưa cấp URL DB thật cho local hoặc production, chưa deploy.
