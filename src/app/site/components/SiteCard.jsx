function SiteCard({
  site,
  isSelected,
  isActive,
  onSelectSite,
  onHoverSite,
}) {
  return (
    <article
      className={`site-result-card${isSelected ? ' site-result-card-selected' : ''}${isActive ? ' site-result-card-active' : ''
        }`}
      onMouseEnter={() => onHoverSite(site.id)}
    >
      <div className="">
          <div className="site-actions">
            <div className="site-result-id">ID {site.id}</div>
          </div>
          <h3>{site.name}</h3>
          <p>{site.address}</p>

      </div>

      <div className="site-result-tags">
        <span>Site Type: {site.siteType}</span>
        <span>Trial Count: {site.trialCount}</span>
      </div>

      <div className="site-result-tags">
        <span>Avg. Patients Enro.: {site.avgPatientsEnrollment}</span>
        <span>NN Trial Count: {site.trialNameCount}</span>
      </div>
    </article>
  )
}

export default SiteCard