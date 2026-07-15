import os
from dataclasses import dataclass
from enum import Enum
from pathlib import Path

from dotenv import load_dotenv


class TestTarget(str, Enum):
    LOCAL = "local"
    STAGING = "staging"
    PROD = "prod"


@dataclass(frozen=True)
class Settings:
    target: TestTarget
    site_base_url: str
    writes_allowed: bool


def _env(name: str, default: str | None = None) -> str | None:
    value = os.environ.get(name)
    return value if value not in (None, "") else default


def load_settings() -> Settings:
    env_file = Path(__file__).resolve().parent.parent / ".env.test"
    if env_file.exists():
        load_dotenv(env_file, override=False)

    raw_target = (_env("TEST_TARGET", "local") or "local").lower()
    try:
        target = TestTarget(raw_target)
    except ValueError as exc:
        raise ValueError(
            f"TEST_TARGET tidak valid: '{raw_target}'. Pilih: local | staging | prod"
        ) from exc

    allow_flag = _env("ALLOW_WRITE_TESTS", "0") == "1"

    writes_allowed = target != TestTarget.PROD and (
        target == TestTarget.LOCAL or allow_flag
    )

    return Settings(
        target=target,
        site_base_url=_env("SITE_BASE_URL", "http://localhost:3000"),
        writes_allowed=writes_allowed,
    )
