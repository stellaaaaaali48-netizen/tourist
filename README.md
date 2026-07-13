# 赛里木湖 · 智慧导览（Vue 3 纯前端版）

基于 **Vue 3 + Vite + JavaScript** 的纯前端单页应用（SPA）。所有业务数据以 **JSON 文件**形式存放于 `src/data/`，通过 `import` 直接加载，无需任何后端服务。

## 功能

- **导览地图**：Leaflet 卫星实景地图，景点标注、拥堵概览面板、景点信息卡片
- **景点详情**：景点介绍 / 打卡机位 / 美食推荐 / 拥堵情况 / 导航系统（含小地图 + 高德一键导航）
- **背景介绍 / 拍照打卡 / 美食推荐**：由 JSON 数据驱动的内容页

## 技术栈

- Vue 3（`<script setup>`）
- Vite 6
- Vue Router 4（History 模式）
- Leaflet 1.9（NPM 引入）
- Tailwind CSS 3（配置见 `tailwind.config.js`）

## 目录结构

```
├─ index.html                 # Vite 入口
├─ vite.config.js
├─ tailwind.config.js         # 设计令牌（颜色 / 字体）配置
├─ postcss.config.js
└─ src
   ├─ main.js                 # 应用入口
   ├─ App.vue
   ├─ assets/main.css         # 全局样式（Tailwind 指令 + 地图/详情页样式）
   ├─ router/index.js         # 路由表
   ├─ components/             # SideNav / TopBar / PageShell
   ├─ views/                  # MapHome / SpotDetail / Background / Photo / Food
   └─ data/                   # ★ 所有数据（JSON）
      ├─ spots.json           # 景点主数据
      ├─ site.json            # 站点配置（地图中心、拥堵配色、导航、状态栏）
      ├─ photoSpots.json      # 拍照打卡数据
      ├─ foods.json           # 美食推荐数据
      └─ background.json      # 背景介绍数据
```

## 开发与构建

```bash
npm install     # 安装依赖
npm run dev     # 本地开发（默认 http://localhost:5173）
npm run build   # 生产构建，输出到 dist/
npm run preview # 预览生产构建
```

## 数据修改

直接编辑 `src/data/` 下对应的 `.json` 文件即可，页面会随之更新，无需改动组件代码。

## 静态图片

景点图片引用 `/images/spots/*.png`，美食图片引用 `/images/shouzhuaro.png`。
如需展示，请将对应图片放入 `public/images/` 目录（例如 `public/images/spots/east-gate.png`），Vite 会以站点根路径提供这些静态资源。
