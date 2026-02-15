# Setup Instructions - AI-First CRM HCP Module

## Prerequisites
- Python 3.9+ 
- Node.js 14+ and npm/yarn
- Git
- A Groq API key (free at https://console.groq.com/keys)

---

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Create Python Virtual Environment
```bash
python3 -m venv venv

# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and add your Groq API key:
```env
GROQ_API_KEY=your_actual_groq_api_key
```

### Step 5: Run Backend Server
```bash
uvicorn app:app --reload --port 8000
```

✅ Backend is running at: http://localhost:8000
📚 API docs at: http://localhost:8000/docs

---

## 🎨 Frontend Setup

### Step 1: Open New Terminal & Navigate to Frontend
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Verify the file contains:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_WS_URL=ws://localhost:8000/api
```

### Step 4: Start Frontend Development Server
```bash
npm start
```

✅ Frontend is running at: http://localhost:3000

---

## ✅ Verify Everything Works

### 1. Backend Health Check
Open in browser: http://localhost:8000/health
Should return: `{"status":"healthy","service":"HCP CRM Backend","version":"1.0.0"}`

### 2. API Documentation
Open in browser: http://localhost:8000/docs
Should show interactive Swagger API documentation

### 3. Frontend Loads
Open in browser: http://localhost:3000
Should show the HCP CRM navigation with 5 tabs

### 4. Test Form Interface
1. Click "📋 Form Interface" tab
2. Fill in all required fields:
   - HCP ID: `HCP001`
   - Representative ID: `REP123`
   - Channel: `in-person`
   - Notes: `Discussed new cardiac medication with Dr. Anderson`
3. Click "Log Interaction"
4. Verify success message appears

### 5. Test Chat Interface
1. Click "💬 Chat Interface" tab
2. Wait for "Connected" status
3. Type: `Log interaction with Dr. Smith about Product X`
4. Verify AI response appears

### 6. Test HCP Search
1. Click "🔍 Search HCPs" tab
2. Type in a name or specialization
3. Click "Search HCPs"
4. Verify results appear

---

## 🧪 Testing the 5 LangGraph Tools

### Tool 1: Log Interaction
- **Test in**: Form Interface or Chat Interface
- **Expected**: AI summarization + entity extraction + sentiment analysis

### Tool 2: Edit Interaction
- **Test in**: Form with existing interaction ID (if supported)
- **Expected**: Updated records with re-analysis

### Tool 3: Schedule Follow-up
- **Test in**: Chat Interface
- **Command**: "Schedule a follow-up with Dr. Anderson for next Monday"
- **Expected**: Follow-up scheduled and confirmed

### Tool 4: Search HCPs
- **Test in**: Search HCPs tab
- **Expected**: Filtered results based on search criteria

### Tool 5: Generate Report
- **Test in**: Reports tab
- **Expected**: Engagement report with recommendations

---

## 🐛 Troubleshooting

### Backend Issues

**Error: `ModuleNotFoundError: No module named 'langgraph'`**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Error: `Connection refused` on port 8000**
- Check if port 8000 is already in use
- Kill the process: `lsof -ti:8000 | xargs kill -9`
- Or use different port: `uvicorn app:app --port 8001`

**Error: `GROQ_API_KEY not found`**
- Verify `.env` file exists in `backend/` directory
- Check API key is correct at https://console.groq.com/keys
- Restart backend server after changing `.env`

### Frontend Issues

**Error: `WebSocket connection failed`**
- Ensure backend is running on port 8000
- Check `REACT_APP_WS_URL` in `.env`
- Clear browser cache and refresh

**Error: `CORS error when calling API`**
- Backend might not be running
- Check backend is accessible at `http://localhost:8000/health`
- Verify endpoint URLs in `src/utils/api.js`

**Error: `npm install fails`**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port 3000 already in use**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

---

## 📂 Project Structure at a Glance

```
Assignment2/
├── backend/
│   ├── app.py                 # Main FastAPI app
│   ├── agent.py               # LangGraph with 5 tools
│   ├── schemas.py             # Data validation
│   ├── config.py              # Configuration
│   ├── requirements.txt        # Python packages
│   ├── .env.example           # Example env file
│   └── README.md              # Backend docs
│
├── frontend/
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── components/        # 5 interface components
│   │   ├── store/             # Redux store
│   │   ├── utils/             # API client
│   │   └── styles/            # CSS styling
│   ├── package.json           # npm dependencies
│   ├── .env.example           # Example env file
│   └── README.md              # Frontend docs
│
└── README.md                  # Main project docs
```

---

## 🚀 Development Workflow

### Run Both Services Together

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn app:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Now you have:
- ✅ Backend running: http://localhost:8000
- ✅ Frontend running: http://localhost:3000
- ✅ API Docs: http://localhost:8000/docs

---

## 📝 Common Commands

### Backend
```bash
# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run server
uvicorn app:app --reload

# Run with specific port
uvicorn app:app --port 8001
```

### Frontend
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 🎯 Next Steps

1. ✅ Clone/download this repository
2. ✅ Follow backend setup above
3. ✅ Follow frontend setup above
4. ✅ Test all 5 LangGraph tools
5. ✅ Record 10-15 minute video walkthrough
6. ✅ Explore QMS system (http://216.48.184.249:5274/quality)
7. ✅ Record QMS understanding video
8. ✅ Submit via Google Form with all links

---

## 📞 Support

If you encounter issues:
1. Check the README files in `backend/` and `frontend/` directories
2. Review error messages carefully
3. Check browser console (F12) for frontend errors
4. Check terminal output for backend errors
5. Verify `.env` files are correctly configured

---

**Version**: 1.0.0  
**Last Updated**: February 2026
