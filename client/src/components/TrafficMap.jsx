import { motion } from "framer-motion";
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const colorByLevel = {
  smooth: "#4ade80",
  moderate: "#facc15",
  heavy: "#fb7185"
};

const hotspotIcon = new L.DivIcon({
  className: "hotspot-icon",
  html: `<div style="width:18px;height:18px;border-radius:999px;background:#ff5b6e;box-shadow:0 0 0 6px rgba(255,91,110,0.18),0 0 18px rgba(255,91,110,0.5);"></div>`,
  iconSize: [18, 18]
});

export const TrafficMap = ({ roads }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="relative h-[560px] overflow-hidden rounded-[32px] border border-white/10 bg-panel/80 p-3 shadow-glow"
  >
    <div className="absolute inset-0 bg-grid bg-[size:18px_18px] opacity-20" />
    <MapContainer center={[12.9716, 77.5946]} zoom={11} scrollWheelZoom className="relative z-10">
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {roads.map((road) => (
        <Polyline
          key={road.roadId}
          positions={road.location.map((point) => [point.lat, point.lng])}
          pathOptions={{
            color: colorByLevel[road.congestionLevel],
            weight: road.congestionLevel === "heavy" ? 9 : 7,
            opacity: 0.92
          }}
        >
          <Popup>
            <div className="space-y-1 text-sm">
              <p className="font-semibold">{road.roadName}</p>
              <p>Speed: {road.averageSpeed} km/h</p>
              <p>Vehicle Count: {road.vehicleCount}</p>
              <p>Predicted: {road.prediction.predicted_status}</p>
              <p>Confidence: {Math.round(road.prediction.confidence * 100)}%</p>
            </div>
          </Popup>
        </Polyline>
      ))}

      {roads.map((road) => {
        if (road.prediction.predicted_status === "smooth") return null;
        const hotspot = road.location[1] || road.location[0];

        return (
          <Marker key={`${road.roadId}-hotspot`} position={[hotspot.lat, hotspot.lng]} icon={hotspotIcon}>
            <Popup>
              <div className="space-y-2 text-sm">
                <p className="font-semibold">{road.roadName}</p>
                <p className="text-rose-400">Predicted hotspot in {road.prediction.etaMinutes} mins</p>
                <p>{road.prediction.reason}</p>
              </div>
            </Popup>
          </Marker>
        );
      })}

      {roads.map((road) => {
        const anchor = road.location[0];

        return (
          <CircleMarker
            key={`${road.roadId}-pulse`}
            center={[anchor.lat, anchor.lng]}
            radius={4 + road.trafficDensity * 5}
            pathOptions={{
              color: colorByLevel[road.congestionLevel],
              fillColor: colorByLevel[road.congestionLevel],
              fillOpacity: 0.75
            }}
          />
        );
      })}
    </MapContainer>
  </motion.div>
);
