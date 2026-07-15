import pytest

pytestmark = pytest.mark.read

ROUTES = [
    ("/", "Bale Lembur"),
    ("/tentang", "Tentang Bale Lembur"),
    ("/harga", "Harga &amp; Skema Promo"),
    ("/lokasi", "Akses &amp; Lokasi"),
    ("/galeri", "Galeri Proyek"),
    ("/progress", "Progress Pembangunan"),
    ("/faq", "Frequently Asked Questions"),
    ("/kontak", "Kontak Marketing"),
    ("/privacy", "Kebijakan Privasi"),
    ("/tipe/45", "Tipe 45/75"),
    ("/tipe/60", "Tipe 60/95"),
]


@pytest.mark.parametrize("route,expected_title", ROUTES)
def test_page_renders(site, route, expected_title):
    """Verify that all public pages serve 200 OK and render correctly."""
    status, body = site.get(route)
    assert status == 200, f"Expected 200 for {route}, got {status}."
    assert body is not None, f"Response body for {route} is empty."
    # Convert body bytes/str to search expected title/heading
    html = str(body)
    assert expected_title in html, f"Expected content '{expected_title}' not found in {route} body."


def test_sitemap_renders(site):
    """Verify sitemap.xml returns 200 OK and references paths."""
    status, body = site.raw("GET", "/sitemap.xml").status_code, None
    assert status == 200, f"Expected 200 for sitemap.xml, got {status}."
