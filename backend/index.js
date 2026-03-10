import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// 中间件
app.use(cors())
app.use(express.json())

// 高德地图 API 配置
const AMAP_KEY = process.env.AMAP_WEB_SERVICE_KEY

// API 路由：搜索周边场地
app.get('/api/venues', async (req, res) => {
  const { lat, lng, keyword, radius = 3000 } = req.query
  
  if (!lat || !lng || !keyword) {
    return res.status(400).json({ 
      status: 'error', 
      message: '缺少必要参数：lat, lng, keyword' 
    })
  }

  try {
    const url = new URL('https://restapi.amap.com/v3/place/around')
    url.searchParams.set('key', AMAP_KEY)
    url.searchParams.set('location', `${lng},${lat}`)
    url.searchParams.set('types', keyword)
    url.searchParams.set('radius', radius)
    url.searchParams.set('offset', '20')

    const response = await fetch(url.toString())
    const data = await response.json()

    if (data.status === '1') {
      res.json({ 
        status: 'ok', 
        count: data.pois?.length || 0,
        venues: data.pois 
      })
    } else {
      res.status(500).json({ 
        status: 'error', 
        message: data.info || '高德 API 调用失败' 
      })
    }
  } catch (error) {
    console.error('搜索失败:', error)
    res.status(500).json({ 
      status: 'error', 
      message: '服务器错误' 
    })
  }
})

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务运行正常' })
})

// 启动服务
app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动：http://localhost:${PORT}`)
  console.log(`📍 位置服务 API：http://localhost:${PORT}/api/venues`)
})
