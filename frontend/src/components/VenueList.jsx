import React from 'react';
import './VenueList.css';

function VenueList({ venues, onSelectVenue, sportType }) {
  if (!venues || venues.length === 0) {
    return (
      <div className="venue-list-empty">
        <p>暂无场地信息</p>
        <p style={{ fontSize: '14px', color: '#999' }}>尝试调整搜索范围或切换运动类型</p>
      </div>
    );
  }

  return (
    <div className="venue-list">
      <div className="venue-count">找到 {venues.length} 个场地</div>
      {venues.map((venue, index) => (
        <div 
          key={venue.id || index} 
          className="venue-item"
          onClick={() => onSelectVenue(venue)}
        >
          <div className="venue-header">
            <h3 className="venue-name">{venue.name}</h3>
            {venue.rating && (
              <span className="venue-rating">⭐ {venue.rating}</span>
            )}
          </div>
          
          <div className="venue-info">
            {venue.address && (
              <p className="venue-address">📍 {venue.address}</p>
            )}
            {venue.distance && (
              <p className="venue-distance">📏 约 {venue.distance} 米</p>
            )}
            {venue.phone && (
              <p className="venue-phone">📞 {venue.phone}</p>
            )}
          </div>

          <div className="venue-actions">
            <button 
              className="btn-navigate"
              onClick={(e) => {
                e.stopPropagation();
                window.open(`https://uri.amap.com/navigation?from=&to=${venue.location}&name=${encodeURIComponent(venue.name)}`, '_blank');
              }}
            >
              🧭 导航
            </button>
            <button className="btn-details">
              查看详情
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default VenueList;
