import pytest

pytestmark = pytest.mark.write


def test_post_lead_success(site):
    """Verify that a valid lead payload succeeds and inserts into Supabase."""
    payload = {
        "nama": "QA Test Runner",
        "whatsapp": "081234567890",
        "tipe": "45",
        "rencana": "ditinggali",
        "website": "",
    }
    status, body = site.post("/api/lead", json=payload)
    assert status == 201, f"Expected 201, got {status}. Body: {body}"
    assert body.get("success") is True, f"Expected success envelope, got {body}"
    assert "data" in body, "Expected data wrapper in response"
    assert body["data"]["nama"] == "QA Test Runner"


def test_post_lead_validation_missing_fields(site):
    """Verify that missing fields trigger 400 validation error."""
    payload = {
        "nama": "",  # Too short
        "whatsapp": "081234567890",
        "tipe": "45",
        "rencana": "ditinggali",
    }
    status, body = site.post("/api/lead", json=payload)
    assert status == 400, f"Expected 400, got {status}. Body: {body}"
    assert body.get("success") is False


def test_post_lead_validation_invalid_whatsapp(site):
    """Verify that invalid phone formats fail with 400."""
    payload = {
        "nama": "QA Runner",
        "whatsapp": "abc1234567",  # Has letters
        "tipe": "60",
        "rencana": "investasi",
    }
    status, body = site.post("/api/lead", json=payload)
    assert status == 400, f"Expected 400, got {status}. Body: {body}"
    assert body.get("success") is False


def test_post_lead_honeypot_trap(site):
    """Verify honeypot returns fake 201 success but marks mock data."""
    payload = {
        "nama": "Bot Tester",
        "whatsapp": "081234567890",
        "tipe": "belum_tahu",
        "rencana": "lihat_lihat",
        "website": "http://spam-link.com",  # Honeypot filled
    }
    status, body = site.post("/api/lead", json=payload)
    assert status == 201, f"Expected 201, got {status}. Body: {body}"
    assert body.get("success") is True
    assert body["data"].get("mock") is True
