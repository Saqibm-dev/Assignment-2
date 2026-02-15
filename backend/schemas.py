"""Pydantic models/schemas for request/response validation."""

from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum


class InteractionChannel(str, Enum):
    """Channel of interaction with HCP."""
    IN_PERSON = "in-person"
    PHONE_CALL = "phone_call"
    EMAIL = "email"
    VIDEO_CALL = "video_call"
    OTHER = "other"


class HCPBaseInfo(BaseModel):
    """Basic HCP information."""
    first_name: str = Field(..., description="HCP first name")
    last_name: str = Field(..., description="HCP last name")
    specialization: Optional[str] = Field(None, description="Medical specialization")
    hospital_clinic: Optional[str] = Field(None, description="Associated hospital/clinic")
    region: Optional[str] = Field(None, description="Geographic region")


class InteractionCreate(BaseModel):
    """Model for creating a new interaction."""
    hcp_id: str = Field(..., description="HCP unique identifier")
    rep_id: str = Field(..., description="Field representative id")
    channel: InteractionChannel = Field(
        InteractionChannel.IN_PERSON, 
        description="Mode of interaction"
    )
    raw_notes: str = Field(..., description="Raw notes from the interaction")
    products_discussed: Optional[List[str]] = Field(
        None, description="Products discussed"
    )
    follow_up_required: Optional[bool] = Field(None, description="Follow-up needed?")
    next_follow_up_date: Optional[datetime] = Field(None, description="Date of next follow-up")


class InteractionUpdate(BaseModel):
    """Model for updating an interaction."""
    raw_notes: Optional[str] = None
    channel: Optional[InteractionChannel] = None
    products_discussed: Optional[List[str]] = None
    follow_up_required: Optional[bool] = None
    next_follow_up_date: Optional[datetime] = None


class InteractionResponse(InteractionCreate):
    """Response model for interactions."""
    id: str = Field(..., description="Unique interaction ID")
    rep_id: str
    hcp_id: str
    created_at: datetime
    updated_at: datetime
    summarized_notes: Optional[str] = Field(None, description="AI-summarized notes")
    extracted_entities: Optional[Dict[str, Any]] = Field(
        None, description="Extracted entities (products, dosages, etc.)"
    )
    sentiment: Optional[str] = Field(None, description="Sentiment of interaction")

    class Config:
        from_attributes = True


class ScheduleFollowUp(BaseModel):
    """Model for scheduling follow-up interaction."""
    interaction_id: str = Field(..., description="Interaction to follow up on")
    hcp_id: str = Field(...)
    scheduled_date: datetime = Field(..., description="Scheduled follow-up date")
    follow_up_type: str = Field(
        default="reminder", description="reminder, call, email, meeting"
    )
    notes: Optional[str] = Field(None, description="Notes for follow-up")


class HCPSearchQuery(BaseModel):
    """Model for searching HCPs."""
    name: Optional[str] = None
    specialization: Optional[str] = None
    region: Optional[str] = None
    hospital: Optional[str] = None


class ToolResponse(BaseModel):
    """Generic response from a tool execution."""
    success: bool
    tool_name: str
    result: Dict[str, Any]
    error: Optional[str] = None
