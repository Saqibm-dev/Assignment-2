# Quick Reference Guide

## 🚀 Start Here

### 1-Minute Setup (Development)
```bash
# Terminal 1 - Backend
cd backend && python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your GROQ_API_KEY
uvicorn app:app --reload

# Terminal 2 - Frontend
cd frontend && npm install
cp .env.example .env
npm start
```

Then visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/docs

---

## 📍 Key Files

### Must Know
| File | Purpose | Key Function |
|------|---------|--------------|
| `backend/app.py` | FastAPI endpoints | 5 REST + 1 WebSocket routes |
| `backend/agent.py` | AI agent with 5 tools | `HCPInteractionAgent` class |
| `frontend/src/App.js` | Main React component | App layout + navigation |
| `frontend/src/store/store.js` | Redux store | State management |

### Important Configs
- `backend/.env` - GROQ_API_KEY, DATABASE_URL
- `frontend/.env` - REACT_APP_API_URL, REACT_APP_WS_URL

---

## 🛠️ The 5 Tools

### 1️⃣ Log Interaction
```python
agent.log_interaction(
    hcp_id="HCP001",
    rep_id="REP123",
    raw_notes="Discussed product with doctor",
    channel="in-person"
)
```
Returns: `{summary, entities[], sentiment}`

### 2️⃣ Edit Interaction
```python
agent.edit_interaction(
    interaction_id="INT_001",
    updates={"raw_notes": "Updated notes"}
)
```
Returns: `{status, updated_fields[]}`

### 3️⃣ Schedule Follow-up
```python
agent.schedule_follow_up(
    hcp_id="HCP001",
    scheduled_date="2026-02-22T10:00:00",
    follow_up_type="reminder"
)
```
Returns: `{followup_id, scheduled_date}`

### 4️⃣ Search HCPs
```python
agent.search_hcps(
    query="Anderson",
    specialization="Cardiology",
    region="North America"
)
```
Returns: `{hcps[], total_results}`

### 5️⃣ Generate Report
```python
agent.generate_report(
    hcp_id="HCP001",
    date_range={"start": "2026-01-01", "end": "2026-02-28"}
)
```
Returns: `{report, engagement_level, recommendations[]}`

---

## 🔗 API Endpoints

### Health
- `GET /health` - Server status

### Interactions (5 routes, 2 tools)
- `POST /api/interactions/log` - Tool: Log Interaction
- `GET /api/interactions` - List all
- `GET /api/interactions/{id}` - Get one
- `PUT /api/interactions/{id}` - Tool: Edit Interaction

### Follow-ups
- `POST /api/follow-ups/schedule` - Tool: Schedule Follow-up

### HCP Search
- `POST /api/hcps/search` - Tool: Search HCPs

### Reports
- `POST /api/reports/engagement` - Tool: Generate Report

### Chat
- `WS /api/ws/chat` - WebSocket for conversational interface

### Info
- `GET /api/tools` - List tool descriptions
- `GET /api/config` - System configuration

---

## 🧩 Components

### Frontend Components (5)
1. **FormInterface** - Traditional form for logging
2. **ChatInterface** - WebSocket-based chat
3. **HCPSearch** - Search healthcare professionals
4. **InteractionList** - View all interactions
5. **ReportViewer** - View analytics

### Navigation
- Tab-based navigation between components
- Sticky header with brand info

---

## 🗂️ Redux Structure

### Slices
```javascript
// interactions slice
state.interactions = {
  interactions: [],
  currentInteraction: null,
  loading: false,
  error: null
}

// hcps slice
state.hcps = {
  hcps: [],
  searchResults: [],
  loading: false,
  error: null
}

// chat slice
state.chat = {
  messages: [],
  loading: false,
  error: null,
  isConnected: false
}
```

### Common Actions
- `setLoading(true/false)` - Update loading state
- `addMessage(msg)` / `addInteraction(data)` - Add items
- `setError(error)` / `clearError()` - Error management

---

## 🔐 Environment Variables

### Backend (.env)
```env
GROQ_API_KEY=your_key_here              # Required!
DATABASE_URL=postgresql://...           # Optional
DEBUG=true
PORT=8000
HOST=0.0.0.0
LOG_LEVEL=INFO
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_WS_URL=ws://localhost:8000/api
REACT_APP_DEBUG=true
```

---

## 🧠 How It Works

1. **User submits form** → React component
2. **Redux action dispatched** → State updated + Loading = true
3. **API call made** → axios or WebSocket to backend
4. **Backend processes request** → FastAPI route handler
5. **Route calls agent** → LangGraph agent.process_interaction()
6. **Agent processes** → LLM determines tool + executes
7. **Tool executes** → May call Groq API for NLP
8. **Response returned** → Via HTTP/WebSocket
9. **Redux updated** → Dispatches success action
10. **Component re-renders** → Shows result to user

---

## 🐛 Common Issues

### Backend Won't Start
```bash
# Check port 8000 is free
lsof -ti:8000 | xargs kill -9

# Check dependencies
pip install -r requirements.txt --upgrade

# Check .env file exists
ls -la backend/.env
```

### WebSocket Connection Failed
```
Check: http://localhost:8000/health
Check: Browser console (F12) for error
Check: Backend running on port 8000
```

### Groq API Error
```
Check: GROQ_API_KEY in .env
Check: API key is valid (https://console.groq.com/keys)
Check: Backend restarted after .env change
```

### Frontend Won't Load
```bash
# Clear node_modules
rm -rf node_modules package-lock.json
npm install

# Check on different port
PORT=3001 npm start
```

---

## 📡 Testing Tools

### Browser DevTools
- F12 → Network tab → See all API calls
- F12 → Console tab → See JavaScript errors
- F12 → Application → See Redux state (with extension)

### Backend Docs
- http://localhost:8000/docs - Interactive Swagger UI
- http://localhost:8000/redoc - ReDoc documentation

### Postman/curl
```bash
# Log interaction
curl -X POST http://localhost:8000/api/interactions/log \
  -H "Content-Type: application/json" \
  -d '{
    "hcp_id": "HCP001",
    "rep_id": "REP123",
    "raw_notes": "Test",
    "channel": "in-person"
  }'
```

---

## 🎬 Recording Checklist

### Task 1 Video (10-15 min)
- [ ] Show frontend loading at http://localhost:3000
- [ ] Click through all 5 tabs (Form, Chat, Search, List, Reports)
- [ ] Demo Form submission with AI processing
- [ ] Demo Chat interface with WebSocket
- [ ] Show API docs at http://localhost:8000/docs
- [ ] Explain agent.py code structure
- [ ] Explain how LangGraph workflow works
- [ ] Discuss personal understanding of AI/LLM integration
- [ ] Show error handling and edge cases

### Task 2 Video (10-15 min)
- [ ] Login to QMS: http://216.48.184.249:5274/quality
- [ ] Explore Deviation Management (explain with API example)
- [ ] Explore CAPA (explain with Raw Material example)
- [ ] Explore Product Complaints
- [ ] Explore Recall Management
- [ ] Explore Adverse Event Reporting
- [ ] Explore Supplier Management
- [ ] Explain from QA Officer perspective
- [ ] Explain from Production Manager perspective
- [ ] Show flowcharts or visuals
- [ ] Share your understanding of QMS value

---

## 🎯 Success Metrics

### Backend
- [ ] All endpoints respond with 200/201
- [ ] Groq API calls succeed
- [ ] WebSocket connects successfully
- [ ] Error handling returns proper codes
- [ ] Logs show execution flow

### Frontend
- [ ] All tabs load without errors
- [ ] Form submits successfully
- [ ] Chat WebSocket connects
- [ ] Redux state updates correctly
- [ ] UI renders properly on mobile

### Integration
- [ ] Form → Backend → Tool → Response works
- [ ] Chat → WebSocket → Response works
- [ ] All 5 tools execute without errors
- [ ] Data persists in memory

---

## 📚 Documentation Quick Links

| Document | Purpose | When to Read |
|----------|---------|--------------|
| README.md | Project overview | Start here |
| SETUP.md | Installation guide | Setup phase |
| ARCHITECTURE.md | System design | Understanding details |
| backend/README.md | Backend docs | Backend questions |
| frontend/README.md | Frontend docs | Frontend questions |
| COMPLETION_SUMMARY.md | What's done | Before submission |

---

## 🚀 Production Checklist

Before deploying to production:

- [ ] Change CORS policy (whitelist domains)
- [ ] Add authentication (JWT tokens)
- [ ] Replace in-memory storage with PostgreSQL
- [ ] Add database migrations
- [ ] Enable HTTPS
- [ ] Add rate limiting
- [ ] Add logging and monitoring
- [ ] Add error tracking (Sentry)
- [ ] Add API versioning
- [ ] Add caching (Redis)
- [ ] Load test the system
- [ ] Security audit
- [ ] Performance optimization

---

## 💁 Need Help?

### For Backend Issues
1. Check `.env` file
2. Look at `app.py` endpoints
3. Check `agent.py` tool implementation
4. Look at error traceback in terminal

### For Frontend Issues
1. Check browser console (F12)
2. Check Network tab for API calls
3. Look at Redux DevTools state
4. Check component code in `src/components/`

### For AI/LLM Issues
1. Verify Groq API key
2. Check Groq API documentation
3. Try with simpler prompts
4. Check token limits

---

## 🎓 Key Learnings

This project demonstrates:
- **LangGraph**: State-based AI agent orchestration
- **FastAPI**: Modern async Python API framework
- **React**: Component-based UI library
- **Redux**: Predictable state management
- **WebSocket**: Real-time bidirectional communication
- **LLM Integration**: Using Groq AI API
- **Full Stack**: Frontend + Backend + AI

---

**Quick Ref Version**: 1.0.0  
**Last Updated**: February 2026  
**Print this for quick access during development!** 📋
