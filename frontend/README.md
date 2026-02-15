# AI-First CRM — HCP Module (Frontend)

A modern React application with Redux state management for managing Healthcare Professional (HCP) interactions, powered by LangGraph AI and Groq LLM.

## 🎯 Features

### User Interfaces
- **Structured Form Interface**: Traditional form-based interaction logging
- **Conversational Chat Interface**: Natural language interaction logging via WebSocket
- **HCP Search**: Find and filter healthcare professionals
- **Interaction Management**: View and manage logged interactions
- **Engagement Reports**: AI-generated analytics and insights

### Technology Stack
- **React 18**: Modern UI library
- **Redux Toolkit**: State management
- **Axios**: HTTP client for API calls
- **WebSocket**: Real-time communication with backend
- **CSS3**: Custom styling with Google Inter font
- **Responsive Design**: Works on desktop, tablet, and mobile

## 📦 Installation

### Prerequisites
- Node.js 14+ and npm/yarn
- Backend server running (see backend README)

### Setup Steps

1. **Navigate to frontend directory**:
```bash
cd frontend
```

2. **Install dependencies**:
```bash
npm install
```

3. **Create environment file** (.env):
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_WS_URL=ws://localhost:8000/api
```

4. **Start development server**:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🏗️ Project Structure

```
frontend/
├── package.json              # Dependencies
├── public/
│   └── index.html           # HTML entry point
├── src/
│   ├── App.js               # Main application component
│   ├── index.js             # React entry point
│   ├── components/          # React components
│   │   ├── Navigation.js    # Navigation/tabbar
│   │   ├── FormInterface.js # Form-based logging
│   │   ├── ChatInterface.js # Chat-based logging
│   │   ├── HCPSearch.js     # HCP search feature
│   │   ├── InteractionList.js # Interaction history
│   │   └── ReportViewer.js  # Report display
│   ├── store/               # Redux store
│   │   ├── store.js         # Redux configuration
│   │   └── slices/          # Redux slices
│   │       ├── interactionSlice.js
│   │       ├── hcpSlice.js
│   │       └── chatSlice.js
│   ├── utils/
│   │   └── api.js           # API client functions
│   └── styles/              # CSS files
│       ├── index.css        # Global styles
│       ├── App.css
│       ├── Navigation.css
│       ├── FormInterface.css
│       ├── ChatInterface.css
│       ├── HCPSearch.css
│       ├── InteractionList.css
│       └── ReportViewer.css
```

## 📡 API Integration

The frontend communicates with the backend via:

### REST API
- Interaction logging and management
- HCP search
- Report generation
- Tool discovery

### WebSocket
- Real-time chat interface
- Streaming responses
- Persistent connections

## 🎨 Design System

- **Font**: Google Inter (sans-serif)
- **Primary Color**: #2563eb (Blue)
- **Border Radius**: 6-12px
- **Shadow**: Subtle drop shadows
- **Spacing**: 4px base unit with 8, 12, 16, 20, 24px increments

## 🔄 Redux State Structure

```javascript
{
  interactions: {
    interactions: [],     // Array of logged interactions
    currentInteraction: null,
    loading: false,
    error: null
  },
  hcps: {
    hcps: [],            // Array of HCPs
    searchResults: [],
    loading: false,
    error: null
  },
  chat: {
    messages: [],        // Chat conversation
    loading: false,
    error: null,
    isConnected: false   // WebSocket connection status
  }
}
```

## 🖥️ Component Documentation

### FormInterface
Structured form for logging interactions with validation and AI processing.

**Props**: None (uses Redux)
**Dispatches**:
- `addInteraction`: Add logged interaction to store
- `setLoading`: Update loading state
- `setError`: Display error messages

### ChatInterface
WebSocket-based conversational interface for natural language interaction logging.

**Features**:
- Auto-connect WebSocket
- Message history
- Real-time streaming
- Tool result display

### HCPSearch
Search and filter healthcare professionals with advanced filters.

**Filters**:
- Name (text search)
- Specialization
- Region
- Hospital/Clinic

### InteractionList
Table view of all logged interactions with filtering and sorting.

**Features**:
- Real-time refresh
- HCP ID filtering
- Sentiment badges
- Created date display

### ReportViewer
Generate and view engagement analytics and AI recommendations.

**Features**:
- Overall or HCP-specific reports
- Engagement metrics
- AI-generated recommendations
- Interaction count

## 🚀 Building for Production

```bash
npm run build
```

Creates an optimized build in the `build` directory.

```bash
npm run test
```

Run tests (if configured).

## 🔐 Environment Variables

```env
REACT_APP_API_URL      # Backend API base URL (default: http://localhost:8000/api)
REACT_APP_WS_URL       # WebSocket base URL (default: ws://localhost:8000/api)
```

## 🐛 Troubleshooting

### WebSocket Connection Failed
- Ensure backend is running on the correct host/port
- Check WebSocket URL in browser console
- Verify CORS settings on backend

### API Calls returning 404
- Verify backend endpoints match API client calls
- Check `REACT_APP_API_URL` in .env
- Ensure backend is started with correct port

### Styling Issues
- Clear browser cache (Cmd+Shift+R or Ctrl+Shift+R)
- Check Google Inter font loading
- Verify CSS files are imported

## 📝 Notes

- All Redux state is in-memory (resets on page refresh)
- Chat history uses Redux store (not persisted)
- For production, add localStorage persistence
- Consider adding authentication/authorization

## 🤝 Development

The frontend uses modern React practices:
- Functional components with hooks
- Redux Toolkit for state management
- CSS modules for component styles
- Axios with error handling
- WebSocket for real-time features

## 📄 License

This project is part of a life sciences AI assignment.

---

**Last Updated**: February 2026
**Version**: 1.0.0
