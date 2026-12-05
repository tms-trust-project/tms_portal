from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Any, TypeVar, cast

from attrs import define as _attrs_define
from attrs import field as _attrs_field

from ..types import UNSET, Unset

if TYPE_CHECKING:
    from ..models.globus_configuration import GlobusConfiguration


T = TypeVar("T", bound="IdpConfig")


@_attrs_define
class IdpConfig:
    """
    Attributes:
        globus (GlobusConfiguration | None | Unset):
    """

    globus: GlobusConfiguration | None | Unset = UNSET
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        from ..models.globus_configuration import GlobusConfiguration  # noqa: PLC0415

        globus: dict[str, Any] | None | Unset
        if isinstance(self.globus, Unset):
            globus = UNSET
        elif isinstance(self.globus, GlobusConfiguration):
            globus = self.globus.to_dict()
        else:
            globus = self.globus

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update({})
        if globus is not UNSET:
            field_dict["globus"] = globus

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        from ..models.globus_configuration import GlobusConfiguration  # noqa: PLC0415

        d = dict(src_dict)

        def _parse_globus(data: object) -> GlobusConfiguration | None | Unset:
            if data is None:
                return data
            if isinstance(data, Unset):
                return data
            try:
                if not isinstance(data, dict):
                    raise TypeError()
                globus_type_0 = GlobusConfiguration.from_dict(data)

                return globus_type_0
            except (TypeError, ValueError, AttributeError, KeyError):
                pass
            return cast(GlobusConfiguration | None | Unset, data)

        globus = _parse_globus(d.pop("globus", UNSET))

        idp_config = cls(
            globus=globus,
        )

        idp_config.additional_properties = d
        return idp_config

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
