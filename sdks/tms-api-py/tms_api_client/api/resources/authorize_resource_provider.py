from http import HTTPStatus
from typing import Any, cast

import httpx2

from ... import errors
from ...client import AuthenticatedClient, Client
from ...models.tms_error_response import TmsErrorResponse
from ...types import UNSET, Response, Unset


def _get_kwargs(
    *,
    provider_id: str,
    redirect_url: str,
    state: str | Unset = UNSET,
) -> dict[str, Any]:

    params: dict[str, Any] = {}

    params["provider_id"] = provider_id

    params["redirect_url"] = redirect_url

    params["state"] = state

    params = {k: v for k, v in params.items() if v is not UNSET and v is not None}

    _kwargs: dict[str, Any] = {
        "method": "get",
        "url": "/resources/providers/authorize",
        "params": params,
    }

    return _kwargs


def _parse_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> Any | TmsErrorResponse | None:
    if response.status_code == 307:
        response_307 = cast(Any, None)
        return response_307

    if response.status_code == 400:
        response_400 = TmsErrorResponse.from_dict(response.json())

        return response_400

    if response.status_code == 401:
        response_401 = TmsErrorResponse.from_dict(response.json())

        return response_401

    if response.status_code == 500:
        response_500 = TmsErrorResponse.from_dict(response.json())

        return response_500

    if client.raise_on_unexpected_status:
        raise errors.UnexpectedStatus(response.status_code, response.content)
    else:
        return None


def _build_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> Response[Any | TmsErrorResponse]:
    return Response(
        status_code=HTTPStatus(response.status_code),
        content=response.content,
        headers=response.headers,
        parsed=_parse_response(client=client, response=response),
    )


def sync_detailed(
    *,
    client: AuthenticatedClient | Client,
    provider_id: str,
    redirect_url: str,
    state: str | Unset = UNSET,
) -> Response[Any | TmsErrorResponse]:
    """Start OAuth authorization for linking an authenticated user's resource-provider account.

    Args:
        provider_id (str):
        redirect_url (str):
        state (str | Unset):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[Any | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        provider_id=provider_id,
        redirect_url=redirect_url,
        state=state,
    )

    response = client.get_httpx_client().request(
        **kwargs,
    )

    return _build_response(client=client, response=response)


def sync(
    *,
    client: AuthenticatedClient | Client,
    provider_id: str,
    redirect_url: str,
    state: str | Unset = UNSET,
) -> Any | TmsErrorResponse | None:
    """Start OAuth authorization for linking an authenticated user's resource-provider account.

    Args:
        provider_id (str):
        redirect_url (str):
        state (str | Unset):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Any | TmsErrorResponse
    """

    return sync_detailed(
        client=client,
        provider_id=provider_id,
        redirect_url=redirect_url,
        state=state,
    ).parsed


async def asyncio_detailed(
    *,
    client: AuthenticatedClient | Client,
    provider_id: str,
    redirect_url: str,
    state: str | Unset = UNSET,
) -> Response[Any | TmsErrorResponse]:
    """Start OAuth authorization for linking an authenticated user's resource-provider account.

    Args:
        provider_id (str):
        redirect_url (str):
        state (str | Unset):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[Any | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        provider_id=provider_id,
        redirect_url=redirect_url,
        state=state,
    )

    response = await client.get_async_httpx_client().request(**kwargs)

    return _build_response(client=client, response=response)


async def asyncio(
    *,
    client: AuthenticatedClient | Client,
    provider_id: str,
    redirect_url: str,
    state: str | Unset = UNSET,
) -> Any | TmsErrorResponse | None:
    """Start OAuth authorization for linking an authenticated user's resource-provider account.

    Args:
        provider_id (str):
        redirect_url (str):
        state (str | Unset):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Any | TmsErrorResponse
    """

    return (
        await asyncio_detailed(
            client=client,
            provider_id=provider_id,
            redirect_url=redirect_url,
            state=state,
        )
    ).parsed
