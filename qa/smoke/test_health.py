import pytest

pytestmark = pytest.mark.smoke


def test_site_health(site):
    """Verify that the home page is responsive and returns 200 OK."""
    status, body = site.get("/")
    assert status == 200, f"Expected 200, got {status}. Body: {body}"
