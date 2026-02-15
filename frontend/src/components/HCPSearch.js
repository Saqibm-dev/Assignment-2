import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSearchResults,
  setLoading,
  setError,
  clearError,
} from '../store/slices/hcpSlice';
import { searchHCPs } from '../utils/api';
import '../styles/HCPSearch.css';

const HCPSearch = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, error } = useSelector((state) => state.hcps);

  const [searchParams, setSearchParams] = useState({
    name: '',
    specialization: '',
    region: '',
    hospital: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const result = await searchHCPs(searchParams);
      dispatch(setSearchResults(result.hcps || []));
    } catch (err) {
      dispatch(setError(err.response?.data?.detail || err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="hcp-search">
      <h2>Search Healthcare Professionals</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSearch} className="search-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={searchParams.name}
              onChange={handleInputChange}
              placeholder="Search by name..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="specialization">Specialization</label>
            <input
              type="text"
              id="specialization"
              name="specialization"
              value={searchParams.specialization}
              onChange={handleInputChange}
              placeholder="e.g., Cardiology, Oncology"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="region">Region</label>
            <input
              type="text"
              id="region"
              name="region"
              value={searchParams.region}
              onChange={handleInputChange}
              placeholder="e.g., North America, Europe"
            />
          </div>

          <div className="form-group">
            <label htmlFor="hospital">Hospital/Clinic</label>
            <input
              type="text"
              id="hospital"
              name="hospital"
              value={searchParams.hospital}
              onChange={handleInputChange}
              placeholder="e.g., Mayo Clinic"
            />
          </div>
        </div>

        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Searching...' : 'Search HCPs'}
        </button>
      </form>

      {searchResults.length > 0 && (
        <div className="search-results">
          <h3>Results ({searchResults.length})</h3>
          <div className="results-grid">
            {searchResults.map((hcp) => (
              <div key={hcp.id} className="hcp-card">
                <h4>{hcp.name}</h4>
                <p className="specialization">{hcp.specialization}</p>
                <p className="hospital">{hcp.hospital}</p>
                <p className="region">{hcp.region}</p>
                <div className="interaction-count">
                  Total Interactions: <strong>{hcp.total_interactions}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {searchResults.length === 0 && !loading && (
        <div className="no-results">
          <p>No HCPs found. Try adjusting your search criteria.</p>
        </div>
      )}
    </div>
  );
};

export default HCPSearch;
