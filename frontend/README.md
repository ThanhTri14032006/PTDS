# Frontend - Hệ Thống Quản Lý Dữ Liệu Nhân Khẩu

Frontend được xây dựng với React 19, TypeScript, Material-UI v7, và Redux Toolkit.

## Yêu cầu

- Node.js >= 16.x
- npm hoặc yarn

## Cài đặt

1. Cài đặt dependencies:
```bash
cd frontend
npm install
```

2. Cấu hình môi trường:
```bash
cp .env.example .env
```

Chỉnh sửa file `.env`:
```
VITE_API_URL=http://localhost:3001/api
```

3. Chạy development server:
```bash
npm run dev
```

Frontend sẽ chạy tại `http://localhost:5173`

## Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run preview` - Preview production build
- `npm run lint` - Chạy ESLint

## Công nghệ

- **React 19** - UI library
- **TypeScript** - Type safety
- **Material-UI v7** - Component library
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching
- **React Router v7** - Routing
- **Vite** - Build tool

## Cấu trúc thư mục

```
frontend/
├── src/
│   ├── components/      # React components
│   │   ├── auth/       # Authentication components
│   │   ├── dialogs/    # Reusable dialogs
│   │   ├── household/  # Household management
│   │   └── layout/     # Layout components
│   ├── store/          # Redux store
│   ├── types/          # TypeScript types
│   ├── theme/          # MUI theme
│   ├── utils/          # Utility functions
│   └── App.tsx         # Main app component
├── public/             # Static assets
└── index.html          # HTML template
```

## Tính năng

- ✅ Đăng nhập với JWT authentication
- ✅ Quản lý danh sách hộ nhân khẩu
- ✅ Tìm kiếm và lọc dữ liệu
- ✅ Phân trang
- ✅ Thêm/sửa/xóa hộ và thành viên
- ✅ Giao diện responsive
- ✅ Theme văn hóa Việt Nam

## Kết nối Backend

Frontend tự động kết nối với Backend API tại địa chỉ được cấu hình trong `.env`.

Đảm bảo Backend đang chạy tại `http://localhost:3001` trước khi chạy Frontend.

## Build Production

```bash
npm run build
```

Output sẽ được tạo trong thư mục `dist/`