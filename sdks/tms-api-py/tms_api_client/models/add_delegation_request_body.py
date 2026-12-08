from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="AddDelegationRequestBody")


@_attrs_define
class AddDelegationRequestBody:
    """
    Attributes:
        client_name (str):
        resource_provider_account (str):
        resource_provider_id (str):
    """

    client_name: str
    resource_provider_account: str
    resource_provider_id: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        client_name = self.client_name

        resource_provider_account = self.resource_provider_account

        resource_provider_id = self.resource_provider_id

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "client_name": client_name,
                "resource_provider_account": resource_provider_account,
                "resource_provider_id": resource_provider_id,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        client_name = d.pop("client_name")

        resource_provider_account = d.pop("resource_provider_account")

        resource_provider_id = d.pop("resource_provider_id")

        add_delegation_request_body = cls(
            client_name=client_name,
            resource_provider_account=resource_provider_account,
            resource_provider_id=resource_provider_id,
        )

        add_delegation_request_body.additional_properties = d
        return add_delegation_request_body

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
