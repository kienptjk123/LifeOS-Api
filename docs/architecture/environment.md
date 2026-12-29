# Cấu hình môi trường

Khai báo NODE_ENV trước khi khởi động. Development dùng .env. Production chỉ đọc .env.production. Biến đã đặt trong tiến trình được ưu tiên. Mẫu production để trống hai giá trị bắt buộc nhằm tránh kết nối nhầm.

| Biến | Cách đặt |
| --- | --- |
| NODE_ENV | development, production hoặc test |
| PORT | 1–65535, mặc định trong mẫu là 3001 |
| API_PREFIX | api, không kèm dấu gạch chéo |
| API_VERSION | 1, Nest tự thêm v |
| CORS_ORIGINS | Origin HTTP(S) phân cách bởi dấu phẩy, không có đường dẫn hoặc dấu / cuối |
| DATABASE_URL | URL PostgreSQL có tên DB và thông tin xác thực do môi trường cấp |
| LOG_LEVEL | error, warn, log hoặc debug |
| SWAGGER_ENABLED | true hoặc false, production mặc định false |

## Production

Chạy npm ci và npm run build tại thư mục API. Cấp biến bằng môi trường chạy hoặc sao chép .env.production.example thành .env.production và điền CORS_ORIGINS cùng DATABASE_URL. Chạy npm run start:prod khi có cross-env. Với image chỉ có dependency runtime, đặt NODE_ENV=production bên ngoài rồi chạy node dist/main.js. Giữ thư mục dist đầy đủ. Không commit file env thật.

Nếu có lỗi Invalid environment, kiểm tra các tên biến được báo. Nếu live 200 nhưng ready 503, kiểm tra DB, quyền kết nối, TLS và mạng. Chỉ kiểm tra dừng DB trên môi trường thử nghiệm riêng. Không gửi URL chứa mật khẩu trong log hoặc ticket.
