from http import HTTPStatus
from typing import Any
from urllib.parse import quote

import httpx2

from ... import errors
from ...client import AuthenticatedClient, Client
from ...models.delegation import Delegation
from ...models.tms_error_response import TmsErrorResponse
from ...types import Response


def _get_kwargs(
    client_name: str,
) -> dict[str, Any]:

    _kwargs: dict[str, Any] = {
        "method": "get",
        "url": "/delegations/{client_name}".format(
            client_name=quote(str(client_name), safe=""),
        ),
    }

    return _kwargs


def _parse_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> TmsErrorResponse | list[Delegation] | None:
    if response.status_code == 200:
        response_200 = []
        _response_200 = response.json()
        for response_200_item_data in _response_200:
            response_200_item = Delegation.from_dict(response_200_item_data)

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
) -> Response[TmsErrorResponse | list[Delegation]]:
    return Response(
        status_code=HTTPStatus(response.status_code),
        content=response.content,
        headers=response.headers,
        parsed=_parse_response(client=client, response=response),
    )


def sync_detailed(
    client_name: str,
    *,
    client: AuthenticatedClient | Client,
) -> Response[TmsErrorResponse | list[Delegation]]:
    """List all the delegations issued for a tms identity by the client identifier provided in the request.
    Normal clients can only list their own delegations. The TMS client can list delegations for any
    client.

    Args:
        client_name (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[TmsErrorResponse | list[Delegation]]
    """

    kwargs = _get_kwargs(
        client_name=client_name,
    )

    response = client.get_httpx_client().request(
        **kwargs,
    )

    return _build_response(client=client, response=response)


def sync(
    client_name: str,
    *,
    client: AuthenticatedClient | Client,
) -> TmsErrorResponse | list[Delegation] | None:
    """List all the delegations issued for a tms identity by the client identifier provided in the request.
    Normal clients can only list their own delegations. The TMS client can list delegations for any
    client.

    Args:
        client_name (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        TmsErrorResponse | list[Delegation]
    """

    return sync_detailed(
        client_name=client_name,
        client=client,
    ).parsed


async def asyncio_detailed(
    client_name: str,
    *,
    client: AuthenticatedClient | Client,
) -> Response[TmsErrorResponse | list[Delegation]]:
    """List all the delegations issued for a tms identity by the client identifier provided in the request.
    Normal clients can only list their own delegations. The TMS client can list delegations for any
    client.

    Args:
        client_name (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[TmsErrorResponse | list[Delegation]]
    """

    kwargs = _get_kwargs(
        client_name=client_name,
    )

    response = await client.get_async_httpx_client().request(**kwargs)

    return _build_response(client=client, response=response)


async def asyncio(
    client_name: str,
    *,
    client: AuthenticatedClient | Client,
) -> TmsErrorResponse | list[Delegation] | None:
    """List all the delegations issued for a tms identity by the client identifier provided in the request.
    Normal clients can only list their own delegations. The TMS client can list delegations for any
    client.

    Args:
        client_name (str):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        TmsErrorResponse | list[Delegation]
    """

    return (
        await asyncio_detailed(
            client_name=client_name,
            client=client,
        )
    ).parsed
