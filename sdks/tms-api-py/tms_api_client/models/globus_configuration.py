from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="GlobusConfiguration")


@_attrs_define
class GlobusConfiguration:
    """
    Attributes:
        idp_logout_url (str):
        redirect_idp_domain (str):
    """

    idp_logout_url: str
    redirect_idp_domain: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        idp_logout_url = self.idp_logout_url

        redirect_idp_domain = self.redirect_idp_domain

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "idp_logout_url": idp_logout_url,
                "redirect_idp_domain": redirect_idp_domain,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        idp_logout_url = d.pop("idp_logout_url")

        redirect_idp_domain = d.pop("redirect_idp_domain")

        globus_configuration = cls(
            idp_logout_url=idp_logout_url,
            redirect_idp_domain=redirect_idp_domain,
        )

        globus_configuration.additional_properties = d
        return globus_configuration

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
