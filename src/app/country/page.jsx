import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/Common/Button.jsx'
import CountryTable from './components/CountryTable.jsx'
import { useCountryStore } from '../../store/useCountryStore.js'

function formatMetric(value) {
  return new Intl.NumberFormat('en-US').format(value)
}

function CountryPage() {
  const navigate = useNavigate()
  const store = useCountryStore()
  const [showConstraints, setShowConstraints] = useState(false)

  const highlightCards = [
    {
      label: 'Recruitment Rate',
      value: store.stats.avgRecruitment.toFixed(2),
    },
    {
      label: 'Countries',
      value: store.stats.totalCountries,
    },
    {
      label: 'Sites',
      value: store.stats.totalSitesAtLpfv,
    },
    {
      label: 'Patients',
      value: `${formatMetric(store.stats.expectedPatients)}-${formatMetric(
        store.stats.totalPatients,
      )}`,
    },
    {
      label: 'New LPFV',
      value: store.stats.latestLpfvLabel,
    },
  ]

  function handleViewSites(country) {
    navigate(`/site?country=${encodeURIComponent(country)}`)
  }

  return (
    <div className="country-workspace">
      <section className="planner-header-card">
        <div>
          <p className="planner-breadcrumb">All studies / N4909-266 <span className='breadcrumb-current'>/ CDC Countries</span></p>
          <h2>CDC Countries</h2>
          <p className="planner-subtitle">Scenario including CDC countries</p>
        </div>

        <div className="planner-header-actions">
          <Button className="planner-save-button">Save and close</Button>
          <div className="planner-divider" />
          <Button variant="ghost">
            <span className="dots">⋮</span>
          </Button>
        </div>
      </section>

      <section className="planner-shell">
        <div className="planner-section-head">
          <div>
            <p className="planner-section-kicker">Scenario Highlights</p>
            <p className="planner-subtitle">
              {store.selectedCountryIds.length > 0
                ? `Based on ${store.selectedCountryIds.length} selected row${store.selectedCountryIds.length > 1 ? 's' : ''}`
                : 'Based on all allocated countries'}
            </p>
          </div>
        </div>

        <div className="planner-highlights-grid">
          {highlightCards.map((card) => (
            <article key={card.label} className="planner-highlight-card">
              <span>{card.label}</span>
              <strong>{card.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="planner-shell">
        <div className="planner-section-head planner-section-head-tight">
          <div>
            <h3>Allocated Countries ({store.allocation.rows.length})</h3>
            <p className="planner-meta-row">
              <span className='planner-breadcrumb background'>Max. sites: {store.constraints.maxSites}</span>
              <span className='planner-breadcrumb background'>Min. patients per country: {store.constraints.minPatientsPerCountry}</span>
              <span className='planner-breadcrumb background'>
                Last run:{' '}
                {store.lastCalculatedAt.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </p>
          </div>

          <div className="planner-table-actions">
            <Button className='planner-outline-button'
              variant="ghost"
              onClick={() => setShowConstraints((current) => !current)}
            >
              Edit constraints
            </Button>
            <Button onClick={store.calculateAllocation}>Calculate Allocation</Button>
          </div>
        </div>

        {showConstraints ? (
          <div className="planner-constraint-panel">
            <label className="field">
              <span>Max sites</span>
              <input
                type="number"
                value={store.constraints.maxSites}
                onChange={(event) =>
                  store.updateConstraint('maxSites', event.target.value)
                }
              />
            </label>
            <label className="field">
              <span>Min patients per country</span>
              <input
                type="number"
                value={store.constraints.minPatientsPerCountry}
                onChange={(event) =>
                  store.updateConstraint('minPatientsPerCountry', event.target.value)
                }
              />
            </label>
          </div>
        ) : null}

        <CountryTable
          countries={store.unpinnedRows}
          pinnedCountries={store.pinnedRows}
          selectedCountryIds={store.selectedCountryIds}
          pinnedCountryIds={store.pinnedCountryIds}
          onToggleCountry={store.toggleCountrySelection}
          onTogglePriority={store.toggleCountryPriority}
          onTogglePinned={store.togglePinnedCountry}
          onToggleHighlighted={store.toggleHighlightedCountry}
          onViewSites={handleViewSites}
          onDeleteCountry={store.deleteCountry}
        />
      </section>
    </div>
  )
}

export default CountryPage
