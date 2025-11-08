import streamlit as st
import requests
from PIL import Image

st.set_page_config(page_title='CitySense Prototype')

st.title('CitySense — Prototype Demo')

st.sidebar.header('New Report')
text = st.sidebar.text_area('Text description')
uploaded = st.sidebar.file_uploader('Image', type=['png','jpg','jpeg'])
lat = st.sidebar.text_input('Latitude')
lon = st.sidebar.text_input('Longitude')

if st.sidebar.button('Submit (to backend)'):
    files = {}
    data = {'text': text}
    if lat: data['latitude'] = lat
    if lon: data['longitude'] = lon
    files_payload = {'media': (uploaded.name, uploaded.getvalue())} if uploaded else None
    try:
        resp = requests.post('http://localhost:4000/api/reports', data=data, files=files_payload)
        st.write(resp.json())
    except Exception as e:
        st.write('Submit error:', e)

st.header('Event Pins (live)')
try:
    r = requests.get('http://localhost:4000/api/reports/pins')
    st.write(r.json())
except Exception as e:
    st.write('Unable to fetch pins: ', e)
