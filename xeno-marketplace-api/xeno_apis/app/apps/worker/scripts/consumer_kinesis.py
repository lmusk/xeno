from apps.worker.services.blockchain import BlockchainUseCaseService


def run(*args):
    BlockchainUseCaseService.event(args[0], args[1])
