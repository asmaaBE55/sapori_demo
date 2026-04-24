"""Backend API tests for Sapore & Sapori restaurant MVP."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/") or "https://vezia-restaurant.preview.emergentagent.com"
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "Sapore" in data.get("message", "")


# ---------- Menu ----------
class TestMenu:
    def test_menu_structure(self, client):
        r = client.get(f"{API}/menu")
        assert r.status_code == 200
        data = r.json()
        for key in ("pizze", "piatti_del_giorno", "dolci"):
            assert key in data
            assert isinstance(data[key], list) and len(data[key]) > 0
            for item in data[key]:
                assert "name" in item and "desc" in item


# ---------- Reviews ----------
class TestReviews:
    def test_reviews(self, client):
        r = client.get(f"{API}/reviews")
        assert r.status_code == 200
        data = r.json()
        assert data.get("rating") == 4.8
        assert isinstance(data.get("reviews"), list) and len(data["reviews"]) >= 3
        for rv in data["reviews"]:
            assert "author" in rv and "text" in rv and "rating" in rv


# ---------- Reservations ----------
class TestReservations:
    valid_payload = {
        "name": "TEST_Mario Rossi",
        "phone": "+41791234567",
        "email": "mario@test.com",
        "date": "2026-02-14",
        "time": "20:00",
        "guests": 4,
        "occasion": "anniversario",
        "dietary": ["vegetariano"],
        "notes": "Tavolo tranquillo per favore",
    }

    def test_create_reservation_success(self, client):
        r = client.post(f"{API}/reservations", json=self.valid_payload, timeout=60)
        assert r.status_code == 200, f"body={r.text}"
        data = r.json()
        # Required fields
        for key in ("id", "welcome_message", "suggested_menu", "special_note", "whatsapp_url"):
            assert key in data, f"missing {key}"
        assert isinstance(data["id"], str) and len(data["id"]) > 0
        sm = data["suggested_menu"]
        assert "antipasto" in sm and "main" in sm and "dessert" in sm
        assert all(isinstance(sm[k], str) and sm[k] for k in ("antipasto", "main", "dessert"))
        # Italian-ish content sanity
        assert len(data["welcome_message"]) > 5
        # WhatsApp URL
        assert "wa.me/41783204929" in data["whatsapp_url"]
        # Response echoes inputs
        assert data["name"] == self.valid_payload["name"]
        assert data["guests"] == self.valid_payload["guests"]
        # Store id for persistence check
        pytest.shared_reservation_id = data["id"]

    def test_reservation_persists_in_list(self, client):
        r = client.get(f"{API}/reservations")
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        ids = [it.get("id") for it in items]
        assert getattr(pytest, "shared_reservation_id", None) in ids
        # Ensure _id not leaked
        for it in items:
            assert "_id" not in it

    def test_invalid_date_format_returns_400(self, client):
        bad = dict(self.valid_payload)
        bad["date"] = "14-02-2026"  # wrong format
        r = client.post(f"{API}/reservations", json=bad, timeout=30)
        assert r.status_code == 400

    def test_invalid_time_format_returns_400(self, client):
        bad = dict(self.valid_payload)
        bad["time"] = "8pm"
        r = client.post(f"{API}/reservations", json=bad, timeout=30)
        assert r.status_code == 400

    def test_missing_required_fields_returns_422(self, client):
        r = client.post(f"{API}/reservations", json={"name": "x"}, timeout=30)
        assert r.status_code == 422

    def test_guests_out_of_range_returns_422(self, client):
        bad = dict(self.valid_payload)
        bad["guests"] = 0
        r = client.post(f"{API}/reservations", json=bad, timeout=30)
        assert r.status_code == 422


# ---------- Contact ----------
class TestContact:
    def test_create_contact(self, client):
        payload = {
            "name": "TEST_Contact",
            "email": "contact@test.com",
            "message": "Ciao, vorrei informazioni sul menu.",
        }
        r = client.post(f"{API}/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data.get("ok") is True
        assert "id" in data

    def test_contact_missing_fields_returns_422(self, client):
        r = client.post(f"{API}/contact", json={"name": "x"})
        assert r.status_code == 422
