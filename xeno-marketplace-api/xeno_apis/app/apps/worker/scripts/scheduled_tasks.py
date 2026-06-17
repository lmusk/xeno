from apps.worker.services.task import TaskService


def run(*args):
    TaskService.put(args[0])
