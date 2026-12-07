from http import HTTPStatus
from typing import Any
from urllib.parse import quote

import httpx2

from ... import errors
from ...client import AuthenticatedClient, Client
from ...models.resource_account_login import ResourceAccountLogin
from ...models.tms_error_response import TmsErrorResponse
from ...types import Response


def _get_kwargs(
    resource_provider_link_id: int,
) -> dict[str, Any]:

    _kwargs: dict[str, Any] = {
        "method": "delete",
        "url": "/resources/providers/links/{resource_provider_link_id}".format(
            resource_provider_link_id=quote(str(resource_provider_link_id), safe=""),
        ),
    }

    return _kwargs


def _parse_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> ResourceAccountLogin | TmsErrorResponse | None:
    if response.status_code == 200:
        response_200 = ResourceAccountLogin.from_dict(response.json())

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
) -> Response[ResourceAccountLogin | TmsErrorResponse]:
    return Response(
        status_code=HTTPStatus(response.status_code),
        content=response.content,
        headers=response.headers,
        parsed=_parse_response(client=client, response=response),
    )


def sync_detailed(
    resource_provider_link_id: int,
    *,
    client: AuthenticatedClient | Client,
) -> Response[ResourceAccountLogin | TmsErrorResponse]:
    """Remove a resource-provider account link from the authenticated TMS identity.

    Args:
        resource_provider_link_id (int):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[ResourceAccountLogin | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        resource_provider_link_id=resource_provider_link_id,
    )

    response = client.get_httpx_client().request(
        **kwargs,
    )

    return _build_response(client=client, response=response)


def sync(
    resource_provider_link_id: int,
    *,
    client: AuthenticatedClient | Client,
) -> ResourceAccountLogin | TmsErrorResponse | None:
    """Remove a resource-provider account link from the authenticated TMS identity.

    Args:
        resource_provider_link_id (int):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        ResourceAccountLogin | TmsErrorResponse
    """

    return sync_detailed(
        resource_provider_link_id=resource_provider_link_id,
        client=client,
    ).parsed


async def asyncio_detailed(
    resource_provider_link_id: int,
    *,
    client: AuthenticatedClient | Client,
) -> Response[ResourceAccountLogin | TmsErrorResponse]:
    """Remove a resource-provider account link from the authenticated TMS identity.

    Args:
        resource_provider_link_id (int):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[ResourceAccountLogin | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        resource_provider_link_id=resource_provider_link_id,
    )

    response = await client.get_async_httpx_client().request(**kwargs)

    return _build_response(client=client, response=response)


async def asyncio(
    resource_provider_link_id: int,
    *,
    client: AuthenticatedClient | Client,
) -> ResourceAccountLogin | TmsErrorResponse | None:
    """Remove a resource-provider account link from the authenticated TMS identity.

    Args:
        resource_provider_link_id (int):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        ResourceAccountLogin | TmsErrorResponse
    """

    return (
        await asyncio_detailed(
            resource_provider_link_id=resource_provider_link_id,
            client=client,
        )
    ).parsed
