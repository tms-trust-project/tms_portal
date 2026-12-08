from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar, cast

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="ClientDetails")


@_attrs_define
class ClientDetails:
    """
    Attributes:
        allowed_redirects (list[str]):
        created (str):
        enabled (bool):
        id (str):
        name (str):
        updated (str):
    """

    allowed_redirects: list[str]
    created: str
    enabled: bool
    id: str
    name: str
    updated: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        allowed_redirects = self.allowed_redirects

        created = self.created

        enabled = self.enabled

        id = self.id

        name = self.name

        updated = self.updated

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "allowed_redirects": allowed_redirects,
                "created": created,
                "enabled": enabled,
                "id": id,
                "name": name,
                "updated": updated,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        allowed_redirects = cast(list[str], d.pop("allowed_redirects"))

        created = d.pop("created")

        enabled = d.pop("enabled")

        id = d.pop("id")

        name = d.pop("name")

        updated = d.pop("updated")

        client_details = cls(
            allowed_redirects=allowed_redirects,
            created=created,
            enabled=enabled,
            id=id,
            name=name,
            updated=updated,
        )

        client_details.additional_properties = d
        return client_details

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
