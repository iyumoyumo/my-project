import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function ChangeView({ center }) {
  const map = useMap();
  map.setView(center, 15);
  return null;
}

export default function MapSearch() {
  const [keyword, setKeyword] = useState("");
  const [position, setPosition] = useState([35.681236, 139.767125]); // 東京駅

  const handleSearch = async () => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${keyword}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);
      setPosition([lat, lon]);
    } else {
      alert("場所が見つかりません");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>地図検索</h2>

      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="場所を入力"
      />
      <button onClick={handleSearch}>検索</button>

      <div style={{ height: "500px", marginTop: 20 }}>
        <MapContainer center={position} zoom={13} style={{ height: "100%" }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <ChangeView center={position} />
          <Marker position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
