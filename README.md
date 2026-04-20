# StudyHub

StudyHub is a React + Vite application for planning country allocation and selecting study sites for a clinical trial scenario.

The app has two main workflows:

- Country Allocation: review country-level metrics, adjust constraints, and calculate allocation outcomes.
- Site Selection: search and filter sites by country, inspect ranked site cards, and view locations on an interactive map.

## Features

### Country Page (`/country`)

- Scenario highlights for recruitment rate, countries, sites, patients, and LPFV month.
- Editable allocation constraints:
	- Max sites
	- Min patients per country  
- AG Grid powered country table with:
	- custom sortable headers
	- pinned rows
	- row highlighting
	- delete country action
	- quick navigation to country-specific site view
- Allocation calculations derived from recruitment rates, startup months, and patient counts.

### Site Page (`/site?country=<name>`)

- Country-aware site browser driven by query params.
- Search by site name/city/state.
- Bookmarked-only toggle filter.
- Ranked site list cards (bookmarked + score sorting).
- Map/List display mode toggle.
- Interactive map rendering via Highcharts map + OpenStreetMap tiled layer.

## Tech Stack

- React 19
- Vite 8
- React Router 7
- AG Grid Community + React wrapper
- Highcharts + highcharts-react-official
- react-icons
- react-country-flag

## Data and State

- Data source is local JSON in `src/data/`:
	- `countries.json`
	- `sites.json`
- Services return cloned dataset objects:
	- `src/services/countryService.js`
	- `src/services/siteService.js`
- State is handled with custom React hooks:
	- `src/store/useCountryStore.js`
	- `src/store/useSiteStore.js`

## Routes

- `/` redirects to `/country`
- `/country` country allocation workspace
- `/site` site selection workspace (expects optional `country` search param)

## Screenshots

### Country Allocation

![Country Allocation](public/country-allocation.png)

### Country Table Actions

![Country Table Actions](public/country-table-actions.png)

### Site Selection Map View

![Site Selection Map View](public/site-selection-map.png)

### Site Selection List View

![Site Selection List View](public/site-selection-list.png)

## Project Structure

```text
src/
	main.jsx                      # app entry point
	App.jsx                       # router setup
	App.css                       # app-level styles
	index.css                     # global styles

	app/
		country/
			page.jsx                  # country allocation screen
			components/
				CountryTable.jsx        # AG Grid country table

		site/
			page.jsx                  # site selection screen
			components/
				SiteCard.jsx            # individual site card
				SiteList.jsx            # site list wrapper
				SiteMap.jsx             # Highcharts map view

	components/
		Common/
			Button.jsx                # shared button component
			Card.jsx                  # shared card component
			Table.jsx                 # shared table component
		Layout/
			AppLayout.jsx             # sidebar + main layout shell

	data/
		countries.json              # mock country dataset
		sites.json                  # mock site dataset

	services/
		countryService.js           # country data access layer
		siteService.js              # site data access layer

	store/
		useCountryStore.js          # country page state and calculations
		useSiteStore.js             # site page state and filters

	utils/
		helpers.js                  # shared utility helpers
		mapData.js                  # map-related helper data

	assets/
		hero.png                    # README/app preview asset
```

### Structure Overview

- `app/` contains feature-level pages and feature-specific components.
- `components/` contains reusable UI and layout building blocks.
- `data/` stores local mock JSON used by the app.
- `services/` abstracts reading and cloning mock data.
- `store/` contains custom hooks for page-level state and derived data.
- `utils/` contains shared helper functions and map-related utilities.

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
npm install
```

If dependency resolution fails in your environment, use:

```bash
npm install --legacy-peer-deps
```

### Run Development Server

```bash
npm run dev
```

Open the local URL shown by Vite (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```
