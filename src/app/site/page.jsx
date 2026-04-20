import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import SiteMap from './components/SiteMap.jsx'
import SiteList from './components/SiteList.jsx'
import { useSiteStore } from '../../store/useSiteStore.js'
import { IoSearchOutline } from "react-icons/io5"
import { FaBookmark } from "react-icons/fa"
import CountryFlag from "react-country-flag";

import { FaHospital, FaStethoscope, FaHandshake, FaChartLine, FaFileMedical } from "react-icons/fa";

function Dropdown({ value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="site-filter-select custom-dropdown" ref={ref}>

      <span
        onClick={() => setOpen(prev => !prev)}
      >

        Country
      </span>

      <div
        className="dropdown-display"
        onClick={() => setOpen(prev => !prev)}
      >
        <span>{value}</span>
        <span className={`arrow ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="dropdown-menu">
          {options.map((country) => (
            <div
              key={country}
              className={`dropdown-item ${country === value ? "active" : ""}`}
              onClick={() => {
                onChange(country)
                setOpen(false)
              }}
            >
              {country}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}




function FilterChip({ label, value, options, onChange }) {
  return (
    <label className="site-filter-select">
      <span>{label}</span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}


function SitePage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const requestedCountry =
    searchParams.get('country') ?? 'United States'

  const store = useSiteStore(requestedCountry)

  useEffect(() => {
    if (store.availableCountries.length === 0) return

    if (!store.availableCountries.includes(requestedCountry)) {
      setSearchParams(
        { country: store.availableCountries[0] },
        { replace: true }
      )
    }
  }, [requestedCountry, setSearchParams, store.availableCountries])

  function updateCountry(country) {
    setSearchParams({ country })
  }

  return (
    <div className="site-selection-page">
      <section className="planner-shell site-selection-shell">

        {/* HEADER */}
        <div className="site-selection-header">
          <div className="site-header-copy">
            <h2>{store.currentCountryLabel} Site Selection</h2>

            <button
              type="button"
              className="site-admin-pill"
              onClick={() => navigate('/country')}
            >
              Back to Countries
            </button>
          </div>

          <Dropdown
            value={store.currentCountryLabel}
            options={store.availableCountries}
            onChange={updateCountry}
          />
        </div>

        <div className="site-toolbar">

          <label className="site-search-bar">
            <IoSearchOutline />
            <input
              type="search"
              value={store.search}
              onChange={(event) => store.setSearch(event.target.value)}
              placeholder={`Search sites in ${store.currentCountryLabel}`}
            />
          </label>

          <button
            type="button"
            className={`site-filter-chip${store.filters.bookmarkedOnly ? ' is-active' : ''}`}
            onClick={() =>
              store.updateFilter(
                'bookmarkedOnly',
                !store.filters.bookmarkedOnly
              )
            }
          >
            <FaBookmark size={10} />
            Bookmarked
          </button>

          <button type="button" className="site-filter-chip">
            <FaHospital size={10} />
            Site Type
          </button>

          <button type="button" className="site-filter-chip">
            <FaStethoscope size={10} />
            Therapeutic Areas
          </button>

          <button type="button" className="site-filter-chip">
            <FaHandshake size={10} />
            Sponsors
          </button>

          <button type="button" className="site-filter-chip">
            <FaChartLine size={10} />
            Site Metrics
          </button>

          <button type="button" className="site-filter-chip">
            <FaFileMedical size={10} />
            Trial Names
          </button>

          {/* <FilterChip
            label="Site Type"
            value={store.filters.siteType}
            options={store.filterOptions.siteTypes}
            onChange={(value) => store.updateFilter('siteType', value)}
          />
          <FilterChip
            label="Therapeutic Areas"
            value={store.filters.therapeuticArea}
            options={store.filterOptions.therapeuticAreas}
            onChange={(value) => store.updateFilter('therapeuticArea', value)}
          />
          <FilterChip
            label="Sponsors"
            value={store.filters.sponsor}
            options={store.filterOptions.sponsors}
            onChange={(value) => store.updateFilter('sponsor', value)}
          />
          <FilterChip
            label="Site Metrics"
            value={store.filters.siteMetric}
            options={store.filterOptions.siteMetrics}
            onChange={(value) => store.updateFilter('siteMetric', value)}
          />
          <FilterChip
            label="Trial Names"
            value={store.filters.trialNames}
            options={store.filterOptions.trialNames}
            onChange={(value) => store.updateFilter('trialNames', value)}
          /> */}
        </div>

        <div className="site-results-meta">
          <p>
            Showing {store.displayedSites.length} of{" "}
            {store.totalSiteDatabase} sites in{" "}
            {store.currentCountryLabel}
          </p>

          <button
            type="button"
            className="site-filter-chip"
            onClick={() =>
              store.setViewMode(
                store.viewMode === 'map' ? 'list' : 'map'
              )
            }
          >
            {store.viewMode === 'map'
              ? 'View sites as list'
              : 'View sites on map'}
          </button>
        </div>

        <div className="site-selection-body">

          <div className="site-selection-list-column">
            <SiteList
              sites={store.displayedSites}
              selectedIds={store.selectedIds}
              activeSiteId={store.activeSiteId}
            />
          </div>

          <div className="site-selection-map-column">

            {store.viewMode === 'map' ? (
              <SiteMap
                sites={store.filteredSites}
                selectedIds={store.selectedIds}
                activeSiteId={store.activeSiteId}
                activeSite={store.activeSite}
                country={store.currentCountryLabel}
                onSelectSite={store.toggleSiteSelection}
                onHoverSite={store.setActiveSiteId}
              />
            ) : (
              <div className="site-list-view-panel">
                <SiteList
                  sites={store.filteredSites}
                  selectedIds={store.selectedIds}
                  activeSiteId={store.activeSiteId}
                  onSelectSite={store.toggleSiteSelection}
                  onHoverSite={store.setActiveSiteId}
                />
              </div>
            )}

          </div>
        </div>

      </section>
    </div>
  )
}

export default SitePage
