import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
const WS_BASE_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== Interaction APIs ====================

export const logInteraction = async (payload) => {
  const response = await apiClient.post('/interactions/log', payload);
  return response.data;
};

export const getInteractions = async (hcpId = null, limit = 50) => {
  const params = { limit };
  if (hcpId) params.hcp_id = hcpId;
  const response = await apiClient.get('/interactions', { params });
  return response.data;
};

export const getInteraction = async (interactionId) => {
  const response = await apiClient.get(`/interactions/${interactionId}`);
  return response.data;
};

export const editInteraction = async (interactionId, payload) => {
  const response = await apiClient.put(`/interactions/${interactionId}`, payload);
  return response.data;
};

// ==================== Follow-up APIs ====================

export const scheduleFollowUp = async (payload) => {
  const response = await apiClient.post('/follow-ups/schedule', payload);
  return response.data;
};

// ==================== HCP Search APIs ====================

export const searchHCPs = async (payload) => {
  const response = await apiClient.post('/hcps/search', payload);
  return response.data;
};

// ==================== Report APIs ====================

export const generateReport = async (hcpId = null) => {
  const params = {};
  if (hcpId) params.hcp_id = hcpId;
  const response = await apiClient.post('/reports/engagement', {}, { params });
  return response.data;
};

// ==================== Configuration APIs ====================

export const getTools = async () => {
  const response = await apiClient.get('/tools');
  return response.data;
};

export const getConfig = async () => {
  const response = await apiClient.get('/config');
  return response.data;
};

// ==================== WebSocket Connection ====================

export const createWebSocketConnection = (onMessage, onError) => {
  const wsUrl = `${WS_BASE_URL}/ws/chat`;
  
  return new Promise((resolve, reject) => {
    try {
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        console.log('WebSocket connected');
        resolve(ws);
      };
      
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onMessage(data);
        } catch (e) {
          console.error('Failed to parse WebSocket message:', e);
        }
      };
      
      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        if (onError) onError(error);
        reject(error);
      };
      
      ws.onclose = () => {
        console.log('WebSocket disconnected');
      };
    } catch (e) {
      console.error('Failed to create WebSocket:', e);
      reject(e);
    }
  });
};

export default apiClient;
