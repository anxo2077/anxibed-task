function About() {
  return (
    <div className="container py-5" style={{ maxWidth: '680px' }}>
      <span className="label-tag">about</span>
      <div className="glass-card mt-2">
        <h2 className="page-title mb-3">About</h2>
        <p className="mb-3" style={{ color: '#3d3558', lineHeight: '1.7' }}>
          Anxibed Tasks is a simple browser-based to-do list app. No login, no
          backend. Just add your tasks and get things done.
        </p>
        <p className="mb-2" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Built with HTML · Bootstrap 5 · JavaScript · React
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Student: Andres Sanchez · SWDV-141
        </p>
      </div>
    </div>
  )
}

export default About
