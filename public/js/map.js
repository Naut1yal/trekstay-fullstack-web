mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: 'map', // matches <div id="map">
  style: 'mapbox://styles/mapbox/streets-v12',
  center: listing.geometry.coordinates, // [Longitude, Latitude] from db
  zoom: 10
});

const marker = new mapboxgl.Marker({ color: "red", rotation:55 })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`
    )
  )
  .addTo(map);