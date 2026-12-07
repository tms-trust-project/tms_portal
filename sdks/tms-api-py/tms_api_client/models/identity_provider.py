from __future__ import annotations

from collections.abc import Mapping
from typing import Any, TypeVar, cast

from attrs import define as _attrs_define
from attrs import field as _attrs_field

from ..types import UNSET, Unset

T = TypeVar("T", bound="IdentityProvider")


@_attrs_define
class IdentityProvider:
    """
    Attributes:
        client_id (str):
        created (str):
        id (str):
        name (str):
        oauth_2_token_url (str):
        updated (str):
        user_info_url (None | str | Unset):
    """

    client_id: str
    created: str
    id: str
    name: str
    oauth_2_token_url: str
    updated: str
    user_info_url: None | str | Unset = UNSET
    additional_properties: dict[str, Any] = _attrs_field(init=False, factory=dict)

    def to_dict(self) -> dict[str, Any]:
        client_id = self.client_id

        created = self.created

        id = self.id

        name = self.name

        oauth_2_token_url = self.oauth_2_token_url

        updated = self.updated

        user_info_url: None | str | Unset
        if isinstance(self.user_info_url, Unset):
            user_info_url = UNSET
        else:
            user_info_url = self.user_info_url

        field_dict: dict[str, Any] = {}
        field_dict.update(self.additional_properties)
        field_dict.update(
            {
                "clientId": client_id,
                "created": created,
                "id": id,
                "name": name,
                "oauth2TokenUrl": oauth_2_token_url,
                "updated": updated,
            }
        )
        if user_info_url is not UNSET:
            field_dict["userInfoUrl"] = user_info_url

        return field_dict

    @classmethod
    def from_dict(cls: type[T], src_dict: Mapping[str, Any]) -> T:
        d = dict(src_dict)
        client_id = d.pop("clientId")

        created = d.pop("created")

        id = d.pop("id")

        name = d.pop("name")

        oauth_2_token_url = d.pop("oauth2TokenUrl")

        updated = d.pop("updated")

        def _parse_user_info_url(data: object) -> None | str | Unset:
            if data is None:
                return data
            if isinstance(data, Unset):
                return data
            return cast(None | str | Unset, data)

        user_info_url = _parse_user_info_url(d.pop("userInfoUrl", UNSET))

        identity_provider = cls(
            client_id=client_id,
            created=created,
            id=id,
            name=name,
            oauth_2_token_url=oauth_2_token_url,
            updated=updated,
            user_info_url=user_info_url,
        )

        identity_provider.additional_properties = d
        return identity_provider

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
