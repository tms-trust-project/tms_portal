from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Any, TypeVar

from attrs import define as _attrs_define
from attrs import field as _attrs_field

if TYPE_CHECKING:
    from ..models.idp_config import IdpConfig


T = TypeVar("T", bound="Institution")


@_attrs_define
class Institution:
    """
    Attributes:
        enabled (bool):
        id (str):
        idp_config (IdpConfig):
        name (str):
    """

    enabled: bool
    id: str
    idp_config: IdpConfig
    name: str
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        enabled = self.enabled

        id = self.id

        idp_config = self.idp_config.to_dict()

        name = self.name

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "enabled": enabled,
                "id": id,
                "idp_config": idp_config,
                "name": name,
            }
        )

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        from ..models.idp_config import IdpConfig  # noqa: PLC0415

        d = dict(src_dict)
        enabled = d.pop("enabled")

        id = d.pop("id")

        idp_config = IdpConfig.from_dict(d.pop("idp_config"))

        name = d.pop("name")

        institution = cls(
            enabled=enabled,
            id=id,
            idp_config=idp_config,
            name=name,
        )

        institution.additional_properties = d
        return institution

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
