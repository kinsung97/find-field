#!/bin/bash

# 运动场地查找器 - 启动脚本
# 使用方法：./start.sh

echo "🏀 运动场地查找器 - 启动中..."
echo ""

# 检查前端依赖
if [ ! -d "frontend/node_modules" ]; then
  echo "📦 首次运行，安装前端依赖..."
  cd frontend
  npm install
  cd ..
fi

# 检查后端依赖
if [ ! -d "backend/node_modules" ]; then
  echo "📦 首次运行，安装后端依赖..."
  cd backend
  npm install
  cd ..
fi

echo ""
echo "✅ 依赖检查完成"
echo ""
echo "🚀 启动方式："
echo ""
echo "方式一：仅启动前端（推荐）"
echo "  cd frontend && npm run dev"
echo ""
echo "方式二：前后端一起启动"
echo "  # 终端 1 - 后端"
echo "  cd backend && npm run dev"
echo ""
echo "  # 终端 2 - 前端"
echo "  cd frontend && npm run dev"
echo ""
echo "📱 启动后访问：http://localhost:5173"
echo ""
echo "⚠️  重要：记得在高德开放平台设置 API Key 白名单！"
echo "   网址：https://console.amap.com/"
echo ""
