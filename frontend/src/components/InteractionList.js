import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setInteractions, setLoading, setError } from '../store/slices/interactionSlice';
import { getInteractions } from '../utils/api';
import '../styles/InteractionList.css';

const InteractionList = () => {
  const dispatch = useDispatch();
  const { interactions, loading, error } = useSelector(
    (state) => state.interactions
  );
  const [hcpFilter, setHcpFilter] = useState('');

  useEffect(() => {
    fetchInteractions();
  }, []);

  const fetchInteractions = async () => {
    dispatch(setLoading(true));
    try {
      const result = await getInteractions();
      dispatch(setInteractions(result.interactions || []));
    } catch (err) {
      dispatch(setError(err.response?.data?.detail || err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const filteredInteractions = hcpFilter
    ? interactions.filter((i) => i.hcp_id.includes(hcpFilter))
    : interactions;

  return (
    <div className="interaction-list">
      <h2>Logged Interactions</h2>

      <div className="list-controls">
        <button onClick={fetchInteractions} disabled={loading} className="refresh-btn">
          {loading ? 'Loading...' : 'Refresh'}
        </button>
        <input
          type="text"
          placeholder="Filter by HCP ID..."
          value={hcpFilter}
          onChange={(e) => setHcpFilter(e.target.value)}
          className="filter-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      {filteredInteractions.length === 0 ? (
        <div className="no-interactions">
          <p>No interactions found.</p>
        </div>
      ) : (
        <div className="interactions-table-wrapper">
          <table className="interactions-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>HCP ID</th>
                <th>Rep ID</th>
                <th>Channel</th>
                <th>Summary</th>
                <th>Sentiment</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredInteractions.map((interaction) => (
                <tr key={interaction.id} className="interaction-row">
                  <td className="id">{interaction.id}</td>
                  <td>{interaction.hcp_id}</td>
                  <td>{interaction.rep_id}</td>
                  <td>{interaction.channel}</td>
                  <td className="summary">
                    <div className="summary-text">
                      {interaction.summarized_notes || interaction.raw_notes}
                    </div>
                  </td>
                  <td>
                    <span className={`sentiment sentiment-${interaction.sentiment}`}>
                      {interaction.sentiment}
                    </span>
                  </td>
                  <td>
                    {new Date(interaction.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="list-info">
        Total: {filteredInteractions.length} interactions
      </div>
    </div>
  );
};

export default InteractionList;
