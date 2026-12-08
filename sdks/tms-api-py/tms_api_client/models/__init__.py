"""Contains all the data models used in inputs/outputs"""

from .access_token import AccessToken
from .add_delegation_request_body import AddDelegationRequestBody
from .add_delegation_response import AddDelegationResponse
from .allowed_redirect import AllowedRedirect
from .authorize_request import AuthorizeRequest
from .client import Client
from .client_details import ClientDetails
from .delegation import Delegation
from .globus_configuration import GlobusConfiguration
from .grant_type import GrantType
from .identity_provider import IdentityProvider
from .idp_config import IdpConfig
from .institution import Institution
from .json_web_key_response import JsonWebKeyResponse
from .jwk_set_response import JwkSetResponse
from .o_auth_token_request import OAuthTokenRequest
from .o_auth_token_response import OAuthTokenResponse
from .openid_configuration import OpenidConfiguration
from .resource import Resource
from .resource_account_link import ResourceAccountLink
from .resource_account_login import ResourceAccountLogin
from .resource_provider import ResourceProvider
from .tms_error_response import TmsErrorResponse
from .who_am_i_response import WhoAmIResponse

__all__ = (
    "AccessToken",
    "AddDelegationRequestBody",
    "AddDelegationResponse",
    "AllowedRedirect",
    "AuthorizeRequest",
    "Client",
    "ClientDetails",
    "Delegation",
    "GlobusConfiguration",
    "GrantType",
    "IdentityProvider",
    "IdpConfig",
    "Institution",
    "JsonWebKeyResponse",
    "JwkSetResponse",
    "OAuthTokenRequest",
    "OAuthTokenResponse",
    "OpenidConfiguration",
    "Resource",
    "ResourceAccountLink",
    "ResourceAccountLogin",
    "ResourceProvider",
    "TmsErrorResponse",
    "WhoAmIResponse",
)
