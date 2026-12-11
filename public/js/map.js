mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: 'map', // matches <div id="map">
  style: 'mapbox://styles/mapbox/streets-v12',
  center: listing.geometry.coordinates, // [Longitude, Latitude] from db
  zoom: 10,
  cooperativeGestures: true // Prevents map from hijacking 1-finger page scrolling on mobile
});

map.addControl(new mapboxgl.NavigationControl(), 'top-right');

const marker = new mapboxgl.Marker({ color: "red", rotation: 55 })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25, maxWidth: "240px" }).setHTML(
      `<h6 class="fw-bold mb-1 text-dark">${listing.title}</h6><p class="mb-0 small text-muted">Exact location will be provided after booking</p>`
    )
  )
  .addTo(map);
