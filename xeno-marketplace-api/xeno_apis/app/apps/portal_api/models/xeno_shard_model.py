from django.db import models


class XenoShardManager(models.Manager):
    def get_shard(self, game_user_id: int):
        shard_number = game_user_id % 8
        return f'xeno_shard_%02d' % (shard_number if shard_number > 0 else 8)

    def using(self, game_user_id: str | int):
        if type(game_user_id) is str:
            game_user_id = int(game_user_id)
        return super().using(self.get_shard(game_user_id))


class XenoShardModel(models.Model):
    class Meta:
        abstract = True

    objects = XenoShardManager()
