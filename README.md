# Mapping a week of earthquakes

This Leaflet map reads the USGS feed for earthquakes reported during the past seven days. Larger circles mark higher magnitudes. Color shows depth, so two nearby events can look quite different. Click either one for its location, magnitude, and depth in kilometers.

| Marker color | Depth |
| --- | --- |
| Green | Up to 15 km |
| Yellow | Above 15 km through 25 km |
| Red | Above 25 km |

Run `python -m http.server 8000` in the repository folder and open `http://localhost:8000/`. The map requires internet access for the earthquake feed and map tiles. The [map code](static/js/logic.js) contains the depth thresholds and the [USGS data feed](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson) supplies the events.
