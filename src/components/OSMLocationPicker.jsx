import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function SearchBox({ onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    setQuery(e.target.value);
    if (e.target.value.length > 2) {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(e.target.value)}`);
      const data = await res.json();
      setResults(data);
    } else {
      setResults([]);
    }
  };

  return (
    <div style={{ marginBottom: 8 }}>
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search location..."
        style={{ width: '100%', padding: '8px', fontSize: '16px', boxSizing: 'border-box' }}
      />
      {results.length > 0 && (
        <ul style={{ background: '#fff', border: '1px solid #ccc', listStyle: 'none', padding: 0, margin: 0, maxHeight: 120, overflowY: 'auto' }}>
          {results.map((r) => (
            <li key={r.place_id} style={{ padding: '6px', cursor: 'pointer' }} onClick={() => { onSelect(r); setQuery(r.display_name); setResults([]); }}>
              {r.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function OSMLocationPicker({ onChange }) {
  const [position, setPosition] = useState([20.5937, 78.9629]); // Default: India
  const [address, setAddress] = useState('');

  function MapClickHandler() {
    useMapEvents({
      click: async (e) => {
        setPosition([e.latlng.lat, e.latlng.lng]);
        // Reverse geocode
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.latlng.lat}&lon=${e.latlng.lng}`);
        const data = await res.json();
        setAddress(data.display_name || '');
        if (onChange) onChange({ address: data.display_name, lat: e.latlng.lat, lng: e.latlng.lng });
      }
    });
    return null;
  }

  const handleSelect = (result) => {
    setPosition([parseFloat(result.lat), parseFloat(result.lon)]);
    setAddress(result.display_name);
    if (onChange) onChange({ address: result.display_name, lat: parseFloat(result.lat), lng: parseFloat(result.lon) });
  };

  return (
    <div>
      <SearchBox onSelect={handleSelect} />
      <MapContainer center={position} zoom={13} style={{ height: '250px', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} />
        <MapClickHandler />
      </MapContainer>
      {address && (
        <div style={{ marginTop: 8 }}>
          <strong>Selected Address:</strong> {address}<br />
          <strong>Latitude:</strong> {position[0]}<br />
          <strong>Longitude:</strong> {position[1]}
        </div>
      )}
    </div>
  );
}

export default OSMLocationPicker;
