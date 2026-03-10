// 运动类型关键词映射
const sportKeywords = {
  basketball: '篮球场',
  badminton: '羽毛球场',
  tennis: '网球场',
};

// 搜索周边运动场地
export async function searchVenues({ location, keyword, radius = 2000 }) {
  const apiKey = import.meta.env.VITE_AMAP_KEY;
  
  if (!apiKey) {
    console.error('缺少高德地图 API Key');
    return [];
  }

  try {
    const url = new URL('https://restapi.amap.com/v3/place/around');
    url.searchParams.append('key', apiKey);
    url.searchParams.append('location', location); // 格式："116.397428,39.90923"
    url.searchParams.append('types', '体育场馆');
    url.searchParams.append('keyword', keyword);
    url.searchParams.append('radius', radius.toString());
    url.searchParams.append('offset', '20');
    url.searchParams.append('page', '1');
    url.searchParams.append('extensions', 'all');

    const response = await fetch(url.toString());
    const data = await response.json();

    if (data.status === '1' && data.pois) {
      return data.pois.map(poi => ({
        id: poi.id,
        name: poi.name,
        address: poi.address,
        location: poi.location, // 经纬度字符串 "116.397428,39.90923"
        distance: poi.distance || null,
        phone: poi.tel || null,
        type: poi.type,
        rating: poi.biz_ext?.rating || null,
      }));
    }

    return [];
  } catch (error) {
    console.error('搜索场地失败:', error);
    return [];
  }
}

// 根据运动类型获取关键词
export function getSportKeyword(sportType) {
  return sportKeywords[sportType] || '运动场';
}

// 获取用户当前位置
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('浏览器不支持地理位置'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          longitude: position.coords.longitude,
          latitude: position.coords.latitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  });
}
