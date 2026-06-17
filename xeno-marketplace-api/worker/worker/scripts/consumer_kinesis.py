import django
import json

def run(*args):
    print("Receive: ", args[0])
    print("stream name: ", args[1])
    y = json.loads(args[0])
    print(y["msg"])