"""LangGraph agent for managing HCP interactions with AI-powered tools."""

import json
from typing import Dict, Any, List, Optional
from datetime import datetime
from langgraph.graph import StateGraph, START, END
from langchain_core.messages import HumanMessage, AIMessage
from groq import Groq
import re

from config import GROQ_API_KEY, GROQ_MODEL


class HCPInteractionAgent:
    """AI Agent for managing HCP interactions using LangGraph and Groq LLM."""

    def __init__(self):
        """Initialize the agent with Groq client and tool registry."""
        self.client = Groq(api_key=GROQ_API_KEY)
        self.model = GROQ_MODEL
        self.interaction_db = {}  # In-memory store for demo
        self.hcp_db = {}  # HCP database
        self.tools = self._register_tools()
        self.workflow = self._build_workflow()

    def _register_tools(self) -> Dict[str, callable]:
        """Register all available tools for the agent."""
        return {
            "log_interaction": self.log_interaction,
            "edit_interaction": self.edit_interaction,
            "schedule_follow_up": self.schedule_follow_up,
            "search_hcps": self.search_hcps,
            "generate_report": self.generate_report,
        }

    def _build_workflow(self) -> StateGraph:
        """Build LangGraph workflow for interaction management."""
        
        def process_message(state: Dict[str, Any]) -> Dict[str, Any]:
            """Process incoming messages and decide which tool to use."""
            user_input = state.get("user_input", "")
            conversation_history = state.get("messages", [])
            
            # Build context for LLM
            system_prompt = """You are an AI assistant for managing HCP (Healthcare Professional) interactions 
            in a CRM system. You have access to the following tools:
            1. log_interaction - Log a new interaction with an HCP
            2. edit_interaction - Edit an existing interaction
            3. schedule_follow_up - Schedule a follow-up with an HCP
            4. search_hcps - Search for HCPs in the database
            5. generate_report - Generate a report from interactions
            
            Analyze the user's request and determine which tool(s) to use. Respond with JSON containing:
            {
                "tool_name": "tool_name",
                "parameters": {...},
                "reasoning": "why this tool"
            }
            """
            
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[
                        {"role": "system", "content": system_prompt},
                        {"role": "user", "content": user_input},
                    ],
                    temperature=0.7,
                    max_tokens=1024,
                )
                
                ai_response = response.choices[0].message.content
                state["ai_response"] = ai_response
                state["messages"].append(
                    {"role": "assistant", "content": ai_response}
                )
                
            except Exception as e:
                state["error"] = str(e)
                state["ai_response"] = f"Error processing request: {str(e)}"
            
            return state

        def execute_tool(state: Dict[str, Any]) -> Dict[str, Any]:
            """Execute the selected tool based on AI decision."""
            ai_response = state.get("ai_response", "")
            
            try:
                # Parse tool decision from AI response
                if "log_interaction" in ai_response.lower():
                    result = self.log_interaction(
                        hcp_id=state.get("hcp_id"),
                        rep_id=state.get("rep_id"),
                        raw_notes=state.get("raw_notes"),
                        channel=state.get("channel", "in-person"),
                    )
                    state["tool_result"] = result
                elif "edit_interaction" in ai_response.lower():
                    result = self.edit_interaction(
                        interaction_id=state.get("interaction_id"),
                        updates=state.get("updates", {}),
                    )
                    state["tool_result"] = result
                elif "schedule_follow_up" in ai_response.lower():
                    result = self.schedule_follow_up(
                        hcp_id=state.get("hcp_id"),
                        scheduled_date=state.get("scheduled_date"),
                    )
                    state["tool_result"] = result
                elif "search_hcps" in ai_response.lower():
                    result = self.search_hcps(
                        query=state.get("search_query", "")
                    )
                    state["tool_result"] = result
                elif "generate_report" in ai_response.lower():
                    result = self.generate_report(
                        hcp_id=state.get("hcp_id"),
                        date_range=state.get("date_range"),
                    )
                    state["tool_result"] = result
                else:
                    state["tool_result"] = {"status": "no_tool_selected"}
                    
            except Exception as e:
                state["tool_error"] = str(e)
                state["tool_result"] = {"status": "error", "error": str(e)}
            
            return state

        # Build the state graph
        workflow = StateGraph(dict)
        workflow.add_node("process_message", process_message)
        workflow.add_node("execute_tool", execute_tool)
        
        workflow.add_edge(START, "process_message")
        workflow.add_edge("process_message", "execute_tool")
        workflow.add_edge("execute_tool", END)
        
        return workflow.compile()

    def log_interaction(
        self,
        hcp_id: str,
        rep_id: str,
        raw_notes: str,
        channel: str = "in-person",
        products_discussed: Optional[List[str]] = None,
    ) -> Dict[str, Any]:
        """
        Tool 1: Log a new HCP interaction.
        
        Uses LLM to:
        - Summarize the raw notes
        - Extract key entities (products, dosages, next steps)
        - Analyze sentiment
        """
        interaction_id = f"INT_{len(self.interaction_db) + 1}"
        
        # Use Groq to summarize and extract entities
        summary_prompt = f"""Analyze this HCP interaction and provide:
        1. A concise summary (2-3 sentences)
        2. Key entities (products, dosages, medical conditions mentioned)
        3. Sentiment (positive/neutral/negative)
        4. Action items
        
        Raw notes: {raw_notes}
        
        Respond in JSON format with keys: summary, entities, sentiment, action_items
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": summary_prompt}],
                temperature=0.5,
                max_tokens=512,
            )
            
            analysis = response.choices[0].message.content
            # Parse the analysis
            parsed = self._parse_json_response(analysis)
            
        except Exception as e:
            parsed = {
                "summary": raw_notes[:100],
                "entities": [],
                "sentiment": "neutral",
                "action_items": [],
                "error": str(e),
            }
        
        # Store interaction
        interaction_record = {
            "id": interaction_id,
            "hcp_id": hcp_id,
            "rep_id": rep_id,
            "raw_notes": raw_notes,
            "channel": channel,
            "products_discussed": products_discussed or [],
            "summarized_notes": parsed.get("summary", raw_notes),
            "extracted_entities": parsed.get("entities", []),
            "sentiment": parsed.get("sentiment", "neutral"),
            "action_items": parsed.get("action_items", []),
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
        }
        
        self.interaction_db[interaction_id] = interaction_record
        
        return {
            "status": "success",
            "tool": "log_interaction",
            "interaction_id": interaction_id,
            "summary": parsed.get("summary"),
            "entities": parsed.get("entities"),
            "sentiment": parsed.get("sentiment"),
        }

    def edit_interaction(
        self,
        interaction_id: str,
        updates: Dict[str, Any],
    ) -> Dict[str, Any]:
        """
        Tool 2: Edit an existing interaction record.
        
        Allows modification of:
        - Raw notes
        - Products discussed
        - Follow-up information
        """
        if interaction_id not in self.interaction_db:
            return {
                "status": "error",
                "tool": "edit_interaction",
                "error": f"Interaction {interaction_id} not found",
            }
        
        interaction = self.interaction_db[interaction_id]
        
        # Update fields
        for key, value in updates.items():
            if key in interaction:
                interaction[key] = value
        
        interaction["updated_at"] = datetime.utcnow().isoformat()
        
        # Re-analyze if notes were changed
        if "raw_notes" in updates:
            summary_prompt = f"""Provide a brief summary and key entities for: {updates['raw_notes']}
            Respond in JSON with keys: summary, entities, sentiment"""
            
            try:
                response = self.client.chat.completions.create(
                    model=self.model,
                    messages=[{"role": "user", "content": summary_prompt}],
                    temperature=0.5,
                    max_tokens=256,
                )
                parsed = self._parse_json_response(
                    response.choices[0].message.content
                )
                interaction["summarized_notes"] = parsed.get("summary")
                interaction["extracted_entities"] = parsed.get("entities", [])
            except Exception as e:
                pass  # Keep existing analysis on error
        
        return {
            "status": "success",
            "tool": "edit_interaction",
            "interaction_id": interaction_id,
            "updated_fields": list(updates.keys()),
        }

    def schedule_follow_up(
        self,
        hcp_id: str,
        scheduled_date: str,
        follow_up_type: str = "reminder",
        notes: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Tool 3: Schedule a follow-up interaction with an HCP.
        
        Creates a follow-up task with:
        - Scheduled date
        - Type (reminder, call, email, meeting)
        - Associated notes
        """
        followup_id = f"FU_{hcp_id}_{len(self.interaction_db)}"
        
        followup_record = {
            "id": followup_id,
            "hcp_id": hcp_id,
            "scheduled_date": scheduled_date,
            "follow_up_type": follow_up_type,
            "notes": notes,
            "status": "scheduled",
            "created_at": datetime.utcnow().isoformat(),
        }
        
        self.interaction_db[followup_id] = followup_record
        
        return {
            "status": "success",
            "tool": "schedule_follow_up",
            "followup_id": followup_id,
            "hcp_id": hcp_id,
            "scheduled_date": scheduled_date,
            "type": follow_up_type,
        }

    def search_hcps(
        self,
        query: str = "",
        specialization: Optional[str] = None,
        region: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Tool 4: Search for HCPs in the database.
        
        Supports searching by:
        - Name (text search)
        - Specialization
        - Region
        """
        # Demo: return mock HCP data
        mock_hcps = [
            {
                "id": "HCP001",
                "name": "Dr. Sarah Anderson",
                "specialization": "Cardiology",
                "region": "North America",
                "hospital": "Mayo Clinic",
                "total_interactions": 5,
            },
            {
                "id": "HCP002",
                "name": "Dr. James Martinez",
                "specialization": "Oncology",
                "region": "Europe",
                "hospital": "Oxford University Hospital",
                "total_interactions": 3,
            },
            {
                "id": "HCP003",
                "name": "Dr. Lisa Chen",
                "specialization": "Rheumatology",
                "region": "Asia-Pacific",
                "hospital": "Singapore General Hospital",
                "total_interactions": 2,
            },
        ]
        
        results = mock_hcps
        if query:
            results = [h for h in results if query.lower() in h["name"].lower()]
        if specialization:
            results = [
                h for h in results
                if specialization.lower() in h["specialization"].lower()
            ]
        if region:
            results = [h for h in results if h["region"] == region]
        
        return {
            "status": "success",
            "tool": "search_hcps",
            "total_results": len(results),
            "hcps": results,
        }

    def generate_report(
        self,
        hcp_id: Optional[str] = None,
        date_range: Optional[Dict[str, str]] = None,
    ) -> Dict[str, Any]:
        """
        Tool 5: Generate a report from interactions.
        
        Report includes:
        - Interaction count and summary
        - Key products and topics
        - Engagement metrics
        - Recommendations for next steps
        """
        # Filter interactions by HCP and date range if specified
        relevant_interactions = [
            i for i in self.interaction_db.values()
            if i.get("hcp_id") == hcp_id or not hcp_id
        ]
        
        if not relevant_interactions:
            return {
                "status": "success",
                "tool": "generate_report",
                "message": "No interactions found for the specified criteria",
                "interaction_count": 0,
            }
        
        # Generate report statistics
        total_interactions = len(relevant_interactions)
        sentiments = [
            i.get("sentiment") for i in relevant_interactions
        ]
        all_entities = []
        for i in relevant_interactions:
            all_entities.extend(i.get("extracted_entities", []))
        
        # Use LLM to generate recommendations
        report_prompt = f"""Generate a brief engagement report based on:
        - Total interactions: {total_interactions}
        - Sentiment breakdown: {sentiments}
        - Key topics: {all_entities[:5]}
        
        Provide: summary, engagement_level, recommendations
        Respond in JSON format."""
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[{"role": "user", "content": report_prompt}],
                temperature=0.5,
                max_tokens=512,
            )
            parsed = self._parse_json_response(
                response.choices[0].message.content
            )
        except Exception:
            parsed = {
                "summary": f"Report for {total_interactions} interactions",
                "engagement_level": "moderate",
                "recommendations": ["Schedule follow-up"],
            }
        
        return {
            "status": "success",
            "tool": "generate_report",
            "hcp_id": hcp_id,
            "interaction_count": total_interactions,
            "report": parsed,
        }

    def _parse_json_response(self, response: str) -> Dict[str, Any]:
        """Parse JSON from LLM response, handling markdown formatting."""
        try:
            # Try to extract JSON from markdown code blocks
            if "```json" in response:
                start = response.find("```json") + 7
                end = response.find("```", start)
                json_str = response[start:end]
            elif "```" in response:
                start = response.find("```") + 3
                end = response.find("```", start)
                json_str = response[start:end]
            else:
                json_str = response
            
            # Clean up
            json_str = json_str.strip()
            return json.loads(json_str)
        except (json.JSONDecodeError, ValueError):
            # Return empty dict if parsing fails
            return {}

    async def process_interaction(
        self, state: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Process an interaction through the LangGraph workflow."""
        result = self.workflow.invoke(state)
        return result
