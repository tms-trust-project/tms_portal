from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

T = TypeVar("T", bound="Delegation")


@_attrs_define
class Delegation:
    """
    Attributes:
        client_id (str):
        client_name (str):
        created (str):
        expires_at (str):
        id (int):
        rp_account (str):
        rp_id (str):
        tms_identity (str):
        updated (str):
    """

    client_id: str
    client_name: str
    created: str
    expires_at: str
    id: int
    rp_account: str
    rp_id: str
    tms_identity: str
    updated: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        client_id = self.client_id

        client_name = self.client_name

        created = self.created

        expires_at = self.expires_at

        id = self.id

        rp_account = self.rp_account

        rp_id = self.rp_id

        tms_identity = self.tms_identity

        updated = self.updated

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "client_id": client_id,
                "client_name": client_name,
                "created": created,
                "expires_at": expires_at,
                "id": id,
                "rp_account": rp_account,
                "rp_id": rp_id,
                "tms_identity": tms_identity,
                "updated": updated,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        client_id = d.pop("client_id")

        client_name = d.pop("client_name")

        created = d.pop("created")

        expires_at = d.pop("expires_at")

        id = d.pop("id")

        rp_account = d.pop("rp_account")

        rp_id = d.pop("rp_id")

        tms_identity = d.pop("tms_identity")

        updated = d.pop("updated")

        delegation = cls(
            client_id=client_id,
            client_name=client_name,
            created=created,
            expires_at=expires_at,
            id=id,
            rp_account=rp_account,
            rp_id=rp_id,
            tms_identity=tms_identity,
            updated=updated,
        )

        delegation.additional_properties = d
        return delegation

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
