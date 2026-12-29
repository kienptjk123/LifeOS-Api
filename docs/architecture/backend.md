# Tổ chức backend LifeOS

Repo độc lập tương ứng với một ứng dụng trong be-wms-service. src/main.ts tạo Nest app và quản lý shutdown. src/setup.ts dùng chung cho HTTP và E2E. src/app.module.ts kết nối cấu hình toàn cục với các module. src/swagger giữ đường dẫn và tùy chọn OpenAPI. src/shared chứa filter lỗi HTTP và interceptor ghi request ID, method, status và thời gian. Không ghi body, token hoặc chuỗi kết nối.

## Thêm một nghiệp vụ

1. Tham khảo [HealthModule](../../src/modules/health/health.module.ts). Tạo src/modules/<nghiệp-vụ> với file *.module.ts và các thư mục controllers, services, dto. Dùng kebab-case. Chỉ tạo thư mục bổ sung khi cần.
2. Controller nhận DTO và khai báo Swagger. Class DTO đầu vào dùng class-validator. ValidationPipe bật transform, whitelist và từ chối thuộc tính ngoài DTO.
3. Đặt quy tắc nghiệp vụ trong service. Khi có model, thêm repository trong module và inject PrismaService qua DatabaseModule. Truy vấn dữ liệu cá nhân phải kiểm tra quyền và phạm vi workspace. Health chỉ SELECT 1, chưa có model nghiệp vụ.
4. Khai báo provider, import module trong AppModule. Dùng alias @config, @shared, @modules cho phụ thuộc ngoài module. Nội bộ module dùng đường dẫn tương đối.
5. Thêm unit test và E2E trong test/. Đối chiếu Swagger, kiểm tra lỗi và chạy bản build để xác minh alias. Nếu thay đổi schema, lập kế hoạch migration riêng.

Mã Prisma sinh vào src/generated/prisma và được bỏ qua trong Git. Chạy npm run prisma:generate sau khi clone hoặc thay đổi schema. Không sửa trực tiếp file sinh tự động.
