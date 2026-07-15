import sys
from pathlib import Path

import pytest

# Add qa/ to sys.path so lib imports resolve
sys.path.insert(0, str(Path(__file__).resolve().parent))

from lib.clients import build_site_client  # noqa: E402
from lib.config import TestTarget, load_settings  # noqa: E402


@pytest.fixture(scope="session")
def settings():
    return load_settings()


@pytest.fixture(scope="session")
def site(settings):
    client = build_site_client(settings)
    yield client
    client.close()


def pytest_collection_modifyitems(config, items):
    """Skip write-marked tests if not allowed in target environment."""
    settings = load_settings()
    if settings.writes_allowed:
        return

    if settings.target == TestTarget.PROD:
        reason = (
            "write test dilarang di TEST_TARGET=prod "
            "(pengaman keras: test tidak mengotori produksi)"
        )
    else:
        reason = (
            f"write test di-skip untuk TEST_TARGET={settings.target.value}; "
            "set TEST_TARGET=local atau ALLOW_WRITE_TESTS=1 untuk menjalankannya"
        )

    skip_write = pytest.mark.skip(reason=reason)
    for item in items:
        if "write" in item.keywords:
            item.add_marker(skip_write)
