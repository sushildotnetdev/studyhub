import { useEffect, useMemo, useState } from 'react'
import { getCountries } from '../services/countryService.js'
import { clamp } from '../utils/helpers.js'

const initialConstraints = {
  maxSites: 30,
  minPatientsPerCountry: 30,
}

const plannerStartDate = new Date('2026-04-01T00:00:00')

function addMonths(date, months) {
  const nextDate = new Date(date)
  nextDate.setMonth(nextDate.getMonth() + months)
  return nextDate
}

function formatMonthYear(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function buildStats(rows) {
  const avgRecruitment =
    rows.reduce((sum, item) => sum + item.recruitmentRate, 0) / (rows.length || 1)
  const totalPatients = rows.reduce((sum, item) => sum + item.patients, 0)
  const latestLpfvDate = rows.reduce(
    (latest, row) => (row.lpfvDate > latest ? row.lpfvDate : latest),
    plannerStartDate,
  )

  return {
    totalCountries: rows.length,
    totalPatients,
    avgRecruitment,
    latestLpfvLabel: formatMonthYear(latestLpfvDate),
    latestLpfvDate,
    totalSitesAtLpfv: rows.reduce((sum, item) => sum + item.sitesAtLpfv, 0),
    expectedPatients: rows.reduce((sum, item) => sum + item.expectedPatients, 0),
  }
}

export function useCountryStore() {
  const [countries, setCountries] = useState([])
  const [constraints, setConstraints] = useState(initialConstraints)
  const [lastCalculatedAt, setLastCalculatedAt] = useState(new Date())
  const [pinnedCountryIds, setPinnedCountryIds] = useState([])
  const [selectedCountryIds, setSelectedCountryIds] = useState([])

  useEffect(() => {
    getCountries().then(setCountries)
  }, [])

  const allocation = useMemo(() => {
    const eligibleCountries = countries
      .filter((country) => country.included)
      .filter((country) => country.patients >= constraints.minPatientsPerCountry)

    const totalRecruitment = eligibleCountries.reduce(
      (sum, item) => sum + item.recruitmentRate,
      0,
    )

    const rows = eligibleCountries.map((country, index) => {
      const weightedSites =
        totalRecruitment === 0
          ? 0
          : (country.recruitmentRate / totalRecruitment) * constraints.maxSites

      const allocatedSites = clamp(Math.round(weightedSites) || 1, 1, 6)
      const sitesAtLpfv = Math.max(
        1,
        Math.round(allocatedSites + country.startupMonths / 4 + (index % 2)),
      )
      const expectedPatients = Math.round(
        country.patients * (2.05 + country.recruitmentRate * 0.9),
      )
      const patientsPerSite = Number((expectedPatients / sitesAtLpfv).toFixed(2))
      const estimatedTimeline = Number(
        Math.max(
          5.4,
          country.timeline - allocatedSites * 0.11 + country.startupMonths * 0.02,
        ).toFixed(2),
      )
      const lpfvDate = addMonths(
        plannerStartDate,
        Math.round(country.startupMonths + estimatedTimeline),
      )
      const progress = clamp(
        Math.round(((14 - estimatedTimeline) / 8) * 100),
        18,
        96,
      )

      return {
        ...country,
        allocatedSites,
        sitesAtLpfv,
        expectedPatients,
        patientsPerSite,
        estimatedTimeline,
        lpfvDate,
        lpfvLabel: formatMonthYear(lpfvDate),
        progress,
      }
    })

    return {
      rows,
      totalAllocatedSites: rows.reduce((sum, item) => sum + item.allocatedSites, 0),
      totalSitesAtLpfv: rows.reduce((sum, item) => sum + item.sitesAtLpfv, 0),
      expectedPatients: rows.reduce((sum, item) => sum + item.expectedPatients, 0),
    }
  }, [constraints, countries])

  useEffect(() => {
    const activeIds = new Set(allocation.rows.map((row) => row.id))
    setPinnedCountryIds((current) => current.filter((id) => activeIds.has(id)))
    setSelectedCountryIds((current) => current.filter((id) => activeIds.has(id)))
  }, [allocation.rows])

  const pinnedRows = useMemo(
    () => allocation.rows.filter((row) => pinnedCountryIds.includes(row.id)),
    [allocation.rows, pinnedCountryIds],
  )

  const unpinnedRows = useMemo(
    () => allocation.rows.filter((row) => !pinnedCountryIds.includes(row.id)),
    [allocation.rows, pinnedCountryIds],
  )

  const highlightedRows = useMemo(() => {
    if (selectedCountryIds.length === 0) {
      return allocation.rows
    }

    return allocation.rows.filter((row) => selectedCountryIds.includes(row.id))
  }, [allocation.rows, selectedCountryIds])

  const stats = useMemo(() => buildStats(highlightedRows), [highlightedRows])

  function updateConstraint(key, value) {
    setConstraints((current) => ({ ...current, [key]: Number(value) || 0 }))
  }

  function calculateAllocation() {
    setLastCalculatedAt(new Date())
  }

  function toggleCountrySelection(id) {
    setCountries((current) =>
      current.map((country) =>
        country.id === id
          ? { ...country, included: !country.included }
          : country,
      ),
    )
  }

  function toggleCountryPriority(id) {
    setCountries((current) =>
      current.map((country) =>
        country.id === id
          ? { ...country, priority: !country.priority }
          : country,
      ),
    )
  }

  function togglePinnedCountry(id) {
    setPinnedCountryIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function toggleHighlightedCountry(id) {
    setSelectedCountryIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    )
  }

  function deleteCountry(id) {
  setCountries((prev) =>
    prev.filter((country) => country.id !== id)
  )
}

  return {
    constraints,
    stats,
    allocation,
    pinnedRows,
    unpinnedRows,
    pinnedCountryIds,
    selectedCountryIds,
    lastCalculatedAt,
    updateConstraint,
    calculateAllocation,
    toggleCountrySelection,
    toggleCountryPriority,
    togglePinnedCountry,
    toggleHighlightedCountry,
    deleteCountry 
  }
}
