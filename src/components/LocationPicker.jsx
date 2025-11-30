import React, { useState, useRef } from 'react';
import { useJsApiLoader, GoogleMap, Autocomplete, Marker } from '@react-google-maps/api';

const DEFAULT_CENTER = { lat: 20.5937, lng: 78.9629 }; // Center on India by default

function LocationPicker({ onChange }) {
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState(null);
  const autocompleteRef = useRef(null);
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: 'AIzaSyD-EXAMPLE-KEY-1234567890abcdefg', // Replace with your own key
    libraries: ['places'],
  });

  const handlePlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      if (place.geometry && place.geometry.location) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        setCoords({ lat, lng });
        setAddress(place.formatted_address || '');
        if (onChange) onChange({ address: place.formatted_address, lat, lng });
      }
    }
  };

  return (
    <div>
      {isLoaded && (
        <Autocomplete onLoad={ac => (autocompleteRef.current = ac)} onPlaceChanged={handlePlaceChanged}>
          <input
            type="text"
            placeholder="Search location"
            value={address}
            onChange={e => setAddress(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '8px' }}
          />
        </Autocomplete>
      )}
      {isLoaded && coords && (
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '250px' }}
          center={coords}
          zoom={15}
        >
          <Marker position={coords} />
        </GoogleMap>
      )}
    </div>
  );
}

export default LocationPicker;
