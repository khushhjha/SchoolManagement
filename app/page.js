'use client';

export default function Home() {
  return (
    <div className="container">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to School Management</h1>
          <p className="hero-subtitle">Your comprehensive platform for managing school information</p>
          <div className="hero-actions">
            <button className="btn btn-primary hero-btn" onClick={() => window.location.href = '/addSchool'}>
              ➕ Add School
            </button>
            <button className="btn btn-secondary hero-btn" onClick={() => window.location.href = '/showSchools'}>
              🔍 Browse Schools
            </button>
          </div>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="stat-item clickable-stat" onClick={() => window.location.href = '/showSchools'}>
          <div className="stat-number">150+</div>
          <div className="stat-label">Schools Listed</div>
        </div>
        <div className="stat-item clickable-stat" onClick={() => window.location.href = '/addSchool'}>
          <div className="stat-number">50+</div>
          <div className="stat-label">Cities Covered</div>
        </div>
        <div className="stat-item clickable-stat">
          <div className="stat-number">4.8★</div>
          <div className="stat-label">Average Rating</div>
        </div>
      </div>
      
      <div className="features-grid">
        <div className="feature-card premium-feature" onClick={() => window.location.href = '/addSchool'}>
          <div className="feature-header">
            <div className="feature-icon">🏫</div>
            <div className="feature-badge">Popular</div>
          </div>
          <h3 className="clickable-title">Add Your School</h3>
          <p>Join our premium directory with detailed information, images, and contact details</p>
          <div className="feature-benefits">
            <span className="benefit">✓ Free Listing</span>
            <span className="benefit">✓ Image Upload</span>
            <span className="benefit">✓ Contact Info</span>
          </div>
          <button className="btn btn-primary feature-btn">➕ Add School Now</button>
        </div>
        
        <div className="feature-card premium-feature" onClick={() => window.location.href = '/showSchools'}>
          <div className="feature-header">
            <div className="feature-icon">🔍</div>
            <div className="feature-badge">Trending</div>
          </div>
          <h3 className="clickable-title">Explore Schools</h3>
          <p>Discover amazing schools with detailed profiles, ratings, and direct contact options</p>
          <div className="feature-benefits">
            <span className="benefit">✓ Search & Filter</span>
            <span className="benefit">✓ Direct Contact</span>
            <span className="benefit">✓ Detailed Profiles</span>
          </div>
          <button className="btn btn-primary feature-btn">👁️ View Directory</button>
        </div>
        
        <div className="feature-card premium-feature coming-soon">
          <div className="feature-header">
            <div className="feature-icon">📊</div>
            <div className="feature-badge">Coming Soon</div>
          </div>
          <h3 className="clickable-title">Analytics Dashboard</h3>
          <p>Track school performance, ratings, and engagement metrics in real-time</p>
          <div className="feature-benefits">
            <span className="benefit">✓ Performance Metrics</span>
            <span className="benefit">✓ Rating Analytics</span>
            <span className="benefit">✓ Engagement Stats</span>
          </div>
          <button className="btn btn-secondary feature-btn" disabled>🕰️ Coming Soon</button>
        </div>
      </div>
    </div>
  )
}