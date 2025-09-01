'use client';

import { useState, useEffect } from 'react';

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    try {
      const response = await fetch('/api/schools');
      if (!response.ok) {
        throw new Error('Failed to fetch schools');
      }
      const data = await response.json();
      setSchools(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching schools:', error);
      setError(error.message);
      setSchools([]);
    } finally {
      setLoading(false);
    }
  };

  const loadSampleData = async () => {
    const sampleSchools = [
      {
        id: 1,
        name: 'Delhi Public School',
        address: 'Mathura Road, New Delhi',
        city: 'New Delhi',
        state: 'Delhi',
        contact: '9876543210',
        email_id: 'info@dpsdelhi.com',
        image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        name: 'St. Xavier\'s High School',
        address: 'Park Street, Kolkata',
        city: 'Kolkata',
        state: 'West Bengal',
        contact: '9876543211',
        email_id: 'admin@stxaviers.edu',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        name: 'Bishop Cotton School',
        address: 'Shimla Hills',
        city: 'Shimla',
        state: 'Himachal Pradesh',
        contact: '9876543212',
        email_id: 'contact@bishopschool.edu',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop'
      },
      {
        id: 4,
        name: 'DAV Public School',
        address: 'Sector 14, Chandigarh',
        city: 'Chandigarh',
        state: 'Punjab',
        contact: '9876543213',
        email_id: 'info@davschool.edu',
        image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=400&h=300&fit=crop'
      },
      {
        id: 5,
        name: 'Kendriya Vidyalaya',
        address: 'Cantonment Area',
        city: 'Mumbai',
        state: 'Maharashtra',
        contact: '9876543214',
        email_id: 'kv.mumbai@gmail.com',
        image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=300&fit=crop'
      },
      {
        id: 6,
        name: 'Modern School',
        address: 'Barakhamba Road',
        city: 'New Delhi',
        state: 'Delhi',
        contact: '9876543215',
        email_id: 'modern@school.edu',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=300&fit=crop'
      }
    ];
    setSchools(sampleSchools);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <h2>Loading schools...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>Error loading schools</h2>
          <p>{error}</p>
          <button onClick={fetchSchools} className="btn">Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Schools Directory</h1>
        <p className="subtitle">Discover amazing schools in your area</p>
      </div>
      
      {schools.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏫</div>
          <h2>No schools found</h2>
          <p>Be the first to add a school to our directory!</p>
          <div className="empty-actions">
            <a href="/addSchool" className="btn btn-primary">Add First School</a>
            <button 
              className="btn btn-secondary"
              onClick={loadSampleData}
            >
              📊 Load Sample Data
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="stats">
            <span className="school-count">{schools.length} Schools Found</span>
          </div>
          <div className="search-bar">
            <input
              type="text"
              placeholder="🔍 Search schools by name, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="schools-grid">
            {schools
              .filter(school => 
                school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                school.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                school.state.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((school, index) => (
              <div 
                key={school.id} 
                className="school-card clickable premium-card"
                onClick={() => setSelectedSchool(school)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-header">
                  <div className="school-badge">⭐ Premium</div>
                  <div className="card-image">
                    {school.image ? (
                      <img 
                        src={school.image} 
                        alt={school.name}
                        className="school-image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="placeholder-image">
                        <span className="placeholder-icon">🏫</span>
                        <div className="placeholder-text">{school.name}</div>
                      </div>
                    )}
                    <div className="card-overlay">
                      <div className="overlay-content">
                        <span className="view-details">👁️ View Full Details</span>
                        <div className="quick-actions">
                          <button 
                            className="quick-btn call-quick"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(`tel:${school.contact}`);
                            }}
                          >
                            📞
                          </button>
                          <button 
                            className="quick-btn email-quick"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(`mailto:${school.email_id}`);
                            }}
                          >
                            ✉️
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="school-info">
                  <div className="school-header">
                    <h3 className="school-name clickable-name" onClick={() => setSelectedSchool(school)}>
                      {school.name}
                    </h3>
                    <div className="school-rating">⭐⭐⭐⭐⭐</div>
                  </div>
                  
                  <div className="school-location clickable-location" onClick={() => setSelectedSchool(school)}>
                    <span className="location-icon">📍</span>
                    <div className="location-text">
                      <p className="school-address">{school.address}</p>
                      <p className="school-city">{school.city}, {school.state}</p>
                    </div>
                  </div>
                  
                  <div className="school-contact-info">
                    {school.contact && (
                      <div className="contact-item clickable-contact" onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${school.contact}`);
                      }}>
                        <span className="contact-icon">📞</span>
                        <span className="contact-text">{school.contact}</span>
                      </div>
                    )}
                    {school.email_id && (
                      <div className="contact-item clickable-email" onClick={(e) => {
                        e.stopPropagation();
                        window.open(`mailto:${school.email_id}`);
                      }}>
                        <span className="contact-icon">✉️</span>
                        <span className="contact-text">{school.email_id}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="school-actions">
                    <button 
                      className="action-btn primary-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSchool(school);
                      }}
                    >
                      🔍 View Details
                    </button>
                    <button 
                      className="action-btn secondary-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${school.contact}`);
                      }}
                    >
                      📞 Call Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      
      {selectedSchool && (
        <div className="modal-overlay" onClick={() => setSelectedSchool(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedSchool(null)}>✕</button>
            
            <div className="modal-header">
              <div className="modal-image-container">
                {selectedSchool.image ? (
                  <img 
                    src={selectedSchool.image} 
                    alt={selectedSchool.name}
                    className="modal-image clickable-image"
                    onClick={() => window.open(selectedSchool.image, '_blank')}
                  />
                ) : (
                  <div className="modal-placeholder">
                    <span className="modal-placeholder-icon">🏫</span>
                    <div className="modal-placeholder-text">{selectedSchool.name}</div>
                  </div>
                )}
              </div>
              <div className="modal-title">
                <h2 className="modal-school-name">{selectedSchool.name}</h2>
                <div className="modal-badges">
                  <span className="badge premium-badge">⭐ Premium School</span>
                  <span className="badge verified-badge">✅ Verified</span>
                </div>
                <div className="school-rating modal-rating">
                  <span>⭐⭐⭐⭐⭐</span>
                  <span className="rating-text">(4.8/5 - 124 reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="modal-body">
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <div>
                  <strong>Address:</strong>
                  <p>{selectedSchool.address}</p>
                  <p>{selectedSchool.city}, {selectedSchool.state}</p>
                </div>
              </div>
              
              {selectedSchool.contact && (
                <div className="detail-item">
                  <span className="detail-icon">📞</span>
                  <div>
                    <strong>Contact:</strong>
                    <p>{selectedSchool.contact}</p>
                  </div>
                </div>
              )}
              
              {selectedSchool.email_id && (
                <div className="detail-item">
                  <span className="detail-icon">✉️</span>
                  <div>
                    <strong>Email:</strong>
                    <p>{selectedSchool.email_id}</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={() => window.open(`tel:${selectedSchool.contact}`)}
              >
                📞 Call Now
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => window.open(`mailto:${selectedSchool.email_id}`)}
              >
                ✉️ Send Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}