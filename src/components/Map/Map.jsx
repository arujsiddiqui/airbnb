import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./Map.css";

function Map({ property }) {
  if (
    !property ||
    property.latitude === undefined ||
    property.longitude === undefined
  ) {
    return null;
  }

  return (
    <div className="map-section">
      <h2>Where you'll be</h2>

      <p className="map-location">
        {property.location}
      </p>

      <MapContainer
        center={[
          property.latitude,
          property.longitude,
        ]}
        zoom={12}
        scrollWheelZoom={true}
        dragging={true}
        doubleClickZoom={true}
        touchZoom={true}
        zoomControl={true}
        className="leaflet-map"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={[
            property.latitude,
            property.longitude,
          ]}
        >
          <Popup>
            <strong>{property.place}</strong>
            <br />
            ₹{property.price.toLocaleString()} / night
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default Map;