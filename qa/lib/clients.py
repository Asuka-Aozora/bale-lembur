import httpx

from .config import Settings


class ServiceClient:
    def __init__(self, base_url: str, headers: dict | None = None, timeout: float = 30.0):
        self._client = httpx.Client(base_url=base_url, headers=headers or {}, timeout=timeout)

    def close(self) -> None:
        self._client.close()

    @staticmethod
    def _parse(response: httpx.Response):
        if "application/json" in response.headers.get("content-type", "").lower():
            try:
                return response.json()
            except ValueError:
                return None
        return response.text

    def request(self, method: str, path: str, **kwargs):
        response = self._client.request(method, path, **kwargs)
        return response.status_code, self._parse(response)

    def get(self, path: str, **kwargs):
        return self.request("GET", path, **kwargs)

    def post(self, path: str, **kwargs):
        return self.request("POST", path, **kwargs)

    def put(self, path: str, **kwargs):
        return self.request("PUT", path, **kwargs)

    def delete(self, path: str, **kwargs):
        return self.request("DELETE", path, **kwargs)

    def raw(self, method: str, path: str, **kwargs) -> httpx.Response:
        return self._client.request(method, path, **kwargs)


def build_site_client(settings: Settings) -> ServiceClient:
    """Klien properti site publik."""
    return ServiceClient(settings.site_base_url)
