import './globals.css'

export const metadata = {
  title: 'School Management',
  description: 'Manage school data',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-brand">
              <span className="brand-icon">🏫</span>
              <h1>School Management</h1>
            </div>
            <div className="nav-links">
              <a href="/" className="nav-link">
                <span className="nav-icon">🏠</span>
                Home
              </a>
              <a href="/addSchool" className="nav-link">
                <span className="nav-icon">➕</span>
                Add School
              </a>
              <a href="/showSchools" className="nav-link">
                <span className="nav-icon">📁</span>
                View Schools
              </a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}