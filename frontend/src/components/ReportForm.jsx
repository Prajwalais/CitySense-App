import React, {useState} from 'react';
import axios from 'axios';

export default function ReportForm(){
  const [text,setText] = useState('');
  const [file,setFile] = useState(null);
  const [lat,setLat] = useState('');
  const [lon,setLon] = useState('');
  const submit = async () => {
    const fd = new FormData();
    fd.append('text', text);
    if (file) fd.append('media', file);
    if (lat) fd.append('latitude', lat);
    if (lon) fd.append('longitude', lon);
    try {
      const r = await axios.post('http://localhost:4000/api/reports', fd, {headers:{'Content-Type':'multipart/form-data'}});
      alert('Submitted: ' + JSON.stringify(r.data));
    } catch(e){ alert('Error'); console.error(e) }
  };
  return (
    <div>
      <textarea placeholder="Describe the issue..." value={text} onChange={e=>setText(e.target.value)} style={{width:'100%',height:120}}/>
      <input type="file" onChange={e=>setFile(e.target.files[0])}/>
      <div style={{marginTop:8}}>
        <input placeholder="Latitude" value={lat} onChange={e=>setLat(e.target.value)} />
        <input placeholder="Longitude" value={lon} onChange={e=>setLon(e.target.value)} />
      </div>
      <button onClick={submit} style={{marginTop:10}}>Submit Report</button>
    </div>
  )
}
