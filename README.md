# Hank & Demi Wedding Invitation Website

這是一個婚禮邀請網站專案，使用動畫效果和互動式設計打造的單頁式邀請函。

## 技術棧

- **前端框架/函式庫**:
  - jQuery 3.0.0
  - GSAP (TweenMax)
  - ScrollMagic
  - Three.js
  - Pixi.js
  - Proton.js

- **開發工具**:
  - Gulp - 自動化建構工具
  - Jade (Pug) - HTML 模板引擎
  - Sass/Compass - CSS 預處理器

- **部署**: Firebase Hosting

## 專案結構

```
├── src/              # 原始碼目錄
│   ├── index.jade    # 主頁面模板
│   └── assets/       # 靜態資源
│       ├── images/
│       ├── scripts/
│       └── styles/
├── build/            # 編譯後的生產檔案
├── api/              # PHP API 端點
└── gulpfile.js       # Gulp 建構配置
```

## 開發指令

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
gulp dev
```

### 建構生產版本

```bash
gulp build
```

## 功能特色

- 響應式設計
- 動畫場景與粒子效果
- ScrollMagic 滾動互動
- 邀請函表單功能
- Facebook 和 Google Analytics 整合
