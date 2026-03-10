import { useEffect, useState, useCallback } from 'react';
import { loadScript } from '@amap/amap-jsapi-loader';

let mapInstance = null;
let markerList = [];

export function useAMap({ center, zoom = 15, container = 'map-container' } = {}) {
  const [map, setMap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initMap = async () => {
      try {
        const AMap = await loadScript({
          key: import.meta.env.VITE_AMAP_KEY,
          version: '2.0',
          plugins: ['AMap.Geolocation', 'AMap.PlaceSearch'],
        });

        const mapOptions = {
          center: center || [116.397428, 39.90923], // 默认北京
          zoom: zoom,
          style: 'amap://styles/whitedark',
        };

        mapInstance = new AMap.Map(container, mapOptions);
        setMap(mapInstance);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    initMap();

    return () => {
      if (mapInstance) {
        mapInstance.destroy();
        mapInstance = null;
      }
    };
  }, [container]);

  const addMarkers = useCallback((markers = []) => {
    if (!mapInstance) return;

    // 清除旧标记
    markerList.forEach(marker => marker.remove());
    markerList = [];

    // 添加新标记
    markers.forEach((item, index) => {
      const marker = new AMap.Marker({
        position: item.position,
        title: item.title,
        map: mapInstance,
      });

      if (item.content) {
        const infoWindow = new AMap.InfoWindow({
          content: item.content,
          offset: new AMap.Pixel(0, -30),
        });

        marker.on('click', () => {
          infoWindow.open(mapInstance, marker.getPosition());
        });
      }

      markerList.push(marker);
    });
  }, []);

  const setCenter = useCallback((center) => {
    if (mapInstance && center) {
      mapInstance.setCenter(center);
    }
  }, []);

  return { map, loading, error, addMarkers, setCenter };
}

export default useAMap;
