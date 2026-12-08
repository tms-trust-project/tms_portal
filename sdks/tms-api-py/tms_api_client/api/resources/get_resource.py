from http import HTTPStatus
from typing import Any
from urllib.parse import quote

import httpx2

from ... import errors
from ...client import AuthenticatedClient, Client
from ...models.resource import Resource
from ...models.tms_error_response import TmsErrorResponse
from ...types import Response


def _get_kwargs(
    provider_id: str,
    provider_account_id: str,
) -> dict[str, Any]:

    _kwargs: dict[str, Any] = {
        "method": "get",
        "url": "/resources/{provider_id}/{provider_account_id}".format(
            provider_id=quote(str(provider_id), safe=""),
            provider_account_id=quote(str(provider_account_id), safe=""),
        ),
    }

    return _kwargs


def _parse_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> TmsErrorResponse | list[Resource] | None:
    if response.status_code == 200:
        response_200 = []
        _response_200 = response.json()
        for response_200_item_data in _response_200:
            response_200_item = Resource.from_dict(response_200_item_data)

            response_200.append(response_200_item)

        return response_200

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
) -> Response[TmsErrorResponse | list[Resource]]:
    return Response(
        status_code=HTTPStatus(response.status_code),
        content=response.content,
        headers=response.headers,
        parsed=_parse_response(client=client, response=response),
    )


def sync_detailed(
    provider_id: str,
    provider_account_id: str,
    *,
    client: AuthenticatedClient | Client,
) -> Response[TmsErrorResponse | list[Resource]]:
    """List resources for an account at a resource provider.

    Args:
        provider_id (str):
        provider_account_id (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[TmsErrorResponse | list[Resource]]
    """

    kwargs = _get_kwargs(
        provider_id=provider_id,
        provider_account_id=provider_account_id,
    )

    response = client.get_httpx_client().request(
        **kwargs,
    )

    return _build_response(client=client, response=response)


def sync(
    provider_id: str,
    provider_account_id: str,
    *,
    client: AuthenticatedClient | Client,
) -> TmsErrorResponse | list[Resource] | None:
    """List resources for an account at a resource provider.

    Args:
        provider_id (str):
        provider_account_id (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        TmsErrorResponse | list[Resource]
    """

    return sync_detailed(
        provider_id=provider_id,
        provider_account_id=provider_account_id,
        client=client,
    ).parsed


async def asyncio_detailed(
    provider_id: str,
    provider_account_id: str,
    *,
    client: AuthenticatedClient | Client,
) -> Response[TmsErrorResponse | list[Resource]]:
    """List resources for an account at a resource provider.

    Args:
        provider_id (str):
        provider_account_id (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[TmsErrorResponse | list[Resource]]
    """

    kwargs = _get_kwargs(
        provider_id=provider_id,
        provider_account_id=provider_account_id,
    )

    response = await client.get_async_httpx_client().request(**kwargs)

    return _build_response(client=client, response=response)


async def asyncio(
    provider_id: str,
    provider_account_id: str,
    *,
    client: AuthenticatedClient | Client,
) -> TmsErrorResponse | list[Resource] | None:
    """List resources for an account at a resource provider.

    Args:
        provider_id (str):
        provider_account_id (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        TmsErrorResponse | list[Resource]
    """

    return (
        await asyncio_detailed(
            provider_id=provider_id,
            provider_account_id=provider_account_id,
            client=client,
        )
    ).parsed
