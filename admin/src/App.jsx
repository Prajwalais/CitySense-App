import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function App(){
  const [pins, setPins] = useState([]);
  useEffect(()=>{ axios.get('http://localhost:4000/api/reports/pins').then(r=>setPins(r.data)) },[]);
  return (
    <div style={{padding:20}}>
      <h1>CitySense Admin</h1>
      <table border="1" cellPadding="8">
        <thead><tr><th>ID</th><th>Category</th><th>Trust</th><th>Lat</th><th>Lon</th><th>Reports</th></tr></thead>
        <tbody>{pins.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.category}</td><td>{(p.trust_score||0).toFixed(2)}</td><td>{p.lat}</td><td>{p.lon}</td><td>{JSON.stringify(p.reports)}</td></tr>)}</tbody>
      </table>
    </div>
  )
}
