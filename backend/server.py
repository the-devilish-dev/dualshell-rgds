from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="DualShell Simulator API", version="1.0.0")
api_router = APIRouter(prefix="/api")


# ============================================================
# MODELS
# ============================================================

def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class SessionState(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = "Untitled Session"
    mode: str = "android"  # android | linux | game | focus
    orientation: str = "vertical"  # vertical | book
    lid_state: str = "open"  # open | closed
    focused_screen: Optional[str] = None  # A | B | None
    focus_active_screen: str = "B"  # which screen is active in Focus Mode
    selected_game_id: Optional[str] = None
    selected_app_id: Optional[str] = None
    terminal_a_history: List[str] = Field(default_factory=list)
    terminal_b_history: List[str] = Field(default_factory=list)
    notes: str = ""
    created_at: str = Field(default_factory=now_iso)
    updated_at: str = Field(default_factory=now_iso)


class SessionCreate(BaseModel):
    name: Optional[str] = None
    mode: Optional[str] = None
    orientation: Optional[str] = None
    lid_state: Optional[str] = None
    focused_screen: Optional[str] = None
    focus_active_screen: Optional[str] = None
    selected_game_id: Optional[str] = None
    selected_app_id: Optional[str] = None
    terminal_a_history: Optional[List[str]] = None
    terminal_b_history: Optional[List[str]] = None
    notes: Optional[str] = None


class AppItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    icon: str  # emoji or symbol
    category: str
    color: str  # hex tint for the tile
    description: str = ""


class GameItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    system: str
    year: int
    players: str
    developer: str
    description: str
    artwork: str  # URL or gradient spec
    badge_color: str
    play_count: int = 0


class Preferences(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = "singleton"
    default_orientation: str = "vertical"
    default_mode: str = "android"
    keyboard_enabled: bool = True
    aero_intensity: int = 80  # 0-100 glass blur intensity
    updated_at: str = Field(default_factory=now_iso)


class PreferencesUpdate(BaseModel):
    default_orientation: Optional[str] = None
    default_mode: Optional[str] = None
    keyboard_enabled: Optional[bool] = None
    aero_intensity: Optional[int] = None


# ============================================================
# SEED DATA
# ============================================================

SEED_APPS = [
    {"id": "app-aero", "name": "Aero Notes", "icon": "✏️", "category": "Productivity", "color": "#5fa8d3", "description": "Glassmorphic note-taking with cross-screen sync."},
    {"id": "app-glass", "name": "Glass Browser", "icon": "🌐", "category": "Internet", "color": "#7ec4ef", "description": "Frosted web browser tuned for dual-display."},
    {"id": "app-aurora", "name": "Aurora Player", "icon": "🎵", "category": "Media", "color": "#9d7ce8", "description": "Audio player with spectrum on Screen A."},
    {"id": "app-mailman", "name": "Mail", "icon": "✉️", "category": "Communication", "color": "#4a90d9", "description": "Hinge-aware mail client. Compose on B, preview on A."},
    {"id": "app-camera", "name": "Camera", "icon": "📷", "category": "Media", "color": "#3a7bbf", "description": "Viewfinder on A, controls on B."},
    {"id": "app-store", "name": "Devilish Store", "icon": "🛍️", "category": "System", "color": "#c25e7b", "description": "App catalog tuned for RG DS."},
    {"id": "app-files", "name": "Files", "icon": "📁", "category": "System", "color": "#ddaa55", "description": "Dual-pane file manager. Drag between screens."},
    {"id": "app-settings", "name": "Settings", "icon": "⚙️", "category": "System", "color": "#8ca0b3", "description": "DualShell preferences."},
    {"id": "app-clock", "name": "Clock", "icon": "⏰", "category": "Tools", "color": "#5fa8d3", "description": "World clock + timers on Screen A."},
    {"id": "app-calc", "name": "Calculator", "icon": "🧮", "category": "Tools", "color": "#6c757d", "description": "Scientific calc with paper-tape on A."},
    {"id": "app-paint", "name": "Paint", "icon": "🎨", "category": "Creative", "color": "#e85d75", "description": "Stylus-friendly painting across both screens."},
    {"id": "app-chat", "name": "Chat", "icon": "💬", "category": "Communication", "color": "#5fb86a", "description": "Conversation list on A, thread on B."},
]

SEED_GAMES = [
    {
        "id": "g-mario",
        "title": "Super Mario 64 DS",
        "system": "Nintendo DS",
        "year": 2004,
        "players": "1",
        "developer": "Nintendo EAD",
        "description": "Iconic 3D platformer reimagined for dual-screen handhelds.",
        "artwork": "linear-gradient(135deg,#ff4d4d 0%,#ffa500 50%,#ffd700 100%)",
        "badge_color": "#cc0000",
        "play_count": 42,
    },
    {
        "id": "g-zelda",
        "title": "The Legend of Zelda: Phantom Hourglass",
        "system": "Nintendo DS",
        "year": 2007,
        "players": "1",
        "developer": "Nintendo EAD",
        "description": "Sail the Great Sea with stylus-driven combat.",
        "artwork": "linear-gradient(135deg,#1e5fa8 0%,#3aa1ff 50%,#9be3ff 100%)",
        "badge_color": "#1e5fa8",
        "play_count": 18,
    },
    {
        "id": "g-castle",
        "title": "Castlevania: Dawn of Sorrow",
        "system": "Nintendo DS",
        "year": 2005,
        "players": "1",
        "developer": "Konami",
        "description": "Soma Cruz returns. Map on top, action on bottom.",
        "artwork": "linear-gradient(135deg,#1a0033 0%,#4a0066 50%,#990033 100%)",
        "badge_color": "#4a0066",
        "play_count": 7,
    },
    {
        "id": "g-pokemon",
        "title": "Pokémon HeartGold",
        "system": "Nintendo DS",
        "year": 2009,
        "players": "1-4",
        "developer": "Game Freak",
        "description": "Johto adventure with PokeWalker support.",
        "artwork": "linear-gradient(135deg,#ffd700 0%,#ff8c00 50%,#cc3300 100%)",
        "badge_color": "#cc3300",
        "play_count": 55,
    },
    {
        "id": "g-metroid",
        "title": "Metroid Prime: Hunters",
        "system": "Nintendo DS",
        "year": 2006,
        "players": "1-4",
        "developer": "Nintendo Software Technology",
        "description": "First-person bounty hunter combat.",
        "artwork": "linear-gradient(135deg,#0a1428 0%,#ff6600 50%,#ffcc00 100%)",
        "badge_color": "#ff6600",
        "play_count": 12,
    },
    {
        "id": "g-advance",
        "title": "Advance Wars: Days of Ruin",
        "system": "Nintendo DS",
        "year": 2008,
        "players": "1-4",
        "developer": "Intelligent Systems",
        "description": "Turn-based strategy with overworld on A.",
        "artwork": "linear-gradient(135deg,#3a5a3a 0%,#7a9a4a 50%,#d4b96a 100%)",
        "badge_color": "#3a5a3a",
        "play_count": 3,
    },
    {
        "id": "g-ff",
        "title": "Final Fantasy IV",
        "system": "Nintendo DS",
        "year": 2008,
        "players": "1",
        "developer": "Square Enix",
        "description": "3D remake of the SNES classic with full voice.",
        "artwork": "linear-gradient(135deg,#2a1a4a 0%,#6a3a8a 50%,#c8a8ff 100%)",
        "badge_color": "#6a3a8a",
        "play_count": 28,
    },
    {
        "id": "g-mariokart",
        "title": "Mario Kart DS",
        "system": "Nintendo DS",
        "year": 2005,
        "players": "1-8",
        "developer": "Nintendo EAD",
        "description": "Map on A, race on B. WiFi multiplayer.",
        "artwork": "linear-gradient(135deg,#e6332a 0%,#ffd700 50%,#3aa1ff 100%)",
        "badge_color": "#e6332a",
        "play_count": 67,
    },
]


async def ensure_seed_data():
    apps_count = await db.apps.count_documents({})
    if apps_count == 0:
        await db.apps.insert_many([dict(a) for a in SEED_APPS])
        logger.info("Seeded %d apps", len(SEED_APPS))
    games_count = await db.games.count_documents({})
    if games_count == 0:
        await db.games.insert_many([dict(g) for g in SEED_GAMES])
        logger.info("Seeded %d games", len(SEED_GAMES))
    prefs = await db.preferences.find_one({"id": "singleton"})
    if not prefs:
        await db.preferences.insert_one(Preferences().model_dump())
        logger.info("Seeded default preferences")


def strip_mongo(doc: Dict[str, Any]) -> Dict[str, Any]:
    if doc and "_id" in doc:
        doc.pop("_id", None)
    return doc


# ============================================================
# ROUTES
# ============================================================

@api_router.get("/")
async def root():
    return {"service": "DualShell Simulator API", "status": "ok"}


@api_router.get("/apps", response_model=List[AppItem])
async def list_apps():
    docs = await db.apps.find({}, {"_id": 0}).to_list(500)
    return docs


@api_router.get("/games", response_model=List[GameItem])
async def list_games():
    docs = await db.games.find({}, {"_id": 0}).to_list(500)
    return docs


@api_router.get("/preferences", response_model=Preferences)
async def get_preferences():
    doc = await db.preferences.find_one({"id": "singleton"}, {"_id": 0})
    if not doc:
        prefs = Preferences()
        await db.preferences.insert_one(prefs.model_dump())
        return prefs
    return doc


@api_router.post("/preferences", response_model=Preferences)
async def update_preferences(update: PreferencesUpdate):
    doc = await db.preferences.find_one({"id": "singleton"}, {"_id": 0})
    if not doc:
        doc = Preferences().model_dump()
    payload = update.model_dump(exclude_none=True)
    payload["updated_at"] = now_iso()
    doc.update(payload)
    await db.preferences.update_one({"id": "singleton"}, {"$set": doc}, upsert=True)
    return doc


@api_router.post("/sessions", response_model=SessionState)
async def create_session(body: SessionCreate):
    s = SessionState()
    update = body.model_dump(exclude_none=True)
    for k, v in update.items():
        setattr(s, k, v)
    s.updated_at = now_iso()
    await db.sessions.insert_one(s.model_dump())
    return s


@api_router.get("/sessions", response_model=List[SessionState])
async def list_sessions():
    docs = await db.sessions.find({}, {"_id": 0}).sort("updated_at", -1).to_list(200)
    return docs


@api_router.get("/sessions/{session_id}", response_model=SessionState)
async def get_session(session_id: str):
    doc = await db.sessions.find_one({"id": session_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Session not found")
    return doc


@api_router.put("/sessions/{session_id}", response_model=SessionState)
async def update_session(session_id: str, body: SessionCreate):
    doc = await db.sessions.find_one({"id": session_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Session not found")
    update = body.model_dump(exclude_none=True)
    update["updated_at"] = now_iso()
    doc.update(update)
    await db.sessions.update_one({"id": session_id}, {"$set": doc})
    return doc


@api_router.delete("/sessions/{session_id}")
async def delete_session(session_id: str):
    res = await db.sessions.delete_one({"id": session_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def on_startup():
    await ensure_seed_data()
    logger.info("DualShell Simulator API ready")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
