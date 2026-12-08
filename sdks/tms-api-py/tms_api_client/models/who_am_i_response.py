from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

from ..types import UNSET, Unset

T = TypeVar("T", bound="WhoAmIResponse")


@_attrs_define
class WhoAmIResponse:
    """
    Attributes:
        username (Any):
        idp_display_name (Any | Unset):
        name (Any | Unset):
        organization (Any | Unset):
    """

    username: Any
    idp_display_name: Any | Unset = UNSET
    name: Any | Unset = UNSET
    organization: Any | Unset = UNSET
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        username = self.username

        idp_display_name = self.idp_display_name

        name = self.name

        organization = self.organization

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "username": username,
            }
        )
        if idp_display_name is not UNSET:
            field_dict["idpDisplayName"] = idp_display_name
        if name is not UNSET:
            field_dict["name"] = name
        if organization is not UNSET:
            field_dict["organization"] = organization

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        username = d.pop("username")

        idp_display_name = d.pop("idpDisplayName", UNSET)

        name = d.pop("name", UNSET)

        organization = d.pop("organization", UNSET)

        who_am_i_response = cls(
            username=username,
            idp_display_name=idp_display_name,
            name=name,
            organization=organization,
        )

        who_am_i_response.additional_properties = d
        return who_am_i_response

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
