"""FastAPI backend for AI-First CRM HCP Module with LangGraph integration."""

from fastapi import FastAPI, HTTPException, WebSocket
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime
import json

from agent import HCPInteractionAgent
from schemas import (
    InteractionCreate,
    InteractionUpdate,
    InteractionResponse,
    ScheduleFollowUp,
    HCPSearchQuery,
    ToolResponse,
    InteractionChannel,
)
from config import DEBUG, HOST, PORT, GROQ_API_KEY

# Initialize FastAPI app
app = FastAPI(
    title="AI-First CRM — HCP Module",
    description="Healthcare Professional CRM with AI-powered interactions",
    version="1.0.0",
)

# Add CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize LangGraph Agent
agent = HCPInteractionAgent()


# ==================== Health & Info Endpoints ====================

@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "HCP CRM Backend", "version": "1.0.0"}


@app.get("/api/tools")
async def list_tools():
    """List all available LangGraph tools."""
    tool_descriptions = {
        "log_interaction": {
            "name": "Log Interaction",
            "description": "Log a new HCP interaction with AI summarization and entity extraction",
            "parameters": {
                "hcp_id": "Healthcare Professional ID",
                "rep_id": "Field Representative ID",
                "raw_notes": "Interaction notes from the field rep",
                "channel": "Mode of interaction (in-person, phone, email, etc.)",
            },
        },
        "edit_interaction": {
            "name": "Edit Interaction",
            "description": "Edit an existing interaction record with re-analysis",
            "parameters": {
                "interaction_id": "ID of interaction to edit",
                "updates": "Dictionary of fields to update",
            },
        },
        "schedule_follow_up": {
            "name": "Schedule Follow-up",
            "description": "Schedule a future interaction with an HCP",
            "parameters": {
                "hcp_id": "Healthcare Professional ID",
                "scheduled_date": "Date for follow-up",
                "follow_up_type": "Type of follow-up",
            },
        },
        "search_hcps": {
            "name": "Search HCPs",
            "description": "Search for Healthcare Professionals in the database",
            "parameters": {
                "query": "Search query",
                "specialization": "Medical specialization",
                "region": "Geographic region",
            },
        },
        "generate_report": {
            "name": "Generate Report",
            "description": "Generate engagement report for an HCP or representative",
            "parameters": {
                "hcp_id": "Optional HCP ID for targeted report",
                "date_range": "Optional date range for filtering",
            },
        },
    }
    return {"tools": tool_descriptions}


# ==================== Interaction Endpoints ====================

@app.post("/api/interactions/log", response_model=Dict[str, Any])
async def log_interaction_endpoint(payload: InteractionCreate):
    """
    Log a new HCP interaction.
    
    Uses LangGraph agent to:
    - Summarize interaction notes
    - Extract key entities
    - Analyze sentiment
    - Identify action items
    """
    try:
        result = agent.log_interaction(
            hcp_id=payload.hcp_id,
            rep_id=payload.rep_id,
            raw_notes=payload.raw_notes,
            channel=payload.channel.value,
            products_discussed=payload.products_discussed,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.put("/api/interactions/{interaction_id}", response_model=Dict[str, Any])
async def edit_interaction_endpoint(
    interaction_id: str, payload: InteractionUpdate
):
    """
    Edit an existing interaction.
    
    Updates interaction record and re-analyzes if notes are changed.
    """
    try:
        updates = payload.dict(exclude_unset=True)
        result = agent.edit_interaction(
            interaction_id=interaction_id,
            updates=updates,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/interactions/{interaction_id}")
async def get_interaction(interaction_id: str):
    """Retrieve a specific interaction by ID."""
    if interaction_id not in agent.interaction_db:
        raise HTTPException(status_code=404, detail="Interaction not found")
    return agent.interaction_db[interaction_id]


@app.get("/api/interactions")
async def list_interactions(hcp_id: Optional[str] = None, limit: int = 50):
    """List all interactions, optionally filtered by HCP."""
    interactions = list(agent.interaction_db.values())
    
    if hcp_id:
        interactions = [i for i in interactions if i.get("hcp_id") == hcp_id]
    
    return {
        "total": len(interactions),
        "interactions": interactions[:limit],
    }


# ==================== Follow-up Endpoints ====================

@app.post("/api/follow-ups/schedule", response_model=Dict[str, Any])
async def schedule_followup_endpoint(payload: ScheduleFollowUp):
    """Schedule a follow-up interaction with an HCP."""
    try:
        result = agent.schedule_follow_up(
            hcp_id=payload.hcp_id,
            scheduled_date=payload.scheduled_date.isoformat(),
            follow_up_type=payload.follow_up_type,
            notes=payload.notes,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ==================== HCP Search Endpoints ====================

@app.post("/api/hcps/search", response_model=Dict[str, Any])
async def search_hcps_endpoint(payload: HCPSearchQuery):
    """Search for Healthcare Professionals."""
    try:
        result = agent.search_hcps(
            query=payload.name or "",
            specialization=payload.specialization,
            region=payload.region,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ==================== Report Endpoints ====================

@app.post("/api/reports/engagement", response_model=Dict[str, Any])
async def generate_engagement_report(hcp_id: Optional[str] = None):
    """Generate an engagement report."""
    try:
        result = agent.generate_report(hcp_id=hcp_id)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ==================== WebSocket for Real-time Chat ====================

@app.websocket("/api/ws/chat")
async def websocket_chat_endpoint(websocket: WebSocket):
    """WebSocket endpoint for conversational chat interface."""
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            message_data = json.loads(data)
            
            # Process through agent
            state = {
                "user_input": message_data.get("message", ""),
                "messages": message_data.get("history", []),
                "hcp_id": message_data.get("hcp_id"),
                "rep_id": message_data.get("rep_id"),
                "raw_notes": message_data.get("notes"),
                "channel": message_data.get("channel", "in-person"),
            }
            
            # Run workflow
            result = await agent.process_interaction(state)
            
            # Send response back
            await websocket.send_json({
                "type": "response",
                "ai_response": result.get("ai_response"),
                "tool_result": result.get("tool_result"),
            })
    except Exception as e:
        await websocket.send_json({
            "type": "error",
            "error": str(e),
        })
    finally:
        await websocket.close()


# ==================== Configuration Endpoints ====================

@app.get("/api/config")
async def get_config():
    """Get client configuration."""
    return {
        "api_version": "1.0.0",
        "features": {
            "llm_enabled": GROQ_API_KEY != "",
            "chat_interface": True,
            "form_interface": True,
        },
        "models": {
            "primary": "gemma2-9b-it",
            "alternative": "llama-3.3-70b-versatile",
        },
    }
    - TODO: optionally re-run LLM summarization when notes change
    """
    rec = DB.get(interaction_id)
    if not rec:
        raise HTTPException(status_code=404, detail="Interaction not found")
    updated = payload.dict(exclude_unset=True)
    rec.update(updated)
    DB[interaction_id] = rec
    return rec

# Additional endpoints for listing/searching would be added in the full implementation
