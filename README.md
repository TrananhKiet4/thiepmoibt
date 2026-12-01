# Thư mời tốt nghiệp · Dành cho Anh

Thiệp dùng React, Vite và Tailwind CSS. Nhấn dấu sáp **Boo** để bật nắp bì và đọc lá thư. Nút **Gấp thư lại** đưa thiệp về trạng thái ban đầu.

## Chạy trên máy

Với Node.js 24, chạy các lệnh sau trong thư mục chứa `package.json`.

```sh
npm install
npm run dev
```

Mở [http://localhost:5173](http://localhost:5173). Nội dung thư nằm trong `src/Letter.jsx`.

Chạy `npm run build` để tạo bản tĩnh trong `dist/`. Dùng `npm run preview` để xem bản build trên máy.

## Thêm nhạc

Đặt tệp MP3 tại `public/music.mp3`, sau đó khởi động lại Vite hoặc build lại. Nhạc bắt đầu khi người đọc nhấn con dấu. Khi mở thư, nút **Phát nhạc** hoặc **Tạm dừng nhạc** nằm trên đầu trang.

## Đưa lên Vercel

1. Đưa mã nguồn vào kho Git và chọn **Add New → Project** trên Vercel để nhập kho.
2. Chọn thư mục gốc chứa `package.json` và `vercel.json`. Framework Preset là **Vite**, Build Command là `npm run build` và Output Directory là `dist`.
3. Chọn **Deploy**. Nếu muốn có nhạc ngay ở lần triển khai đầu tiên, thêm `public/music.mp3` vào kho Git trước khi triển khai. Khi thêm hoặc thay nhạc sau này, triển khai lại dự án.

[Tài liệu Vite trên Vercel](https://vercel.com/docs/frameworks/frontend/vite)
