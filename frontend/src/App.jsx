import React from 'react';
import MapView from './components/Map';
import ReportForm from './components/ReportForm';

export default function App(){
  return (
    <div style={{display:'flex',height:'100vh'}}>
      <div style={{flex:1}}><MapView/></div>
      <div style={{width:400,padding:20,borderLeft:'1px solid #ddd'}}>
        <h2>Report an Issue</h2>
        <ReportForm/>
      </div>
    </div>
  )
}
