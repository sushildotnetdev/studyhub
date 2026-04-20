import { useEffect, useMemo, useState } from 'react'
import { getSites } from '../services/siteService.js'
import { uniqueValues } from '../utils/helpers.js'

const initialFilters = {
  bookmarkedOnly: false,
  siteType: 'All',
  therapeuticArea: 'All',
  sponsor: 'All',
  siteMetric: 'All',
  trialNames: 'All',
}

export function useSiteStore(activeCountry) {
  const [sites, setSites] = useState([])
  const [filters, setFilters] = useState(initialFilters)
  const [search, setSearch] = useState('')
  const [selectedIds, setSelectedIds] = useState([])
  const [activeSiteId, setActiveSiteId] = useState(null)
  const [viewMode, setViewMode] = useState('map')

  useEffect(() => {
    getSites().then(setSites)
  }, [])

  useEffect(() => {
    setActiveSiteId(null)
    setSearch('')
    setFilters(initialFilters)
  }, [activeCountry])

  const availableCountries = useMemo(() => uniqueValues(sites, 'country'), [sites])

  const countrySites = useMemo(() => {
    if (!activeCountry) {
      return sites
    }

    return sites.filter((site) => site.country === activeCountry)
  }, [activeCountry, sites])

  const filterOptions = useMemo(
    () => ({
      siteTypes: uniqueValues(countrySites, 'siteType'),
      therapeuticAreas: uniqueValues(countrySites, 'therapeuticArea'),
      sponsors: uniqueValues(countrySites, 'sponsor'),
      siteMetrics: ['High Enrolling', 'Top Score', 'Balanced'],
      trialNames: ['Phase III', 'Phase II', 'Rare Disease', 'Cardio'],
    }),
    [countrySites],
  )

  const filteredSites = useMemo(() => {
    const query = search.trim().toLowerCase()

    return countrySites.filter((site) => {
      const matchesBookmark = !filters.bookmarkedOnly || site.bookmarked
      const matchesType = filters.siteType === 'All' || site.siteType === filters.siteType
      const matchesTherapy =
        filters.therapeuticArea === 'All' ||
        site.therapeuticArea === filters.therapeuticArea
      const matchesSponsor =
        filters.sponsor === 'All' || site.sponsor === filters.sponsor
      const matchesMetric =
        filters.siteMetric === 'All' ||
        (filters.siteMetric === 'High Enrolling' && site.avgPatientsEnrollment >= 9) ||
        (filters.siteMetric === 'Top Score' && site.siteScore >= 90) ||
        (filters.siteMetric === 'Balanced' && site.trialCount >= 6 && site.siteScore >= 82)
      const matchesTrialName =
        filters.trialNames === 'All' ||
        (filters.trialNames === 'Phase III' && site.trialCount >= 8) ||
        (filters.trialNames === 'Phase II' && site.trialCount >= 4 && site.trialCount < 8) ||
        (filters.trialNames === 'Rare Disease' && site.therapeuticArea === 'Neurology') ||
        (filters.trialNames === 'Cardio' && site.therapeuticArea === 'Cardiology')
      const matchesSearch =
        query === '' ||
        site.name.toLowerCase().includes(query) ||
        site.city.toLowerCase().includes(query) ||
        site.state.toLowerCase().includes(query)

      return (
        matchesBookmark &&
        matchesType &&
        matchesTherapy &&
        matchesSponsor &&
        matchesMetric &&
        matchesTrialName &&
        matchesSearch
      )
    })
  }, [countrySites, filters, search])

  const sortedSites = useMemo(
    () =>
      [...filteredSites].sort((left, right) => {
        if (right.bookmarked !== left.bookmarked) {
          return Number(right.bookmarked) - Number(left.bookmarked)
        }

        return right.siteScore - left.siteScore
      }),
    [filteredSites],
  )

  const displayedSites = useMemo(() => sortedSites, [sortedSites])

  const selectedSites = useMemo(
    () => sites.filter((site) => selectedIds.includes(site.id)),
    [selectedIds, sites],
  )

  const activeSite = useMemo(
    () => countrySites.find((site) => site.id === activeSiteId) ?? null,
    [activeSiteId, countrySites],
  )

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  function toggleSiteSelection(id) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((siteId) => siteId !== id)
        : [...current, id],
    )
  }

  return {
    filters,
    filterOptions,
    search,
    selectedIds,
    selectedSites,
    filteredSites: sortedSites,
    displayedSites,
    activeSiteId,
    activeSite,
    totalSiteDatabase: countrySites.length,
    currentCountryLabel: activeCountry,
    availableCountries,
    viewMode,
    updateFilter,
    setSearch,
    toggleSiteSelection,
    setActiveSiteId,
    setViewMode,
  }
}
