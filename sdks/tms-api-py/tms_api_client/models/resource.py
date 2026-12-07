from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="Resource")


@_attrs_define
class Resource:
    """
    Attributes:
        description (str):
        id (str):
        name (str):
        provider_account_id (str):
        provider_id (str):
        provider_name (str):
    """

    description: str
    id: str
    name: str
    provider_account_id: str
    provider_id: str
    provider_name: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        description = self.description

        id = self.id

        name = self.name

        provider_account_id = self.provider_account_id

        provider_id = self.provider_id

        provider_name = self.provider_name

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "description": description,
                "id": id,
                "name": name,
                "provider_account_id": provider_account_id,
                "provider_id": provider_id,
                "provider_name": provider_name,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        description = d.pop("description")

        id = d.pop("id")

        name = d.pop("name")

        provider_account_id = d.pop("provider_account_id")

        provider_id = d.pop("provider_id")

        provider_name = d.pop("provider_name")

        resource = cls(
            description=description,
            id=id,
            name=name,
            provider_account_id=provider_account_id,
            provider_id=provider_id,
            provider_name=provider_name,
        )

        resource.additional_properties = d
        return resource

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
