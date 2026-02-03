import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { mapLocations } from '../data/map';
import { MapPin, Calendar, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// 自定义爱心标记图标
const createHeartIcon = () => {
  return L.divIcon({
    className: 'custom-heart-marker',
    html: `
      <div style="
        width: 36px;
        height: 36px;
        background: linear-gradient(135deg, #FF69B4, #C71585);
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(255, 105, 180, 0.4);
        animation: heartbeat 1.2s ease-in-out infinite;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white" style="transform: rotate(45deg);">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
      <style>
        @keyframes heartbeat {
          0%, 100% { transform: rotate(-45deg) scale(1); }
          50% { transform: rotate(-45deg) scale(1.1); }
        }
      </style>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
};

export default function LoveMap() {
  const [selectedLocation, setSelectedLocation] = useState<typeof mapLocations[0] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([32.5, 119.5]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // 计算路线坐标
  const routeCoordinates = mapLocations.map(loc => [loc.lat, loc.lng] as [number, number]);

  return (
    <section id="map" className="py-20 bg-gradient-to-b from-pink-50/50 to-white">
      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 px-4"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4 font-['Dancing_Script']">
          我们的世界
        </h2>
        <p className="text-pink-500/70 text-lg">
          Love knows no distance
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* 地图 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl shadow-pink-100"
          >
            {isLoaded && (
              <MapContainer
                center={mapCenter}
                zoom={5}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {/* 连线 */}
                <Polyline
                  positions={routeCoordinates}
                  color="#FF69B4"
                  weight={3}
                  dashArray="10, 10"
                  opacity={0.7}
                />

                {/* 标记点 */}
                {mapLocations.map((location) => (
                  <Marker
                    key={location.id}
                    position={[location.lat, location.lng]}
                    icon={createHeartIcon()}
                    eventHandlers={{
                      click: () => setSelectedLocation(location),
                    }}
                  >
                    <Popup className="custom-popup">
                      <div className="p-2 min-w-[200px]">
                        <img
                          src={location.photo}
                          alt={location.name}
                          className="w-full h-32 object-cover rounded-lg mb-2"
                        />
                        <h4 className="font-bold text-pink-600">{location.name}</h4>
                        <p className="text-sm text-gray-600">{location.description}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            )}
          </motion.div>

          {/* 地点列表 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg shadow-pink-100 border border-pink-100">
              <h3 className="text-lg font-bold text-pink-600 mb-4 flex items-center gap-2">
                <Navigation className="w-5 h-5" />
                足迹路线
              </h3>
              
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {mapLocations.map((location, index) => (
                  <motion.div
                    key={location.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 182, 193, 0.1)' }}
                    className={`p-3 rounded-xl cursor-pointer transition-all ${
                      selectedLocation?.id === location.id
                        ? 'bg-pink-100 border border-pink-300'
                        : 'bg-pink-50/50 border border-transparent'
                    }`}
                    onClick={() => {
                      setSelectedLocation(location);
                      setMapCenter([location.lat, location.lng]);
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-pink-400 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-800 text-sm truncate">
                          {location.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {location.date}
                        </div>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                          {location.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 统计 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl p-4 text-white"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-pink-100 text-sm">一起去过</p>
                  <p className="text-2xl font-bold">{mapLocations.length} 个城市</p>
                </div>
                <MapPin className="w-10 h-10 text-pink-200" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
