function Card({
  title,
  subtitle,
  action,
  className = '',
  children,
  padded = true,
}) {
  return (
    <section className={`card ${padded ? 'card-padded' : ''} ${className}`.trim()}>
      {(title || subtitle || action) && (
        <div className="card-head">
          <div>
            {title ? <h2>{title}</h2> : null}
            {subtitle ? <p className="card-subtitle">{subtitle}</p> : null}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export default Card
