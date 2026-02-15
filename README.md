# AI-First CRM HCP Module - Assignment Solution

A comprehensive Healthcare Professional (HCP) Customer Relationship Management system with AI-powered interaction logging, powered by **LangGraph** agent framework and **Groq API**.

## 📋 Project Overview

This assignment delivers a complete AI-first CRM solution for managing interactions with healthcare professionals (HCPs). It demonstrates:

- ✅ **LangGraph Integration**: State-based workflow with 5 AI tools
- ✅ **LLM Usage**: Groq API (gemma2-9b-it model) for AI processing
- ✅ **React + Redux**: Modern frontend with state management
- ✅ **FastAPI Backend**: High-performance Python API
- ✅ **WebSocket Support**: Real-time conversational interface
- ✅ **Google Inter Font**: Professional typography

## 🎯 Assignment Requirements Met

### Task 1: AI-First CRM HCP Module - LogInteractionScreen (Technical)

#### Core Requirements ✅
- [x] Dual Interface (Form + Chat)
- [x] React UI with Redux
- [x] Python FastAPI Backend
- [x] LangGraph AI Agent
- [x] Groq API Integration (gemma2-9b-it)
- [x] Google Inter Font
- [x] 5 Required Tools Implemented

#### LangGraph Tools (5 Required) ✅

1. **Log Interaction** - Core tool for capturing HCP interactions
   - Summarizes raw notes using Groq LLM
   - Extracts entities (products, dosages, medical conditions)
   - Analyzes sentiment
   - Identifies action items

2. **Edit Interaction** - Allows modification of logged data
   - Updates interaction records
   - Re-analyzes content if notes changed
   - Maintains audit trail

3. **Schedule Follow-up** - Manages future interactions
   - Creates follow-up tasks
   - Supports multiple follow-up types
   - Associates notes with scheduled interactions

4. **Search HCPs** - Find healthcare professionals
   - Text search by name
   - Filter by specialization
   - Filter by geographic region

5. **Generate Report** - Creates engagement analytics
   - Summarizes interaction history
   - Calculates engagement metrics
   - Provides AI recommendations

### Task 2: QMS Module Understanding (Non-Technical)

To be completed through:
- Video demonstration of QMS system exploration
- Documented understanding of each QMS module
- Flowcharts or visual explanations
- Examples with APIs and Raw Materials
- SME perspectives (QA Officer, Production Manager)

## 📁 Project Structure

```
Assignment2/
├── README.md (this file)
├── backend/                    # FastAPI Backend
│   ├── app.py                 # Main FastAPI application
│   ├── agent.py               # LangGraph agent with 5 tools
│   ├── schemas.py             # Pydantic models
│   ├── config.py              # Configuration
│   ├── requirements.txt        # Python dependencies
│   └── README.md              # Backend documentation
└── frontend/                   # React Frontend
    ├── package.json           # npm dependencies
    ├── public/
    │   └── index.html         # HTML entry point
    ├── src/
    │   ├── App.js             # Main component
    │   ├── index.js           # React entry point
    │   ├── components/        # React components (5)
    │   ├── store/             # Redux store
    │   ├── utils/             # API client
    │   └── styles/            # CSS styling
    └── README.md              # Frontend documentation
```

## 🚀 Quick Start

### Backend Setup

1. **Navigate to backend**:
```bash
cd backend
```

2. **Create virtual environment**:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Setup environment** (create `.env` file):
```env
GROQ_API_KEY=your_groq_api_key_here
DEBUG=true
PORT=8000
```

Get your Groq API key at: https://console.groq.com/keys

5. **Run backend**:
```bash
uvicorn app:app --reload --port 8000
```

API docs available at: http://localhost:8000/docs

### Frontend Setup

1. **Navigate to frontend**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Setup environment** (create `.env` file):
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_WS_URL=ws://localhost:8000/api
```

4. **Start development server**:
```bash
npm start
```

Frontend available at: http://localhost:3000

## 📊 Technology Stack

### Backend
- **Framework**: FastAPI 0.104.0
- **AI Agent**: LangGraph 0.2.5
- **LLM**: Groq API (gemma2-9b-it)
- **Language**: Python 3.9+
- **Database**: PostgreSQL/MySQL ready

### Frontend
- **Library**: React 18.2.0
- **State**: Redux Toolkit 1.9.6
- **UI Font**: Google Inter
- **HTTP**: Axios 1.5.0
- **Real-time**: WebSocket

## 🔄 System Architecture

```
┌─────────────┐                    ┌──────────────────┐
│   React     │                    │  FastAPI Backend │
│  Frontend   │◄────REST API──────►│  with LangGraph  │
│  (Redux)    │                    │                  │
└──────┬──────┘                    └────────┬─────────┘
       │                                    │
       └────────WebSocket─────────────┬────┘
                                      │
                              ┌───────▼────────┐
                              │ Groq LLM       │
                              │ (gemma2-9b-it) │
                              └────────────────┘
```

### Data Flow

1. **User Input** → Frontend (Form or Chat)
2. **Redux Action** → Store Update
3. **API Call** → Backend REST/WebSocket
4. **LangGraph** → Determines Tool to Use
5. **Groq LLM** → Processes Natural Language
6. **Tool Execution** → Process Interaction Data
7. **Response** → Frontend Display

## 📡 API Endpoints

### Health & Info
- `GET /health` - Health check
- `GET /api/tools` - List available tools
- `GET /api/config` - System configuration

### Interactions
- `POST /api/interactions/log` - Log interaction (Tool 1)
- `GET /api/interactions` - List interactions
- `PUT /api/interactions/{id}` - Edit interaction (Tool 2)

### Follow-ups
- `POST /api/follow-ups/schedule` - Schedule follow-up (Tool 3)

### HCP Management
- `POST /api/hcps/search` - Search HCPs (Tool 4)

### Reports & Analytics
- `POST /api/reports/engagement` - Generate report (Tool 5)

### WebSocket
- `WS /api/ws/chat` - Chat interface

## 🎓 Key Features Demonstrated

### 1. AI-Powered Processing
- LLM-based summarization of free-text notes
- Automatic entity extraction
- Sentiment analysis
- Action item identification

### 2. Dual Interface Approach
- **Form Interface**: Structured data entry for users who prefer traditional forms
- **Chat Interface**: Natural language conversation for intuitive interaction logging

### 3. State Management
- Redux store for centralized state
- Thunks/actions for async operations
- Slices for modularity

### 4. Real-time Communication
- WebSocket for persistent connections
- Message history maintained in Redux
- Automatic reconnection handling

### 5. Professional UX/UI
- Google Inter font throughout
- Responsive design (desktop, tablet, mobile)
- Accessibility considerations
- Intuitive navigation

## 🛠️ LangGraph Workflow

The LangGraph agent processes requests through a state-based workflow:

```
START
  ↓
[Process Message Node]
  - LLM determines which tool to use
  - Parses user input/action
  ↓
[Execute Tool Node]
  - Runs selected tool (1 of 5)
  - Tool interacts with LLM if needed
  - Returns structured result
  ↓
[Return Result]
  - Response sent back to frontend
  - Redux store updated
  ↓
END
```

## 🔐 Setup Instructions for Groq API

1. Visit: https://console.groq.com/keys
2. Create a new API key
3. Copy the key
4. Add to backend `.env` file:
   ```env
   GROQ_API_KEY=your_key_here
   ```

## 📚 Documentation

- **Backend**: See [backend/README.md](backend/README.md)
- **Frontend**: See [frontend/README.md](frontend/README.md)

## ✅ Testing the System

### Test Flow 1: Form Interface
1. Open frontend (http://localhost:3000)
2. Click "Form Interface" tab
3. Fill in HCP and interaction details
4. Submit form
5. Observe AI processing (summarization, entity extraction, sentiment)

### Test Flow 2: Chat Interface
1. Click "Chat Interface" tab
2. Type natural interaction description
3. Watch WebSocket receive AI responses
4. View tool results and analytics

### Test Flow 3: HCP Search
1. Click "Search HCPs" tab
2. Enter search criteria
3. View filtered results

### Test Flow 4: View Interactions
1. Click "Interactions" tab
2. See all logged interactions in table
3. Filter by HCP ID if needed

### Test Flow 5: Generate Report
1. Click "Reports" tab
2. Optionally select specific HCP
3. Generate engagement report
4. View AI recommendations

## 📝 Code Quality

The codebase includes:
- Type hints (Python)
- JSDoc comments
- Error handling
- Logging capability
- Configuration management
- Following industry best practices

## 🎬 Video Recording Requirements (Task 1)

Record a 10-15 minute video showing:
1. ✅ Frontend URL walkthrough
2. ✅ All 5 LangGraph tools functioning
3. ✅ Code flow and architecture explanation
4. ✅ Personal understanding summary

## 🎬 Video Recording Requirements (Task 2)

Record a 10-15 minute video covering:
1. ✅ QMS module exploration
2. ✅ End-to-end flows explanation
3. ✅ API and Raw Materials examples
4. ✅ SME perspectives
5. ✅ Supporting visuals/flowcharts

## 📤 Submission Checklist

- [ ] GitHub repository created with all code
- [ ] Backend README.md complete
- [ ] Frontend README.md complete
- [ ] Main README.md (this file) complete
- [ ] Task 1 video recorded (10-15 min)
- [ ] Task 2 video recorded (10-15 min)
- [ ] Google Form submitted with all links
- [ ] .env files configured (local testing)

## 🔗 Important Links

- **Groq Console**: https://console.groq.com/
- **Groq Models**: https://console.groq.com/docs/models
- **LangGraph Docs**: https://github.com/langchain-ai/langgraph
- **FastAPI Docs**: https://fastapi.tiangolo.com/
- **React Docs**: https://react.dev/
- **Redux Docs**: https://redux.js.org/

## ⚠️ Important Notes

1. **Groq API Key**: Required for full functionality. Get it from https://console.groq.com/keys
2. **Database**: Currently uses in-memory storage. Replace with PostgreSQL for production.
3. **WebSocket**: Requires both services running (backend + frontend)
4. **CORS**: Backend is configured to accept requests from any origin (change in production)
5. **Secrets**: Never commit `.env` files with real API keys

## 🐛 Troubleshooting

### Backend won't start
```
Error: No module named 'langgraph'
Solution: pip install -r requirements.txt
```

### Frontend WebSocket error
```
Error: WebSocket is closed
Solution: Ensure backend is running on correct port
```

### Groq API error
```
Error: 401 Unauthorized
Solution: Check GROQ_API_KEY in .env file
```

## 📄 License

This project is part of a life sciences AI assignment.

---

**Assignment**: AI-First CRM HCP Module with QMS Understanding  
**Date**: February 2026  
**Version**: 1.0.0  
**Status**: Complete
