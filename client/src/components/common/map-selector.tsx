// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker } from "react-leaflet";

interface Location {
  lat: number;
  lng: number;
}

const defaultCenter = { lat: 33.6844, lng: 73.0479 }; // Islamabad

type Props = {
  pickup: Location | null;
  dropoff: Location | null;
};

export const MapSelector: React.FC<Props> = ({ pickup, dropoff }) => {
  return (
    <div className="w-full  h-full flex flex-col gap-2">
      <MapContainer
        center={defaultCenter}
        zoom={7}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {pickup && <Marker position={[pickup.lat, pickup.lng]} />}
        {dropoff && <Marker position={[dropoff.lat, dropoff.lng]} />}
      </MapContainer>
    </div>
  );
};
