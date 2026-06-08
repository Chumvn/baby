# FrameKids - Thiết kế khung ảnh cho con

Landing page thiết kế khung ảnh cho bé - tĩnh 100%, sẵn sàng deploy GitHub Pages.

## 🚀 Deploy lên GitHub Pages

### Bước 1: Tạo repo trên GitHub
1. Vào [github.com/new](https://github.com/new)
2. Đặt tên repo (ví dụ: `framekids`)
3. Chọn **Public**
4. Nhấn **Create repository**

### Bước 2: Push code lên GitHub
```bash
cd framekids
git init
git add .
git commit -m "Initial commit - FrameKids Landing Page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/framekids.git
git push -u origin main
```

### Bước 3: Bật GitHub Pages
1. Vào repo trên GitHub → **Settings** → **Pages**
2. Trong phần **Source**, chọn **Deploy from a branch**
3. Chọn branch **main** và folder **/ (root)**
4. Nhấn **Save**
5. Đợi 1-2 phút, trang web sẽ live tại: `https://YOUR_USERNAME.github.io/framekids/`

## 📁 Cấu trúc thư mục
```
framekids/
├── index.html       # Trang chính
├── style.css        # Styles
├── script.js        # JavaScript interactions
├── images/          # Hình ảnh
│   ├── hero.png
│   ├── templates.png
│   └── products.png
└── README.md        # File này
```

## ✨ Tính năng
- 🎨 Thiết kế hiện đại, gradient đẹp mắt
- 📱 Responsive hoàn toàn (mobile/tablet/desktop)
- 🎭 Scroll reveal animations
- 🖱️ Tilt effect trên cards
- 🎠 Marquee templates auto-scroll
- 🔝 Back to top button
- 📞 Floating contact buttons
- 🧭 Smooth scroll navigation
- ✨ Glassmorphism header
