# 运动场地查找器 - 完整使用指南 🏀🏸🎾

## 📦 项目已完成功能

### ✅ 核心功能
- [x] 三种运动类型切换（篮球/羽毛球/网球）
- [x] 高德地图实时展示
- [x] 自动定位当前位置
- [x] 周边场地搜索（支持 1-10 公里范围）
- [x] 场地列表展示（名称、地址、距离、电话）
- [x] 地图标记点 + 信息窗口
- [x] 一键导航跳转高德地图 App
- [x] 响应式设计（手机/平板/电脑通用）
- [x] 渐变色主题（随运动类型变化）
- [x] 加载动画和交互反馈

### 🎨 界面特点
- **动态渐变头部** - 颜色随运动类型变化
- **Tab 切换动画** - 流畅的运动类型切换
- **卡片悬浮效果** - 优雅的交互反馈
- **距离显示** - 实时计算场地距离
- **范围选择器** - 1/2/3/5/10 公里可选

---

## 🚀 快速启动（开发环境）

### 方式一：单终端启动（推荐）

```bash
# 进入前端目录
cd /home/kins/.openclaw/workspace/sports-finder/frontend

# 启动开发服务器
npm run dev
```

### 方式二：双终端（前后端分离）

```bash
# 终端 1 - 启动后端
cd /home/kins/.openclaw/workspace/sports-finder/backend
npm run dev

# 终端 2 - 启动前端
cd /home/kins/.openclaw/workspace/sports-finder/frontend
npm run dev
```

启动成功后会显示访问地址，通常是：
```
➜  Local:   http://localhost:5173/
```

---

## 🌐 生产环境部署

### 方案一：Vercel 一键部署（推荐）

1. **构建项目**
```bash
cd /home/kins/.openclaw/workspace/sports-finder/frontend
npm run build
```

2. **上传到 GitHub**

3. **Vercel 导入**
   - 访问 [vercel.com](https://vercel.com)
   - 导入 GitHub 仓库
   - 自动构建部署

4. **配置环境变量**
   - 在 Vercel 后台添加 `VITE_AMAP_KEY`

### 方案二：Docker 部署

创建 `Dockerfile`：
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host"]
```

运行：
```bash
docker build -t sports-finder .
docker run -p 5173:5173 sports-finder
```

### 方案三：Nginx 静态部署

1. **构建**
```bash
npm run build
```

2. **Nginx 配置**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## ⚠️ 重要配置

### 1. 高德 API Key 白名单

**必须设置！否则地图无法显示**

1. 访问 [高德开放平台控制台](https://console.amap.com/)
2. 进入"应用管理" → 找到你的应用
3. 点击"设置白名单"
4. **Web 端 Key** 白名单：
   - 开发环境：`localhost`
   - 生产环境：`your-domain.com`
5. **Web 服务 API** 白名单：
   - 开发环境：`*`
   - 生产环境：你的服务器 IP

### 2. 环境变量

确保 `.env` 文件存在：
```env
VITE_AMAP_KEY=55e45a29e2fc3af5ea7ab98a0f5d0704
AMAP_WEB_SERVICE_KEY=55e45a29e2fc3af5ea7ab98a0f5d0704
```

---

## 📱 使用流程

1. **打开网站** → 允许位置权限
2. **选择运动类型** → 点击顶部 Tab（篮球/羽毛球/网球）
3. **查看地图** → 自动显示附近场地
4. **调整范围** → 使用范围选择器（1-10 公里）
5. **查看详情** → 点击地图标记或列表卡片
6. **一键导航** → 点击"导航"按钮跳转高德地图 App

---

## 🔧 自定义配置

### 修改默认位置

编辑 `App.jsx`，找到默认位置：
```javascript
const defaultLat = 39.9042  // 纬度
const defaultLng = 116.4074 // 经度
```

### 修改搜索范围

编辑 `App.jsx` 中的 `searchRadius` 初始值：
```javascript
const [searchRadius, setSearchRadius] = useState(3000) // 单位：米
```

### 修改运动类型

编辑 `SPORT_TYPES` 数组：
```javascript
const SPORT_TYPES = [
  { id: 'basketball', name: '篮球', icon: '🏀', keyword: '篮球场', color: '#ff6b6b' },
  { id: 'badminton', name: '羽毛球', icon: '🏸', keyword: '羽毛球场', color: '#4ecdc4' },
  { id: 'tennis', name: '网球', icon: '🎾', keyword: '网球场', color: '#ffe66d' }
]
```

---

## 🐛 常见问题

### Q: 地图不显示/空白？
**A:** 
1. 检查 API Key 是否正确
2. 检查白名单是否设置
3. 检查网络连接
4. 打开浏览器控制台查看错误信息

### Q: 搜索不到场地？
**A:**
1. 扩大搜索范围（使用范围选择器）
2. 更换位置测试
3. 检查 API Key 配额
4. 确认高德 POI 数据覆盖

### Q: 导航无法跳转？
**A:**
1. 需要在手机上有高德地图 App
2. 或使用浏览器打开高德地图网页版
3. 检查浏览器是否允许打开外部链接

### Q: 位置获取失败？
**A:**
1. 检查浏览器位置权限
2. 使用 HTTPS（位置 API 要求）
3. 手动选择默认位置（北京）

---

## 📊 性能优化建议

1. **启用缓存** - 已实现搜索结果缓存
2. **懒加载地图** - 按需加载高德地图 SDK
3. **防抖处理** - 范围选择器添加防抖
4. **图片优化** - 压缩静态资源
5. **代码分割** - 按需加载组件

---

## 🎯 下一步扩展建议

### 功能扩展
- [ ] 收藏功能（LocalStorage/数据库）
- [ ] 历史记录
- [ ] 分享功能（生成分享卡片）
- [ ] 用户评价系统
- [ ] 场地预约
- [ ] 营业时间显示
- [ ] 价格信息展示
- [ ] 设施标签（停车场/淋浴等）

### 技术优化
- [ ] TypeScript 重构
- [ ] 单元测试
- [ ] E2E 测试
- [ ] PWA 支持
- [ ] 离线缓存
- [ ] 多语言支持

### 数据扩展
- [ ] 接入多个地图源（百度/腾讯）
- [ ] 用户自建场地
- [ ] 场地图片上传
- [ ] 实时人流量

---

## 📞 技术支持

- **高德地图文档**: https://lbs.amap.com/
- **React 文档**: https://react.dev/
- **Vite 文档**: https://vitejs.dev/

遇到问题？随时告诉我！🏀🏸🎾
