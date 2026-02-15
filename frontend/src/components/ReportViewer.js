import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setError, clearError } from '../store/slices/interactionSlice';
import { generateReport } from '../utils/api';
import '../styles/ReportViewer.css';

const ReportViewer = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.interactions);
  const [report, setReport] = useState(null);
  const [hcpId, setHcpId] = useState('');

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const result = await generateReport(hcpId || null);
      setReport(result);
    } catch (err) {
      dispatch(setError(err.response?.data?.detail || err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="report-viewer">
      <h2>Engagement Reports</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleGenerateReport} className="report-form">
        <div className="form-group">
          <label htmlFor="hcp_id">HCP ID (Optional)</label>
          <input
            type="text"
            id="hcp_id"
            value={hcpId}
            onChange={(e) => setHcpId(e.target.value)}
            placeholder="Leave empty for overall report"
          />
        </div>
        <button type="submit" disabled={loading} className="generate-btn">
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
      </form>

      {report && (
        <div className="report-content">
          <div className="report-header">
            <h3>Report: {report.hcp_id || 'All HCPs'}</h3>
            <p className="interaction-count">
              Total Interactions: <strong>{report.interaction_count}</strong>
            </p>
          </div>

          {report.report && (
            <div className="report-details">
              <div className="report-section">
                <h4>Summary</h4>
                <p>{report.report.summary}</p>
              </div>

              {report.report.engagement_level && (
                <div className="report-section">
                  <h4>Engagement Level</h4>
                  <p className={`engagement-${report.report.engagement_level}`}>
                    {report.report.engagement_level}
                  </p>
                </div>
              )}

              {report.report.recommendations && (
                <div className="report-section">
                  <h4>Recommendations</h4>
                  <ul>
                    {report.report.recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReportViewer;

const ReportViewer = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.interactions);
  const [report, setReport] = useState(null);
  const [hcpId, setHcpId] = useState('');

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const result = await generateReport(hcpId || null);
      setReport(result);
    } catch (err) {
      dispatch(setError(err.response?.data?.detail || err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="report-viewer">
      <h2>Engagement Reports</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleGenerateReport} className="report-form">
        <div className="form-group">
          <label htmlFor="hcp_id">HCP ID (Optional)</label>
          <input
            type="text"
            id="hcp_id"
            value={hcpId}
            onChange={(e) => setHcpId(e.target.value)}
            placeholder="Leave empty for overall report"
          />
        </div>
        <button type="submit" disabled={loading} className="generate-btn">
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
      </form>

      {report && (
        <div className="report-content">
          <div className="report-header">
            <h3>Report: {report.hcp_id || 'All HCPs'}</h3>
            <p className="interaction-count">
              Total Interactions: <strong>{report.interaction_count}</strong>
            </p>
          </div>

          {report.report && (
            <div className="report-details">
              <div className="report-section">
                <h4>Summary</h4>
                <p>{report.report.summary}</p>
              </div>

              {report.report.engagement_level && (
                <div className="report-section">
                  <h4>Engagement Level</h4>
                  <p className={`engagement-${report.report.engagement_level}`}>
                    {report.report.engagement_level}
                  </p>
                </div>
              )}

              {report.report.recommendations && (
                <div className="report-section">
                  <h4>Recommendations</h4>
                  <ul>
                    {report.report.recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReportViewer;
