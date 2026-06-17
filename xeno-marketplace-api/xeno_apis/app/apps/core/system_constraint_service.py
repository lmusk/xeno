from apps.core.exceptions import XenoException
from apps.portal_api import models


class SystemConstraintService:
    def __new__(cls):
        raise NotImplementedError()

    @classmethod
    def __get_bool_value(cls, key):
        try:
            value = models.SystemConstraint.objects.get(key=key).value
            return bool(int(value))
        except:
            raise XenoException(
                'Please register the initial data. (manege.py loaddata system_constraint_initial)')

    @classmethod
    @property
    def token_withdrawal(cls):
        return cls.__get_bool_value(models.SystemConstraint.Key.TOKEN_WITHDRAWAL)

    @classmethod
    @property
    def nft_withdrawal(cls):
        return cls.__get_bool_value(models.SystemConstraint.Key.NFT_WITHDRAWAL)

    @classmethod
    @property
    def marketplace(cls):
        return cls.__get_bool_value(models.SystemConstraint.Key.MAKETPLACE)

    @classmethod
    @property
    def token_approval_mode(cls):
        return cls.__get_bool_value(models.SystemConstraint.Key.TOKEN_APPROVAL_MODE)
