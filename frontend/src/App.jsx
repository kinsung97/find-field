import { useState, useEffect, useRef, useCallback } from 'react'
import AMapLoader from '@amap/amap-jsapi-loader'
import './App.css'

// 运动类型配置
const SPORT_TYPES = [
  { id: 'basketball', name: '篮球', icon: '🏀', keyword: '篮球场', color: '#ff6b6b' },
  { id: 'badminton', name: '羽毛球', icon: '🏸', keyword: '羽毛球场', color: '#4ecdc4' },
  { id: 'tennis', name: '网球', icon: '🎾', keyword: '网球场', color: '#ffe66d' }
]

// 高德地图 POI 搜索 API
const AMAP_POI_API = 'https://restapi.amap.com/v3/place/around'
const searchCache = new Map()

function App() {
  const [currentSport, setCurrentSport] = useState('basketball')
  const [venues, setVenues] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [location, setLocation] = useState(null)
  const [searchRadius, setSearchRadius] = useState(3000)
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  const currentType = SPORT_TYPES.find(t => t.id === currentSport)

  // 初始化位置
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.latitude
          const lng = position.longitude
          setLocation({ lat, lng })
          initMap(lat, lng)
        },
        () => {
          const defaultLat = 39.9042
          const defaultLng = 116.4074
          setLocation({ lat: defaultLat, lng: defaultLng })
          initMap(defaultLat, defaultLng)
        }
      )
    } else {
      const defaultLat = 39.9042
      const defaultLng = 116.4074
      setLocation({ lat: defaultLat, lng: defaultLng })
      initMap(defaultLat, defaultLng)
    }
  }, [])

  const initMap = (lat, lng) => {
    if (window.AMap) {
      createMap(lat, lng)
    } else {
      AMapLoader.load({
        key: import.meta.env.VITE_AMAP_KEY,
        version: '2.0',
        plugins: ['AMap.Scale', 'AMap.ToolBar']
      }).then((AMap) => {
        window.AMap = AMap
        createMap(lat, lng)
      }).catch(err => {
        console.error('地图加载失败:', err)
        setError('地图加载失败，请检查网络或 API Key')
      })
    }
  }

  const createMap = (lat, lng) => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.destroy()
    }

    const map = new window.AMap.Map(mapRef.current, {
      zoom: 14,
      center: [lng, lat],
      viewMode: '3D'
    })

    mapInstanceRef.current = map
    map.addControl(new window.AMap.Scale())
    map.addControl(new window.AMap.ToolBar())
  }

  const searchVenues = useCallback(async () => {
    if (!location) return
    setLoading(true)
    setError('')

    try {
      const keyword = currentType.keyword
      const { lat, lng } = location
      const response = await fetch(
        `${AMAP_POI_API}?key=${import.meta.env.AMAP_WEB_SERVICE_KEY}&location=${lng},${lat}&types=${keyword}&radius=${searchRadius}&offset=20`
      )
      const data = await response.json()

      if (data.status === '1' && data.pois) {
        setVenues(data.pois)
        updateMarkers(data.pois)
        if (data.pois.length === 0) {
          setError(`附近${searchRadius/1000}公里内未找到${currentType.name}场地`)
        }
      } else {
        setError('未找到场地，请尝试其他位置或运动类型')
      }
    } catch (err) {
      console.error('搜索失败:', err)
      setError('搜索失败，请检查网络或 API Key')
    } finally {
      setLoading(false)
    }
  }, [location, currentType, searchRadius])

  const updateMarkers = (pois) => {
    if (!mapInstanceRef.current) return
    markersRef.current.forEach(marker => marker.setMap(null))
    markersRef.current = []

    pois.forEach(poi => {
      const marker = new window.AMap.Marker({
        position: poi.location,
        title: poi.name,
        map: mapInstanceRef.current
      })

      marker.on('click', () => {
        const infoWindow = new window.AMap.InfoWindow({
          content: `
            <div style="padding: 10px;">
              <h3 style="margin-bottom: 8px;">${poi.name}</h3>
              <p style="margin-bottom: 4px;">📍 ${poi.address || poi.addr}</p>
              <p style="margin-bottom: 4px;">📞 ${poi.tel || '暂无电话'}</p>
              <button onclick="window.open('amapuri://route/plan/?dname=${encodeURIComponent(poi.name)}&dcoordinates=${poi.location.lng},${poi.location.lat}')" style="background: #1890ff; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; margin-top: 8px;">
                🧭 导航到这里
              </button>
            </div>
          `,
          offset: new window.AMap.Pixel(0, -10)
        })
        infoWindow.open(mapInstanceRef.current, marker.getPosition())
      })

      markersRef.current.push(marker)
    })
  }

  useEffect(() => {
    if (location) {
      searchVenues()
    }
  }, [currentSport, location, searchVenues])

  const openNavigation = (venue) => {
    const scheme = `amapuri://route/plan/?dname=${encodeURIComponent(venue.name)}&dcoordinates=${venue.location?.lng},${venue.location?.lat}`
    window.open(scheme, '_blank')
  }

  const handleRadiusChange = (e) => {
    setSearchRadius(Number(e.target.value))
    setTimeout(searchVenues, 100)
  }

  return (
    <div className="app">
      <header className="header" style={{ background: `linear-gradient(135deg, ${currentType.color} 0%, ${currentType.color}dd 100%)` }}>
        <h1>运动场地查找器</h1>
        <div className="sport-tabs">
          {SPORT_TYPES.map(type => (
            <button
              key={type.id}
              className={`sport-tab ${currentSport === type.id ? 'active' : ''}`}
              onClick={() => setCurrentSport(type.id)}
              style={{ '--sport-color': type.color }}
            >
              <span className="icon">{type.icon}</span>
              <span className="name">{type.name}</span>
            </button>
          ))}
        </div>
      </header>

      <main className="main">
        <div className="map-section">
          <div className="map-header">
            <h2>{currentType.icon} 附近{currentType.name}场地</h2>
            <div className="controls">
              <select value={searchRadius} onChange={handleRadiusChange} className="radius-select">
                <option value="1000">1 公里</option>
                <option value="2000">2 公里</option>
                <option value="3000">3 公里</option>
                <option value="5000">5 公里</option>
                <option value="10000">10 公里</option>
              </select>
              <button 
                className="refresh-btn"
                onClick={searchVenues}
                disabled={loading}
              >
                {loading ? '🔄 搜索中...' : '🔄 刷新'}
              </button>
            </div>
          </div>
          <div ref={mapRef} className="map-container" />
        </div>

        <div className="venues-section">
          <h3>找到 {venues.length} 个场地</h3>
          
          {loading && <div className="loading">🔄 加载中...</div>}
          {error && <div className="error">⚠️ {error}</div>}
          
          <div className="venues-list">
            {venues.map((venue, index) => (
              <div key={venue.id || index} className="venue-card">
                <div className="venue-info">
                  <h4>{venue.name}</h4>
                  <p className="address">📍 {venue.address || venue.addr || '暂无地址'}</p>
                  {venue.tel && <p className="phone">📞 {venue.tel}</p>}
                  {venue.distance && (
                    <p className="distance">📏 距离：{Math.round(venue.distance)}米</p>
                  )}
                </div>
                <button 
                  className="navigate-btn"
                  onClick={() => openNavigation(venue)}
                >
                  🧭 导航
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
