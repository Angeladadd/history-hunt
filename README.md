# History Hunt — WWII UK Map 🎯

An interactive map-based website for exploring World War II historical sites across the United Kingdom.

## Features

- **Interactive Map** — Dark-themed Leaflet map with custom markers for each site category
- **Category Filters** — Filter by Museums, Command Centres, Intelligence, Military Sites, Bombing Sites, and Memorials
- **Detail Panel** — Click any site to view descriptions, images, and links to official websites
- **Sidebar List** — Browse all sites in a scrollable list with search-friendly cards
- **Responsive** — Works on desktop and mobile with a collapsible sidebar

## Tech Stack

- **HTML/CSS/JS** — No build step, pure static site
- **Leaflet.js** — Open-source interactive map library
- **CARTO Dark** — Dark-themed map tiles (via OpenStreetMap data)
- **GitHub Pages** — Free static hosting

## Deployment (GitHub Pages)

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch**, select `main` / `/ (root)`
4. Your site will be live at `https://<username>.github.io/history-hunt/`

## Project Structure

```
history-hunt/
├── index.html              # Main entry point
├── css/
│   └── style.css           # All styling
├── js/
│   └── app.js              # Map logic, filters, interactions
├── data/
│   └── locations.json      # GeoJSON with WWII site data
├── LICENSE
└── README.md
```

## Adding New Sites

Edit `data/locations.json` and add a new feature object:

```json
{
  "type": "Feature",
  "geometry": { "type": "Point", "coordinates": [longitude, latitude] },
  "properties": {
    "name": "Site Name",
    "category": "museum|command-centre|intelligence|military-site|bombing-site|memorial",
    "city": "City",
    "description": "Description of the site.",
    "year": "Relevant year(s)",
    "website": "https://...",
    "image": "https://..."
  }
}
```

## License

GPL-3.0 — see [LICENSE](LICENSE) for details.