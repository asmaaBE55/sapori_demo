from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import json
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

app = FastAPI(title="Sapore & Sapori API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class ReservationCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    phone: str = Field(..., min_length=5, max_length=30)
    email: Optional[str] = Field(default=None, max_length=120)
    date: str  # ISO date YYYY-MM-DD
    time: str  # HH:MM
    guests: int = Field(..., ge=1, le=30)
    occasion: Optional[str] = Field(default=None, max_length=50)
    dietary: Optional[List[str]] = Field(default_factory=list)
    notes: Optional[str] = Field(default=None, max_length=500)


class Suggestion(BaseModel):
    antipasto: str
    main: str
    dessert: str


class ReservationResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    phone: str
    email: Optional[str] = None
    date: str
    time: str
    guests: int
    occasion: Optional[str] = None
    dietary: List[str] = []
    notes: Optional[str] = None
    welcome_message: str
    suggested_menu: Suggestion
    special_note: str
    whatsapp_url: str
    created_at: str


class ContactCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    email: str = Field(..., max_length=120)
    message: str = Field(..., min_length=5, max_length=1000)


# ---------- Static menu (used for AI context) ----------
MENU_DATA = {
    "pizze": [
        {"name": "Margherita D.O.P.", "desc": "Pomodoro San Marzano, mozzarella fior di latte, basilico fresco"},
        {"name": "Tartufo & Burrata", "desc": "Crema di tartufo nero, burrata pugliese, scaglie di parmigiano"},
        {"name": "Diavola del Ticino", "desc": "Salame piccante calabrese, 'nduja, mozzarella, peperoncino"},
        {"name": "Quattro Formaggi", "desc": "Gorgonzola, taleggio, parmigiano, mozzarella, miele di castagno"},
        {"name": "Vegetariana del Mercato", "desc": "Zucchine grigliate, melanzane, pomodorini, rucola, pecorino"},
    ],
    "piatti_del_giorno": [
        {"name": "Risotto ai Gamberi & Zafferano", "desc": "Riso Carnaroli, gamberi crudi, zafferano, aneto fresco"},
        {"name": "Filetto di Branzino in Salsa al Limone", "desc": "Branzino del lago, patate schiacciate, spinaci saltati"},
        {"name": "Tagliatelle al Ragù di Cinghiale", "desc": "Pasta fresca all'uovo, ragù di cinghiale ticinese, timo"},
        {"name": "Ossobuco alla Milanese", "desc": "Ossobuco brasato, risotto allo zafferano, gremolata"},
        {"name": "Vitello Tonnato", "desc": "Vitello rosato, salsa al tonno, capperi, crostini"},
    ],
    "dolci": [
        {"name": "Tiramisù della Casa", "desc": "Mascarpone, savoiardi, caffè espresso, cacao amaro"},
        {"name": "Panna Cotta ai Frutti di Bosco", "desc": "Panna cotta vaniglia, coulis di frutti di bosco"},
        {"name": "Cannolo Siciliano", "desc": "Cialda croccante, ricotta di pecora, pistacchio di Bronte"},
        {"name": "Torta Caprese al Cioccolato", "desc": "Cioccolato fondente, mandorle, gelato al fiordilatte"},
    ],
}


# ---------- AI Suggestion ----------
async def generate_ai_suggestion(res: ReservationCreate) -> dict:
    """Call LLM to craft a personalized reservation confirmation."""
    menu_text = json.dumps(MENU_DATA, ensure_ascii=False, indent=2)
    dietary_text = ", ".join(res.dietary) if res.dietary else "nessuna"
    occasion_text = res.occasion or "non specificata"
    notes_text = res.notes or "nessuna"

    system_msg = (
        "Sei il Maître del ristorante 'Sapore & Sapori' di Vezia (Ticino, Svizzera). "
        "Rispondi SEMPRE in italiano, con tono caloroso, elegante e professionale. "
        "Suggerisci un abbinamento di menu scegliendo UNICAMENTE piatti dal menu fornito, "
        "rispettando eventuali restrizioni alimentari. "
        "Rispondi SEMPRE e SOLO con un oggetto JSON valido, senza testo prima o dopo, "
        "senza markdown fences. Formato esatto:\n"
        '{"welcome_message": "...", "suggested_menu": {"antipasto": "...", "main": "...", "dessert": "..."}, "special_note": "..."}'
    )

    user_msg = (
        f"Prenotazione per {res.guests} persone il {res.date} alle {res.time}.\n"
        f"Nome cliente: {res.name}.\n"
        f"Occasione: {occasion_text}.\n"
        f"Restrizioni alimentari: {dietary_text}.\n"
        f"Note: {notes_text}.\n\n"
        f"Menu disponibile:\n{menu_text}\n\n"
        "Genera:\n"
        "1) welcome_message: max 40 parole, personale e calorosa, menzionando il nome.\n"
        "2) suggested_menu: un antipasto (scegli dai 'pizze' come entrata OPPURE proponi un antipasto classico della casa), un piatto principale (da 'piatti_del_giorno' o 'pizze'), un dolce (da 'dolci').\n"
        "3) special_note: max 30 parole, un dettaglio speciale legato all'occasione o all'orario."
    )

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=f"reservation-{uuid.uuid4()}",
            system_message=system_msg,
        ).with_model("openai", "gpt-4o-mini")

        response = await chat.send_message(UserMessage(text=user_msg))
        text = response.strip()
        # strip code fences if any
        if text.startswith("```"):
            text = text.strip("`")
            if text.startswith("json"):
                text = text[4:]
            text = text.strip()
        data = json.loads(text)

        sm = data.get("suggested_menu", {})
        return {
            "welcome_message": str(data.get("welcome_message", "")).strip()
                or f"Benvenuto {res.name}! Non vediamo l'ora di ospitarvi.",
            "suggested_menu": {
                "antipasto": str(sm.get("antipasto", "Tagliere di salumi e formaggi ticinesi")).strip(),
                "main": str(sm.get("main", "Tagliatelle al Ragù di Cinghiale")).strip(),
                "dessert": str(sm.get("dessert", "Tiramisù della Casa")).strip(),
            },
            "special_note": str(data.get("special_note", "")).strip()
                or "Vi aspettiamo con un calice di benvenuto.",
        }
    except Exception as e:
        logger.exception("AI suggestion failed: %s", e)
        # Fallback deterministic suggestion
        return {
            "welcome_message": f"Benvenuto {res.name}! Abbiamo prenotato il vostro tavolo con piacere.",
            "suggested_menu": {
                "antipasto": "Tagliere di salumi e formaggi ticinesi",
                "main": "Risotto ai Gamberi & Zafferano",
                "dessert": "Tiramisù della Casa",
            },
            "special_note": "Vi accoglieremo con un calice di Prosecco di benvenuto.",
        }


def build_whatsapp_url(res: ReservationCreate) -> str:
    from urllib.parse import quote
    phone = "41783204929"
    message = (
        f"Ciao Sapore & Sapori! Ho appena inviato una prenotazione:\n"
        f"Nome: {res.name}\n"
        f"Data: {res.date} alle {res.time}\n"
        f"Persone: {res.guests}\n"
        f"Occasione: {res.occasion or '-'}\n"
        f"Contatto: {res.phone}"
    )
    return f"https://wa.me/{phone}?text={quote(message)}"


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Sapore & Sapori API", "status": "ok"}


@api_router.get("/menu")
async def get_menu():
    return MENU_DATA


@api_router.post("/reservations", response_model=ReservationResponse)
async def create_reservation(payload: ReservationCreate):
    # Validate date/time format
    try:
        datetime.strptime(payload.date, "%Y-%m-%d")
        datetime.strptime(payload.time, "%H:%M")
    except ValueError:
        raise HTTPException(status_code=400, detail="Formato data o ora non valido")

    ai = await generate_ai_suggestion(payload)
    wa_url = build_whatsapp_url(payload)

    doc = {
        "id": str(uuid.uuid4()),
        **payload.model_dump(),
        "welcome_message": ai["welcome_message"],
        "suggested_menu": ai["suggested_menu"],
        "special_note": ai["special_note"],
        "whatsapp_url": wa_url,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    await db.reservations.insert_one(doc.copy())

    return ReservationResponse(**doc)


@api_router.get("/reservations", response_model=List[ReservationResponse])
async def list_reservations():
    items = await db.reservations.find({}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return [ReservationResponse(**item) for item in items]


@api_router.post("/contact")
async def create_contact(payload: ContactCreate):
    doc = {
        "id": str(uuid.uuid4()),
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.contacts.insert_one(doc.copy())
    return {"ok": True, "id": doc["id"]}


@api_router.get("/reviews")
async def get_reviews():
    """Static Google reviews data (4.8 rating from problem statement)."""
    return {
        "rating": 4.8,
        "total": 287,
        "reviews": [
            {
                "author": "Marco R.",
                "rating": 5,
                "text": "Pizza ineguagliabile e personale ospitale. L'atmosfera è gioviale, ci torneremo sicuramente!",
                "date": "2 settimane fa",
            },
            {
                "author": "Giulia B.",
                "rating": 5,
                "text": "Cucina italiana autentica nel cuore del Ticino. Il risotto ai gamberi è un capolavoro.",
                "date": "1 mese fa",
            },
            {
                "author": "Andrea S.",
                "rating": 5,
                "text": "Servizio simpatico e piatti curati nei dettagli. Ottimo per un business lunch vicino Lugano.",
                "date": "1 mese fa",
            },
            {
                "author": "Sofia L.",
                "rating": 4,
                "text": "Dolci artigianali deliziosi, tiramisù top. Location accogliente e curata.",
                "date": "3 settimane fa",
            },
        ],
    }


# Include the router in the main app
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


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
