import django
import json
import platform
from django.conf import settings

def run():
    response_data = {}
    response_data['django_version'] = django.get_version()
    response_data['python_version'] = platform.python_version()
    print(json.dumps(response_data))