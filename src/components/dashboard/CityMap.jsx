import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";

import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});


// Smoothly move map when city changes
function ChangeMapView({ center }) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.flyTo(center, 12, {
        duration: 2,
      });
    }
  }, [center, map]);

  return null;
}


// Animated glowing marker
const glowingIcon = L.divIcon({
  className: "custom-city-marker",

  html: `
    <div class="city-marker-wrapper">

      <div class="city-pulse"></div>

      <div class="city-marker">
  <span>●</span>
</div>

    </div>
  `,

  iconSize: [40, 40],
  iconAnchor: [20, 20],
});


// Main Map
function CityMap({ location }) {

  const defaultCenter = [20.5937, 78.9629];

  const center = location
    ? [location.latitude, location.longitude]
    : defaultCenter;

  return (

    <div className="relative bg-slate-950 rounded-2xl overflow-hidden shadow-2xl border border-cyan-500/20">

      {/* Map Header */}

      <div className="absolute top-4 left-4 z-[1000]">

        <div className="bg-slate-950/90 backdrop-blur-md border border-cyan-400/30 rounded-xl px-5 py-3 shadow-xl">

          <p className="text-cyan-400 text-sm font-semibold">
            🌐 CITY MONITORING
          </p>

          <p className="text-white text-lg font-bold">
            {location ? location.city : "India"}
          </p>

        </div>

      </div>


      {/* Live Indicator */}

      <div className="absolute top-4 right-4 z-[1000]">

        <div className="flex items-center gap-2 bg-slate-950/90 backdrop-blur-md border border-green-400/30 rounded-xl px-4 py-2">

          <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>

          <span className="text-green-400 text-sm font-semibold">
            LIVE
          </span>

        </div>

      </div>


      <MapContainer
  center={center}
  zoom={5}
  zoomControl={false}
  scrollWheelZoom={true}
        style={{
          height: "550px",
          width: "100%",
        }}
      >

        {/* Futuristic Dark Map */}

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />


        {/* Smooth city movement */}

        <ChangeMapView center={center} />


        {location && (

          <>

            {/* Radar / Glow Circle */}

            <Circle
              center={center}
              radius={5000}
              pathOptions={{
                color: "#06b6d4",
                fillColor: "#06b6d4",
                fillOpacity: 0.08,
                weight: 2,
              }}
            />


            {/* Animated City Marker */}

            <Marker
              position={center}
              icon={glowingIcon}
            >

              <Popup>

                <div className="text-center">

                  <strong>
                    {location.city}
                  </strong>

                  <br />

                  {location.country}

                  <br />

                  🌡 {location.temperature}°C

                  <br />

                  💨 {location.windspeed} km/h

                  <br />

                  💧 {location.humidity}%

                </div>

              </Popup>

            </Marker>

          </>

        )}

      </MapContainer>

    </div>

  );
}

export default CityMap;