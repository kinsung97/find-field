# 运动场地查找器 🏀🏸🎾

一个基于高德地图的运动场地查找网站，支持篮球、羽毛球、网球场地的搜索和展示。

## 功能特性

- ✅ 三种运动类型切换（篮球/羽毛球/网球）
- ✅ 高德地图展示附近场地
- ✅ 场地列表展示（名称、地址、距离等）
- ✅ 一键跳转导航（打开高德/百度地图 App）
- ✅ 简洁清爽的界面设计

## 技术栈

- **前端**: React + Vite + 高德地图 JS API
- **后端**: Node.js + Express (可选，用于 API 代理)
- **地图**: 高德地图 Web 服务 API

## 前置准备

### 1. 获取高德地图 API Key

1. 访问 [高德开放平台](https://console.amap.com/)
2. 注册/登录账号
3. 创建应用，获取以下密钥：
   - **Web 服务 API Key** (用于后端 POI 搜索)
   - **Web 端 Key** (用于前端地图展示，需要设置白名单)

### 2. 环境变量配置

复制 `.env.example` 到 `.env` 并填入你的 API Key：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
# 高德地图配置
VITE_AMAP_KEY=你的 Web 端 Key
AMAP_WEB_SERVICE_KEY=你的 Web 服务 API Key
```

## 快速开始

### 安装依赖

```bash
# 前端
cd frontend
npm install

# 后端（可选）
cd ../backend
npm install
```

### 开发模式

```bash
# 启动前端（端口 5173）
cd frontend
npm run dev

# 启动后端（端口 3001，可选）
cd backend
npm run dev
```

访问 `http://localhost:5173` 查看效果

## 项目结构

```
sports-finder/
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── components/   # React 组件
│   │   ├── pages/        # 页面
│   │   ├── utils/        # 工具函数（高德 API 调用）
│   │   └── App.jsx       # 主应用
│   ├── index.html
│   └── package.json
├── backend/               # 后端项目（可选）
│   ├── index.js          # Express 服务
│   └── package.json
├── .env                   # 环境变量
└── README.md
```

## API 说明

### 高德地图 POI 搜索

```javascript
// 搜索周边运动场地
GET https://restapi.amap.com/v3/place/around
  ?key=YOUR_KEY
  &location=116.4800,39.9077  // 经纬度
  &types=体育场馆
  &keyword=篮球场  // 篮球场/羽毛球场/网球场
  &radius=2000     // 搜索半径（米）
```

## 下一步

- [ ] 完善前端 UI 组件
- [ ] 实现运动类型切换
- [ ] 集成高德地图 POI 搜索
- [ ] 添加筛选功能
- [ ] 部署上线

## License

MIT
