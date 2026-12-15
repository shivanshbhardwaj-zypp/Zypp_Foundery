export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#a6ff39', textAlign: 'center', padding: 24 }}>
      <div>
        <h1>Wrong turn.</h1>
        <p style={{ margin: '16px 0 28px' }}>This road doesn't exist. The application does.</p>
        <a className="btn" href="./">BACK TO ZYPP FOUNDERY ↗</a>
      </div>
    </main>
  )
}
