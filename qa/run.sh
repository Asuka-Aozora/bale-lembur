#!/usr/bin/env bash
#
# Runner suite QA pre-deploy.
#
# Pemakaian:
#   ./run.sh smoke      Hanya smoke (page 200/SEO). Cepat, aman di env mana pun.
#   ./run.sh read       Hanya test read-only (page content/sitemap).
#   ./run.sh write      Mengirimkan form lead. Hanya jalan bila writes diizinkan.
#   ./run.sh all        Seluruh suite.
#
set -euo pipefail

QA_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$QA_DIR"

VENV_DIR="$QA_DIR/.venv"
PYTHON_BIN="${PYTHON_BIN:-python3}"
VENV_PY="$VENV_DIR/bin/python"
GETPIP_URL="https://bootstrap.pypa.io/get-pip.py"

# 1. Virtualenv. Fallback ke --without-pip bila ensurepip tak ada.
if [ ! -x "$VENV_PY" ]; then
    echo "[qa] membuat virtualenv di .venv"
    if ! "$PYTHON_BIN" -m venv "$VENV_DIR" 2>/dev/null; then
        echo "[qa] ensurepip tidak tersedia; membuat venv tanpa pip"
        rm -rf "$VENV_DIR"
        "$PYTHON_BIN" -m venv --without-pip "$VENV_DIR"
    fi
fi

# 2. Pastikan pip ada di venv.
if ! "$VENV_PY" -m pip --version >/dev/null 2>&1; then
    echo "[qa] bootstrap pip (get-pip.py)"
    "$VENV_PY" -c "import urllib.request; urllib.request.urlretrieve('${GETPIP_URL}', '${VENV_DIR}/get-pip.py')"
    "$VENV_PY" "${VENV_DIR}/get-pip.py" --quiet
fi

# 3. Pasang dependency hanya bila pytest belum tersedia.
if ! "$VENV_PY" -c "import pytest" >/dev/null 2>&1; then
    echo "[qa] memasang dependency dari requirements.txt"
    "$VENV_PY" -m pip install --quiet --upgrade pip
    "$VENV_PY" -m pip install --quiet -r requirements.txt
fi

# 4. Tentukan subset lalu jalankan pytest.
SUITE="${1:-smoke}"
shift || true

case "$SUITE" in
    smoke) MARKER="smoke" ;;
    read)  MARKER="read" ;;
    write) MARKER="write" ;;
    all)   MARKER="" ;;
    *)
        echo "[qa] subset tidak dikenal: '$SUITE' (pilih: smoke | read | write | all)" >&2
        exit 2
        ;;
esac

if [ -n "$MARKER" ]; then
    exec "$VENV_PY" -m pytest -m "$MARKER" "$@"
fi
exec "$VENV_PY" -m pytest "$@"
