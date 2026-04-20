import SiteCard from './SiteCard.jsx'

function SiteList({
  sites,
  selectedIds,
  activeSiteId,
}) {
  if (sites.length === 0) {
    return <p className="empty-state">No sites match the active filters.</p>
  }

  return (
    <div className="site-results-list">
      {sites.map((site) => (
        <SiteCard
          key={site.id}
          site={site}
          isSelected={selectedIds.includes(site.id)}
          isActive={activeSiteId === site.id}
        />
      ))}
    </div>
  )
}

export default SiteList
