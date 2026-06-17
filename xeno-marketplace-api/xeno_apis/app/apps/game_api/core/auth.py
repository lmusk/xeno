import base64
from typing import TypedDict
from apps.game_api.models import APIKey


class Auth:
    def __new__(cls):
        raise NotImplementedError()

    class APIKeyDataType(TypedDict):
        description: int
        role: str
        enabled: bool

    class Role:
        READ_WRITE = APIKey.Role.READ_WRITE
        READ_ONLY = APIKey.Role.READ_ONLY

    __data: APIKeyDataType = {}

    @classmethod
    def setApiKeys(cls, data_list):
        for data in data_list:
            key = base64.b64encode(data.key.bytes).decode()
            cls.__data[key] = {
                'description': data.description,
                'role': data.role,
                'enabled': data.enabled,
            }

    @classmethod
    def get(cls, key) -> APIKeyDataType:
        return cls.__data[key]

    @classmethod
    def isValidKey(cls, key):
        try:
            return cls.get(key)['enabled']
        except:
            return False

    @classmethod
    def dict(cls):
        return cls.__data
