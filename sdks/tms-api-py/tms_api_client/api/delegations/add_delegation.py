from http import HTTPStatus
from typing import Any

import httpx2

from ... import errors
from ...client import AuthenticatedClient, Client
from ...models.add_delegation_request_body import AddDelegationRequestBody
from ...models.add_delegation_response import AddDelegationResponse
from ...models.tms_error_response import TmsErrorResponse
from ...types import Response


def _get_kwargs(
    *,
    body: AddDelegationRequestBody,
) -> dict[str, Any]:
    headers: dict[str, Any] = {}

    _kwargs: dict[str, Any] = {
        "method": "post",
        "url": "/delegations",
    }

    _kwargs["json"] = body.to_dict()

    headers["Content-Type"] = "application/json"

    _kwargs["headers"] = headers
    return _kwargs


def _parse_response(
    *, client: AuthenticatedClient | Client, response: httpx2.Response
) -> AddDelegationResponse | TmsErrorResponse | None:
    if response.status_code == 200:
        response_200 = AddDelegationResponse.from_dict(response.json())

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
) -> Response[AddDelegationResponse | TmsErrorResponse]:
    return Response(
        status_code=HTTPStatus(response.status_code),
        content=response.content,
        headers=response.headers,
        parsed=_parse_response(client=client, response=response),
    )


def sync_detailed(
    *,
    client: AuthenticatedClient | Client,
    body: AddDelegationRequestBody,
) -> Response[AddDelegationResponse | TmsErrorResponse]:
    """Create a delegation after verifying that the authenticated user recently logged in to the
    requested resource provider.

    Args:
        body (AddDelegationRequestBody):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[AddDelegationResponse | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        body=body,
    )

    response = client.get_httpx_client().request(
        **kwargs,
    )

    return _build_response(client=client, response=response)


def sync(
    *,
    client: AuthenticatedClient | Client,
    body: AddDelegationRequestBody,
) -> AddDelegationResponse | TmsErrorResponse | None:
    """Create a delegation after verifying that the authenticated user recently logged in to the
    requested resource provider.

    Args:
        body (AddDelegationRequestBody):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        AddDelegationResponse | TmsErrorResponse
    """

    return sync_detailed(
        client=client,
        body=body,
    ).parsed


async def asyncio_detailed(
    *,
    client: AuthenticatedClient | Client,
    body: AddDelegationRequestBody,
) -> Response[AddDelegationResponse | TmsErrorResponse]:
    """Create a delegation after verifying that the authenticated user recently logged in to the
    requested resource provider.

    Args:
        body (AddDelegationRequestBody):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        Response[AddDelegationResponse | TmsErrorResponse]
    """

    kwargs = _get_kwargs(
        body=body,
    )

    response = await client.get_async_httpx_client().request(**kwargs)

    return _build_response(client=client, response=response)


async def asyncio(
    *,
    client: AuthenticatedClient | Client,
    body: AddDelegationRequestBody,
) -> AddDelegationResponse | TmsErrorResponse | None:
    """Create a delegation after verifying that the authenticated user recently logged in to the
    requested resource provider.

    Args:
        body (AddDelegationRequestBody):

    Raises:
        errors.UnexpectedStatus: If the server returns an undocumented status code and Client.raise_on_unexpected_status is True.
        httpx2.TimeoutException: If the request takes longer than Client.timeout.

    Returns:
        AddDelegationResponse | TmsErrorResponse
    """

    return (
        await asyncio_detailed(
            client=client,
            body=body,
        )
    ).parsed
