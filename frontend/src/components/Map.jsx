import React, {useEffect, useState} from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';

const defaultCenter = [12.9716, 77.5946];

export default function MapView(){
  const [pins, setPins] = useState([]);

  const fetchPins = async () => {
    try {
      const r = await axios.get('http://localhost:4000/api/reports/pins');
      setPins(r.data);
    } catch(e){ console.error(e) }
  }

  useEffect(()=>{ fetchPins(); const t = setInterval(fetchPins, 5000); return ()=>clearInterval(t) },[]);

  return (
    <MapContainer center={defaultCenter} zoom={13} style={{height:'100%'}}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {pins.map(pin => (
        pin.lat && pin.lon ? (
        <Marker key={pin.id} position={[pin.lat, pin.lon]}>
          <Popup>
            <strong>{pin.category}</strong><br/>
            Trust: {(pin.trust_score||0).toFixed(2)}<br/>
            Reports: {JSON.stringify(pin.reports)}
          </Popup>
        </Marker>) : null
      ))}
    </MapContainer>
  )
}
