from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="ResourceAccountLink")


@_attrs_define
class ResourceAccountLink:
    """
    Attributes:
        enabled (bool):
        id (int):
        last_login (str):
        resource_provider_name (str):
        rp_account (str):
        rp_id (str):
        tms_identity (str):
    """

    enabled: bool
    id: int
    last_login: str
    resource_provider_name: str
    rp_account: str
    rp_id: str
    tms_identity: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        enabled = self.enabled

        id = self.id

        last_login = self.last_login

        resource_provider_name = self.resource_provider_name

        rp_account = self.rp_account

        rp_id = self.rp_id

        tms_identity = self.tms_identity

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "enabled": enabled,
                "id": id,
                "last_login": last_login,
                "resource_provider_name": resource_provider_name,
                "rp_account": rp_account,
                "rp_id": rp_id,
                "tms_identity": tms_identity,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        enabled = d.pop("enabled")

        id = d.pop("id")

        last_login = d.pop("last_login")

        resource_provider_name = d.pop("resource_provider_name")

        rp_account = d.pop("rp_account")

        rp_id = d.pop("rp_id")

        tms_identity = d.pop("tms_identity")

        resource_account_link = cls(
            enabled=enabled,
            id=id,
            last_login=last_login,
            resource_provider_name=resource_provider_name,
            rp_account=rp_account,
            rp_id=rp_id,
            tms_identity=tms_identity,
        )

        resource_account_link.additional_properties = d
        return resource_account_link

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
