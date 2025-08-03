/* eslint-disable */

mapboxgl.accessToken =
  'pk.eyJ1IjoiaGVtemFrYXJlY2hlIiwiYSI6ImNtY2RtMXo4dTBobXcybHNibzgzYmRjNjEifQ.tGqCvAJTAnAgr6pG8O7uHQ';
const map = new mapboxgl.Map({
  container: 'map', // container ID
  style: 'mapbox://styles/mapbox/streets-v12', // style URL
  center: [-74.5, 40], // starting position [lng, lat]
  zoom: 9, // starting zoom
});
