import { useMemo } from 'react'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import './CountryTable.css'
import { RxDrawingPin } from "react-icons/rx";
import { RxDrawingPinFilled } from "react-icons/rx";
import { MdOutlineDeleteForever } from "react-icons/md";
import { AiOutlineEye } from "react-icons/ai";

import CountryFlag from "react-country-flag";

ModuleRegistry.registerModules([AllCommunityModule])

function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value || 0)
}

function PlannerHeader(props) {
  const ascending = props.column.isSortAscending()
  const descending = props.column.isSortDescending()
  const sortMark = ascending ? '^' : descending ? 'v' : '+'

  return (
    <button
      type="button"
      className="planner-header-button"
      onClick={() => props.progressSort(false)}
    >
      <span className="planner-header-title-row">
        <span>{props.displayName}</span>
        <span className="planner-header-sort">{sortMark}</span>
      </span>
      {props.subtitle ? (
        <span className="planner-header-subtitle">{props.subtitle}</span>
      ) : null}
    </button>
  )
}

function CountryTable({
  countries,
  pinnedCountries,
  selectedCountryIds,
  pinnedCountryIds,
  onTogglePinned,
  onToggleHighlighted,
  onViewSites,
  onDeleteCountry
}) {
  const enrichedCountries = useMemo(
    () =>
      countries.map((country) => ({
        ...country,
        isHighlighted: selectedCountryIds.includes(country.id),
        isPinned: pinnedCountryIds.includes(country.id),
      })),
    [countries, pinnedCountryIds, selectedCountryIds],
  )

  const enrichedPinnedCountries = useMemo(
    () =>
      pinnedCountries.map((country) => ({
        ...country,
        isHighlighted: selectedCountryIds.includes(country.id),
        isPinned: true,
      })),
    [pinnedCountries, selectedCountryIds],
  )

  const columnDefs = useMemo(
    () => [
      {
        headerName: 'Country',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: '' },
        field: 'country',
        minWidth: 220,
        cellRenderer: (params) => (
          <button
            type="button"
            className="ag-country-link"
            onClick={(event) => {
              event.stopPropagation()
              onViewSites(params.data.country)
            }}
          >
            <div className="country-cell">
              <CountryFlag 
                countryCode={params.data.code}
                svg
                style={{
                  width: "25px",
                  height: "25px",
                  borderRadius: "50%",
                  objectFit: "cover"
                }}
              />
              <div>
                <strong>{params.value}</strong>
              </div>
            </div>
          </button>
        ),
      },
      {
        headerName: 'Country Startup',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Months' },
        field: 'startupMonths',
        minWidth: 110,
        valueFormatter: (params) => Number(params.value).toFixed(2).replace(/\.00$/, ''),
      },
      {
        headerName: 'Activation Rate',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Sites / month' },
        field: 'allocatedSites',
        minWidth: 120,
        valueFormatter: (params) => Number(params.value).toFixed(2).replace(/\.00$/, ''),
      },
      {
        headerName: 'Recruitment Rate',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Patients / site / month' },
        field: 'recruitmentRate',
        minWidth: 135,
        valueFormatter: (params) => Number(params.value).toFixed(2).replace(/\.00$/, ''),
      },
      {
        headerName: 'Patients',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Expected # at LPFV' },
        field: 'expectedPatients',
        minWidth: 130,
        cellRenderer: (params) => (
          <div className="metric-pair">
            <strong>{formatNumber(params.data.expectedPatients)}</strong>
            <span>{formatNumber(params.data.patients + (params.data.expectedPatients % 137))}</span>
          </div>
        ),
      },
      {
        headerName: 'Sites',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Expected # at LPFV' },
        field: 'sitesAtLpfv',
        minWidth: 120,
        cellRenderer: (params) => (
          <div className="metric-pair">
            <strong>{params.data.sitesAtLpfv}</strong>
            <span>{params.data.allocatedSites * 3 + params.data.sitesAtLpfv}</span>
          </div>
        ),
      },
      {
        headerName: 'Patients per Site',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: '' },
        field: 'patientsPerSite',
        minWidth: 110,
        cellClass: 'highlight-cell',
        valueFormatter: (params) => Number(params.value).toFixed(2).replace(/\.00$/, ''),
      },
      {
        headerName: 'Timeline',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Country FPFV and LPFV' },
        field: 'estimatedTimeline',
        minWidth: 150,
        cellRenderer: (params) => (
          <div className="timeline-visual">
            <div className="timeline-track">
              <span className="timeline-track-fill" style={{ width: `${params.data.progress || 50}%` }} />
            </div>
            <span className="timeline-caption">{params.data.lpfvLabel}</span>
          </div>
        ),
      },
      {
        headerName: 'Selection',
        headerComponent: PlannerHeader,
        headerComponentParams: { subtitle: 'Include or Remove' },
        sortable: false,
        filter: false,
        resizable: false,
        width: 120,
        cellRenderer: (params) => (
          <div className="actions">
            <button
              type="button"
              className={`table-icon-button table-icon-muted${params.data.isPinned ? ' table-icon-active' : ''}`}
              title={params.data.isPinned ? 'Unpin row' : 'Pin row'}
              onClick={(event) => {
                event.stopPropagation()
                onTogglePinned(params.data.id)
              }}
            >
              {
                params.data.isPinned ? (
                  < RxDrawingPinFilled size={14} />
                ) : (
                  <RxDrawingPin size={14} />
                )
              }
            </button>

            <button
              type="button"
              className="table-icon-button btn-danger"
              onClick={(event) => {
                event.stopPropagation()

                const confirmDelete = window.confirm("Delete this country?")
                if (confirmDelete) {
                  onDeleteCountry(params.data.id)
                }
              }}
            >
              <MdOutlineDeleteForever size={14} />
            </button>

            <button
              type="button"
              className="table-icon-button"
              onClick={(event) => {
                event.stopPropagation()
                onViewSites(params.data.country)
              }}
              title="Open sites"
            >
              <AiOutlineEye size={14} />
            </button>

          </div>
        ),
      },
    ],
    [onTogglePinned, onViewSites],
  )

  function handleRowClicked(event) {
    if (event?.data?.id) {
      onToggleHighlighted(event.data.id)
    }
  }

  return (
    <div className="ag-theme-alpine country-grid planner-grid-shell">
      <AgGridReact
        rowData={enrichedCountries}
        pinnedTopRowData={enrichedPinnedCountries}
        columnDefs={columnDefs}
        defaultColDef={{
          sortable: true,
          filter: false,
          resizable: true,
          suppressMovable: true,
        }}
        getRowId={(params) => String(params.data.id)}
        rowClassRules={{
          'planner-row-selected': (params) => Boolean(params.data?.isHighlighted),
          'planner-row-pinned': (params) => Boolean(params.data?.isPinned),
        }}
        headerHeight={64}
        rowHeight={52}
        animateRows
        suppressCellFocus
        suppressRowClickSelection
        pagination={false}
        domLayout="normal"
        onRowClicked={handleRowClicked}
      />
    </div>
  )
}

export default CountryTable
