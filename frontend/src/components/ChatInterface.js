import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addMessage,
  setLoading,
  setError,
  setConnected,
  clearError,
} from '../store/slices/chatSlice';
import { createWebSocketConnection } from '../utils/api';
import '../styles/ChatInterface.css';

const ChatInterface = () => {
  const dispatch = useDispatch();
  const { messages, loading, error, isConnected } = useSelector(
    (state) => state.chat
  );
  const [input, setInput] = useState('');
  const [ws, setWs] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const connectWebSocket = async () => {
      try {
        const webSocket = await createWebSocketConnection(
          (data) => {
            dispatch(
              addMessage({
                type: data.type || 'response',
                content: data.ai_response || data.error,
                timestamp: new Date().toISOString(),
                toolResult: data.tool_result,
              })
            );
            dispatch(setLoading(false));
          },
          (error) => {
            dispatch(setError('WebSocket connection error'));
          }
        );
        setWs(webSocket);
        dispatch(setConnected(true));
      } catch (err) {
        dispatch(setError('Failed to connect to chat service'));
      }
    };

    connectWebSocket();

    return () => {
      if (ws) {
        ws.close();
      }
    };
  }, [dispatch]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!input.trim() || !ws || ws.readyState !== WebSocket.OPEN) {
      dispatch(setError('WebSocket not connected'));
      return;
    }

    // Add user message
    dispatch(
      addMessage({
        type: 'user',
        content: input,
        timestamp: new Date().toISOString(),
      })
    );

    // Send to backend
    try {
      ws.send(
        JSON.stringify({
          message: input,
          history: messages,
        })
      );
      dispatch(setLoading(true));
      setInput('');
      dispatch(clearError());
    } catch (err) {
      dispatch(setError('Failed to send message'));
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <h2>Chat Interface - Conversational Logging</h2>
        <div className={`status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <h3>Welcome to HCP Interaction Chat</h3>
            <p>
              You can naturally describe your HCP interactions and I'll help you
              log them with AI-powered analysis.
            </p>
            <ul>
              <li>"Log interaction with Dr. Smith about Product X"</li>
              <li>"I met with an oncologist interested in our cardiac drug"</li>
              <li>"Generate a report for my HCPs"</li>
            </ul>
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`message message-${message.type}`}>
            <div className="message-content">{message.content}</div>
            {message.toolResult && (
              <div className="tool-result">
                <details>
                  <summary>Tool Result</summary>
                  <pre>
                    {JSON.stringify(message.toolResult, null, 2)}
                  </pre>
                </details>
              </div>
            )}
            <div className="message-time">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message message-system">
            <div className="loading-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            Processing...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSendMessage} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your HCP interaction or ask something..."
          disabled={!isConnected || loading}
          className="chat-input"
        />
        <button
          type="submit"
          disabled={!isConnected || loading || !input.trim()}
          className="send-btn"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
