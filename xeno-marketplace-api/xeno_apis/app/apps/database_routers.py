class DatabaseRouter(object):
    def db_for_read(self, model, **hints):
        if model is None:
            return None
        if model.__name__.startswith('XenoMaster_'):
            return 'xeno_master'
        elif model.__name__.startswith('XenoNFT_'):
            return 'xeno_nft'
        elif model.__name__.startswith('XenoInitialSale_'):
            return 'xeno_initial_sale'
        return None

    def db_for_write(self, model, **hints):
        if model is None:
            return None
        if model.__name__.startswith('XenoMaster_'):
            return False
        elif model.__name__.startswith('XenoNFT_'):
            return False
        elif model.__name__.startswith('XenoInitialSale_'):
            return False
        return None

    def allow_relation(self, obj1, obj2, **hints):
        return None

    def allow_migrate(self, db, app_label, model=None, **hints):
        if model is None:
            return None
        if model.__name__.startswith('XenoMaster_'):
            return False
        elif model.__name__.startswith('XenoNFT_'):
            return False
        elif model.__name__.startswith('XenoInitialSale_'):
            return False
        return None
