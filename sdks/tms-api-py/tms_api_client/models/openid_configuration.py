from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="OpenidConfiguration")


@_attrs_define
class OpenidConfiguration:
    """
    Attributes:
        authorization_endpoint (str):
        issuer (str):
        jwks_uri (str):
        revocation_endpoint (str):
        token_endpoint (str):
    """

    authorization_endpoint: str
    issuer: str
    jwks_uri: str
    revocation_endpoint: str
    token_endpoint: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        authorization_endpoint = self.authorization_endpoint

        issuer = self.issuer

        jwks_uri = self.jwks_uri

        revocation_endpoint = self.revocation_endpoint

        token_endpoint = self.token_endpoint

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "authorization_endpoint": authorization_endpoint,
                "issuer": issuer,
                "jwks_uri": jwks_uri,
                "revocation_endpoint": revocation_endpoint,
                "token_endpoint": token_endpoint,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        authorization_endpoint = d.pop("authorization_endpoint")

        issuer = d.pop("issuer")

        jwks_uri = d.pop("jwks_uri")

        revocation_endpoint = d.pop("revocation_endpoint")

        token_endpoint = d.pop("token_endpoint")

        openid_configuration = cls(
            authorization_endpoint=authorization_endpoint,
            issuer=issuer,
            jwks_uri=jwks_uri,
            revocation_endpoint=revocation_endpoint,
            token_endpoint=token_endpoint,
        )

        openid_configuration.additional_properties = d
        return openid_configuration

    @property
    def additional_keys(self) -> list[str]:
        return list(self.additional_properties.keys())

    def __getitem__(self, key: str) -> Any:
        return self.additional_properties[key]

    def __setitem__(self, key: str, value: Any) -> None:
        self.additional_properties[key] = value

    def __delitem__(self, key: str) -> None:
        del self.additional_properties[key]

    def __contains__(self, key: str) -> bool:
        return key in self.additional_properties
