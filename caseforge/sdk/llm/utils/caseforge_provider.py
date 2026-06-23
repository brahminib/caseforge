from __future__ import annotations

from typing import Any, Final, TypedDict
from urllib.parse import urlsplit, urlunsplit

from caseforge.sdk.llm.utils.verified_models import VERIFIED_MODELS


CASEFORGE_PROVIDER_PREFIX: Final[str] = "caseforge/"
LITELLM_PROXY_PREFIX: Final[str] = "litellm_proxy/"
CASEFORGE_LLM_PROXY_BASE_URL: Final[str] = "https://llm-proxy.app.all-hands.dev"


class LiteLLMCallKwargs(TypedDict):
    model: str
    api_base: str | None


_CASEFORGE_PROXY_BASE_URLS: Final[frozenset[str]] = frozenset(
    {
        "https://llm-proxy.app.all-hands.dev",
        "https://llm-proxy.app.all-hands.dev/v1",
    }
)


def is_caseforge_provider_model(model: str | None) -> bool:
    return bool(model and model.startswith(CASEFORGE_PROVIDER_PREFIX))


def is_litellm_proxy_model(model: str | None) -> bool:
    return bool(model and model.startswith(LITELLM_PROXY_PREFIX))


def _normalize_base_url(base_url: str) -> str:
    parsed = urlsplit(base_url.strip())
    path = parsed.path.rstrip("/")
    return urlunsplit((parsed.scheme, parsed.netloc, path, "", ""))


def is_caseforge_proxy_base_url(base_url: str | None) -> bool:
    if not base_url:
        return False
    return _normalize_base_url(base_url) in _CASEFORGE_PROXY_BASE_URLS


def _is_verified_caseforge_model_name(model_name: str) -> bool:
    return model_name in VERIFIED_MODELS["caseforge"]


def litellm_call_kwargs(model: str, base_url: str | None) -> LiteLLMCallKwargs:
    if is_caseforge_provider_model(model):
        model_name = model.removeprefix(CASEFORGE_PROVIDER_PREFIX)
        return {
            "model": f"{LITELLM_PROXY_PREFIX}{model_name}",
            "api_base": base_url or CASEFORGE_LLM_PROXY_BASE_URL,
        }
    return {"model": model, "api_base": base_url}


def canonicalize_caseforge_llm_payload(payload: dict[str, Any]) -> dict[str, Any]:
    model = payload.get("model")
    if not isinstance(model, str):
        return payload

    migrated = dict(payload)
    base_url = migrated.get("base_url")
    normalized_base_url = base_url if isinstance(base_url, str) else None

    if is_caseforge_provider_model(model):
        if is_caseforge_proxy_base_url(normalized_base_url):
            migrated.pop("base_url", None)
        return migrated

    if not (
        is_litellm_proxy_model(model)
        and is_caseforge_proxy_base_url(normalized_base_url)
    ):
        return migrated

    model_name = model.removeprefix(LITELLM_PROXY_PREFIX)
    if not _is_verified_caseforge_model_name(model_name):
        return migrated

    migrated["model"] = f"{CASEFORGE_PROVIDER_PREFIX}{model_name}"
    migrated.pop("base_url", None)
    return migrated
