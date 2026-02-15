import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addInteraction,
  setLoading,
  setError,
  clearError,
} from '../store/slices/interactionSlice';
import { logInteraction } from '../utils/api';
import '../styles/FormInterface.css';

const FormInterface = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.interactions);

  const [formData, setFormData] = useState({
    hcp_id: '',
    rep_id: '',
    channel: 'in-person',
    raw_notes: '',
    products_discussed: '',
    follow_up_required: false,
    next_follow_up_date: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    dispatch(clearError());

    try {
      const payload = {
        hcp_id: formData.hcp_id,
        rep_id: formData.rep_id,
        channel: formData.channel,
        raw_notes: formData.raw_notes,
        products_discussed: formData.products_discussed
          ? formData.products_discussed.split(',').map((p) => p.trim())
          : undefined,
        follow_up_required: formData.follow_up_required || undefined,
        next_follow_up_date: formData.next_follow_up_date || undefined,
      };

      const result = await logInteraction(payload);
      dispatch(addInteraction(result));

      // Clear form
      setFormData({
        hcp_id: '',
        rep_id: '',
        channel: 'in-person',
        raw_notes: '',
        products_discussed: '',
        follow_up_required: false,
        next_follow_up_date: '',
      });

      alert('Interaction logged successfully!');
    } catch (err) {
      dispatch(setError(err.response?.data?.detail || err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="form-interface">
      <h2>Log Interaction - Structured Form</h2>
      <p className="subtitle">Use this form to log interactions with HCPs</p>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="interaction-form">
        <div className="form-group">
          <label htmlFor="hcp_id">HCP ID *</label>
          <input
            type="text"
            id="hcp_id"
            name="hcp_id"
            value={formData.hcp_id}
            onChange={handleInputChange}
            placeholder="e.g., HCP001"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rep_id">Representative ID *</label>
          <input
            type="text"
            id="rep_id"
            name="rep_id"
            value={formData.rep_id}
            onChange={handleInputChange}
            placeholder="e.g., REP123"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="channel">Channel of Interaction *</label>
          <select
            id="channel"
            name="channel"
            value={formData.channel}
            onChange={handleInputChange}
          >
            <option value="in-person">In-Person</option>
            <option value="phone_call">Phone Call</option>
            <option value="email">Email</option>
            <option value="video_call">Video Call</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="raw_notes">Interaction Notes *</label>
          <textarea
            id="raw_notes"
            name="raw_notes"
            value={formData.raw_notes}
            onChange={handleInputChange}
            placeholder="Describe the interaction in detail. The AI will summarize and extract key information..."
            rows="6"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="products_discussed">Products Discussed</label>
          <input
            type="text"
            id="products_discussed"
            name="products_discussed"
            value={formData.products_discussed}
            onChange={handleInputChange}
            placeholder="Comma-separated list of products (e.g., Product1, Product2)"
          />
        </div>

        <div className="form-group checkbox">
          <input
            type="checkbox"
            id="follow_up_required"
            name="follow_up_required"
            checked={formData.follow_up_required}
            onChange={handleInputChange}
          />
          <label htmlFor="follow_up_required">Follow-up Required?</label>
        </div>

        {formData.follow_up_required && (
          <div className="form-group">
            <label htmlFor="next_follow_up_date">Next Follow-up Date</label>
            <input
              type="datetime-local"
              id="next_follow_up_date"
              name="next_follow_up_date"
              value={formData.next_follow_up_date}
              onChange={handleInputChange}
            />
          </div>
        )}

        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Logging Interaction...' : 'Log Interaction'}
        </button>
      </form>
    </div>
  );
};

export default FormInterface;
