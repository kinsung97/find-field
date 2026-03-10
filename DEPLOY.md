# 部署到 Vercel 指南

## 方法一：使用 Vercel CLI（推荐）

### 1. 安装 Vercel CLI
```bash
npm install -g vercel
```

### 2. 登录 Vercel
```bash
vercel login
```

### 3. 部署项目
```bash
cd /home/kins/.openclaw/workspace/sports-finder
vercel --prod
```

### 4. 配置环境变量
在 Vercel 控制台添加环境变量：
- `VITE_AMAP_KEY` = 你的高德地图 API Key

---

## 方法二：从 GitHub 导入（最简单）

### 1. 访问 Vercel
打开 https://vercel.com

### 2. 导入项目
- 点击 "Add New Project"
- 选择 GitHub 仓库 `find-field`
- 点击 "Import"

### 3. 配置构建设置
- **Framework Preset**: Vite
- **Build Command**: `cd frontend && npm run build`
- **Output Directory**: `frontend/dist`
- **Root Directory**: `./`

### 4. 添加环境变量
点击 "Environment Variables"，添加：
- Name: `VITE_AMAP_KEY`
- Value: `55e45a29e2fc3af5ea7ab98a0f5d0704`

### 5. 部署
点击 "Deploy"

等待 1-2 分钟，就会获得一个公网地址，比如：
```
https://find-field.vercel.app
```

---

## 方法三：使用 GitHub Actions 自动部署

项目已配置 `.github/workflows/deploy.yml`，推送代码后会自动部署。

---

## 部署后配置

### 重要：设置高德地图白名单

部署成功后，需要更新高德地图白名单：

1. 访问 https://console.amap.com/
2. 找到你的应用
3. 设置白名单为 Vercel 域名，比如：
   ```
   find-field.vercel.app
   ```
   或
   ```
   *.vercel.app
   ```

---

## 验证部署

部署完成后，访问你的 Vercel 地址，应该能看到：
- ✅ 彩色顶部导航栏
- ✅ 高德地图正常显示
- ✅ 场地列表

---

## 自定义域名（可选）

在 Vercel 控制台可以绑定自己的域名：
1. 进入项目设置
2. 点击 "Domains"
3. 添加你的域名
4. 按照提示配置 DNS

---

**推荐使用方法二（从 GitHub 导入），最简单！**
