# System Architecture & Design Document

## Overview
The AI-First CRM HCP Module is a sophisticated system that combines modern frontend technologies with advanced AI capabilities through LangGraph and Groq LLM.

---

## 🏗️ High-Level Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                        User Interface Layer                         │
│  ┌─────────────────┬──────────────────┬─────────────────────────┐  │
│  │   Form Input    │   Chat Interface │  Search & Reports Views │  │
│  │   Component     │   (WebSocket)    │                         │  │
│  └────────┬────────┴────────┬─────────┴────────────┬────────────┘  │
└───────────┼─────────────────┼─────────────────────┼────────────────┘
            │                 │                     │
            └─────────────────┼─────────────────────┘
                              ▼
┌────────────────────────────────────────────────────────────────────┐
│                      Redux Store Layer                              │
│  ┌──────────────┬──────────────┬────────────────────────────────┐  │
│  │ Interactions │  HCPs        │  Chat Messages                 │  │
│  │ Slice        │  Slice       │  Slice                         │  │
│  └──────────────┴──────────────┴────────────────────────────────┘  │
└───────────────┬──────────────────────────┬────────────────────────┘
                │                          │
        REST API (HTTP)          WebSocket (Real-time)
                │                          │
                ▼                          ▼
┌────────────────────────────────────────────────────────────────────┐
│                    FastAPI Backend Layer                            │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │  Route Handlers                                            │    │
│  │  • /api/interactions/log    (REST)                        │    │
│  │  • /api/interactions/{id}   (REST)                        │    │
│  │  • /api/hcps/search         (REST)                        │    │
│  │  • /api/reports/engagement  (REST)                        │    │
│  │  • /api/ws/chat             (WebSocket)                   │    │
│  └────────────────────────────────────────────────────────────┘    │
└───────────────┬──────────────────────────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────────────────────────────┐
│                   LangGraph AI Agent Layer                          │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ State Graph with 5 Tools:                                 │    │
│  │ 1. Log Interaction    - Summarize & Extract              │    │
│  │ 2. Edit Interaction   - Update & Re-analyze              │    │
│  │ 3. Schedule Follow-up - Create Follow-up Tasks           │    │
│  │ 4. Search HCPs        - Query HCP Database               │    │
│  │ 5. Generate Report    - Create Analytics                 │    │
│  └────────────────────────────────────────────────────────────┘    │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ Workflow:                                                  │    │
│  │ INPUT → PROCESS_MESSAGE → EXECUTE_TOOL → OUTPUT          │    │
│  └────────────────────────────────────────────────────────────┘    │
└───────────────┬──────────────────────────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────────────────────────────┐
│                    Groq LLM Integration                             │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │ Model: gemma2-9b-it                                        │    │
│  │ • Text Summarization                                        │    │
│  │ • Entity Extraction                                         │    │
│  │ • Sentiment Analysis                                        │    │
│  │ • Recommendation Generation                                 │    │
│  └────────────────────────────────────────────────────────────┘    │
└───────────────┬──────────────────────────────────────────────────┘
                │
                ▼
┌────────────────────────────────────────────────────────────────────┐
│                     Data Storage Layer                              │
│  ┌──────────────┬──────────────┬──────────────────────────────┐    │
│  │ In-Memory    │ PostgreSQL   │  Future Enhancements        │    │
│  │ (Demo)       │ (Production) │  • MongoDB (Logs)           │    │
│  │              │              │  • Redis (Cache)            │    │
│  └──────────────┴──────────────┴──────────────────────────────┘    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagrams

### Form Interface Flow
```
User Input (Form)
    ↓
Redux: setLoading(true)
    ↓
API Call: logInteraction(payload)
    ↓
Backend: Validate Schema
    ↓
LangGraph Agent
    ├─ Process Message
    │   └─ AI decides: "Use Log Interaction Tool"
    │
    └─ Execute Tool: log_interaction
        ├─ Call Groq API
        │   └─ Summarize & Extract Entities
        ├─ Analyze Sentiment
        ├─ Store Interaction
        └─ Return Result

Result → API Response
    ↓
Redux: addInteraction(result)
    ↓
Frontend: Display Success & Show Results
```

### Chat Interface Flow
```
User Message (WebSocket)
    ↓
WebSocket: Send to Backend
    ↓
Backend: Receive Message
    ↓
LangGraph Agent
    ├─ Process Message
    │   ├─ LLM analyzes user intent
    │   ├─ Determines which tool to use
    │   └─ Can use: Log, Edit, Search, Schedule, Report
    │
    └─ Execute Selected Tool
        ├─ Tool-specific processing
        ├─ Groq LLM interaction if needed
        ├─ Data storage/retrieval
        └─ Generate response

Response → WebSocket Message
    ↓
Frontend: Redux addMessage(response)
    ↓
UI: Display Message & Tool Results
```

---

## 🔄 Component Communication

### Frontend Components
```
App.js (Main)
├── Navigation.js
│   └── Tabs: Form | Chat | Search | Interactions | Reports
│
├── FormInterface.js
│   ├── Uses: logInteraction API
│   ├── Redux: interactions slice
│   └── Display: Form UI with validation
│
├── ChatInterface.js
│   ├── Uses: WebSocket connection
│   ├── Redux: chat slice
│   ├── Features: Auto-connect, message history
│   └── Display: Chat bubbles, tool results
│
├── HCPSearch.js
│   ├── Uses: searchHCPs API
│   ├── Redux: hcps slice
│   └── Display: Search results grid
│
├── InteractionList.js
│   ├── Uses: getInteractions API
│   ├── Redux: interactions slice
│   └── Display: Data table with sentiment badges
│
└── ReportViewer.js
    ├── Uses: generateReport API
    ├── Redux: interactions slice
    └── Display: Report analytics
```

### Redux State Management
```
Store
├── interactions
│   ├── interactions[] - Array of logged interactions
│   ├── currentInteraction - Selected interaction
│   ├── loading - API call status
│   └── error - Error messages
│
├── hcps
│   ├── hcps[] - Array of HCPs
│   ├── searchResults[] - Search results
│   ├── loading - API call status
│   └── error - Error messages
│
└── chat
    ├── messages[] - Chat conversation history
    ├── loading - Message processing status
    ├── error - Connection errors
    └── isConnected - WebSocket connection status
```

---

## 🧠 LangGraph Agent Deep Dive

### State Graph Structure
```
Graph Definition:
  - Input State: Dict[str, Any]
  - Output State: Dict[str, Any]

Nodes:
  1. process_message
     ├─ Input: user_input, messages
     ├─ Action: Call LLM to determine tool
     └─ Output: ai_response, selected_tool

  2. execute_tool
     ├─ Input: selected_tool, parameters
     ├─ Action: Run corresponding tool
     └─ Output: tool_result

Edges:
  START → process_message → execute_tool → END
```

### Tool Execution Details

**Tool 1: log_interaction**
```python
Input:
  - hcp_id: str
  - rep_id: str
  - raw_notes: str
  - channel: str
  
Process:
  1. Send notes to Groq LLM
  2. Get summary + entities + sentiment
  3. Store in database
  
Output:
  {
    'status': 'success',
    'tool': 'log_interaction',
    'interaction_id': 'INT_001',
    'summary': 'AI-generated summary',
    'entities': ['Product A', 'Dosage'],
    'sentiment': 'positive'
  }
```

**Tool 2: edit_interaction**
```python
Input:
  - interaction_id: str
  - updates: Dict[str, Any]
  
Process:
  1. Find interaction by ID
  2. Update fields
  3. If notes changed: re-analyze with LLM
  4. Save updated record
  
Output:
  {
    'status': 'success',
    'tool': 'edit_interaction',
    'interaction_id': 'INT_001',
    'updated_fields': ['raw_notes', 'sentiment']
  }
```

**Tool 3: schedule_follow_up**
```python
Input:
  - hcp_id: str
  - scheduled_date: str
  - follow_up_type: str (optional)
  - notes: str (optional)
  
Process:
  1. Create follow-up task record
  2. Associate with HCP
  3. Store in database
  
Output:
  {
    'status': 'success',
    'tool': 'schedule_follow_up',
    'followup_id': 'FU_HCP001_01',
    'hcp_id': 'HCP001',
    'scheduled_date': '2026-02-20T10:00:00'
  }
```

**Tool 4: search_hcps**
```python
Input:
  - query: str (optional)
  - specialization: str (optional)
  - region: str (optional)
  
Process:
  1. Query HCP database with filters
  2. Apply text search if provided
  3. Return matching records
  
Output:
  {
    'status': 'success',
    'tool': 'search_hcps',
    'total_results': 3,
    'hcps': [
      {
        'id': 'HCP001',
        'name': 'Dr. Sarah Anderson',
        'specialization': 'Cardiology',
        'total_interactions': 5
      }
    ]
  }
```

**Tool 5: generate_report**
```python
Input:
  - hcp_id: str (optional)
  - date_range: Dict (optional)
  
Process:
  1. Filter interactions by criteria
  2. Calculate engagement metrics
  3. Call LLM for recommendations
  4. Generate report
  
Output:
  {
    'status': 'success',
    'tool': 'generate_report',
    'hcp_id': 'HCP001',
    'interaction_count': 5,
    'report': {
      'summary': 'High engagement with positive sentiment',
      'engagement_level': 'high',
      'recommendations': ['Schedule follow-up call', ...]
    }
  }
```

---

## 🔐 API Contract Examples

### Log Interaction Request
```json
{
  "hcp_id": "HCP001",
  "rep_id": "REP123",
  "channel": "in-person",
  "raw_notes": "Dr. Anderson interested in CardioMed-X dosage options",
  "products_discussed": ["CardioMed-X"],
  "follow_up_required": true,
  "next_follow_up_date": "2026-02-22T10:00:00"
}
```

### Log Interaction Response
```json
{
  "status": "success",
  "tool": "log_interaction",
  "interaction_id": "INT_001",
  "summary": "Dr. Anderson expressed interest in CardioMed-X dosage options",
  "entities": ["CardioMed-X", "dosage"],
  "sentiment": "positive"
}
```

### Search HCPs Request
```json
{
  "name": "Anderson",
  "specialization": "Cardiology",
  "region": "North America",
  "hospital": ""
}
```

### Search HCPs Response
```json
{
  "status": "success",
  "tool": "search_hcps",
  "total_results": 1,
  "hcps": [
    {
      "id": "HCP001",
      "name": "Dr. Sarah Anderson",
      "specialization": "Cardiology",
      "region": "North America",
      "hospital": "Mayo Clinic",
      "total_interactions": 5
    }
  ]
}
```

---

## 🔍 Error Handling

### Frontend Error Handling
```javascript
try {
  const result = await logInteraction(payload);
  dispatch(addInteraction(result));
} catch (err) {
  dispatch(setError(err.response?.data?.detail || err.message));
}
```

### Backend Error Handling
```python
try:
    result = agent.log_interaction(...)
    return result
except Exception as e:
    raise HTTPException(status_code=500, detail=str(e))
```

### LangGraph Error Handling
```python
try:
    response = self.client.chat.completions.create(...)
except Exception as e:
    parsed = {
        "summary": raw_notes,
        "error": str(e)
    }
```

---

## 🚀 Performance Considerations

### Frontend
- **Redux**: Centralized state prevents unnecessary re-renders
- **Lazy Loading**: Components loaded on demand
- **Memoization**: Components memo-ized to prevent unnecessary updates

### Backend
- **Async/Await**: Non-blocking API calls
- **Connection Pooling**: Reuse database connections
- **Caching**: Cache HCP data for search
- **Batch Processing**: Process multiple interactions efficiently

### LLM Integration
- **Prompt Optimization**: Concise, focused prompts
- **Token Efficiency**: Extract only needed information
- **Error Fallbacks**: Graceful degradation if LLM fails

---

## 📈 Scalability Path

### Phase 1 (Current): MVP
- In-memory storage
- Single backend instance
- WebSocket on same server

### Phase 2: Production
- PostgreSQL with indexes
- Redis caching layer
- Load balancer for multiple backends
- Separate WebSocket server

### Phase 3: Enterprise
- Database replication
- Global CDN for frontend
- Message queue (RabbitMQ/Kafka)
- Microservices architecture

---

## 🔐 Security Considerations

1. **API Keys**: 
   - Groq API key in .env (not in code)
   - Never expose in frontend

2. **CORS**:
   - Currently allows all origins (demo)
   - Production: whitelist specific domains

3. **WebSocket**:
   - No auth currently (demo)
   - Production: Add JWT tokens

4. **Database**:
   - Connection string in .env
   - Use encrypted connections
   - Implement row-level security

5. **Input Validation**:
   - Pydantic models validate all inputs
   - Frontend form validation
   - Backend re-validates all data

---

## 🧪 Testing Strategy

### Unit Tests
```python
def test_log_interaction_tool():
    agent = HCPInteractionAgent()
    result = agent.log_interaction(
        hcp_id="HCP001",
        rep_id="REP123",
        raw_notes="Test interaction"
    )
    assert result['status'] == 'success'
```

### Integration Tests
```python
def test_form_to_database_flow():
    # Test complete flow from form submission to database
    response = client.post('/api/interactions/log', json={...})
    assert response.status_code == 200
    assert 'interaction_id' in response.json()
```

### End-to-End Tests
```javascript
describe('Form Interface', () => {
  it('should submit interaction and display success', () => {
    // Selenium/Cypress test
  });
});
```

---

## 📚 Key Concepts

### LangGraph
State management framework for AI agents with:
- Nodes: Processing steps
- Edges: Connections between nodes
- State: Shared data structure
- Tools: Callable functions the agent can use

### Redux Slices
Encapsulated reducers for specific domains:
- Actions: State changes
- Thunks: Async operations
- Selectors: State extraction

### WebSocket Communication
Persistent connection for:
- Real-time messaging
- Server push notifications
- Low latency interactions

### Groq API
LLM API with:
- Fast inference (milliseconds)
- Multiple models (Gemma, Llama)
- Streaming support
- Cost-effective pricing

---

## 🎯 Design Principles

1. **Separation of Concerns**: Frontend, backend, AI separated
2. **Single Responsibility**: Each component has one job
3. **Reusability**: Components and tools reused across app
4. **Maintainability**: Clear structure, good documentation
5. **Scalability**: Can handle growing data and users
6. **Accessibility**: Keyboard navigation, semantic HTML
7. **Performance**: Optimized rendering, efficient queries

---

**Version**: 1.0.0  
**Last Updated**: February 2026
