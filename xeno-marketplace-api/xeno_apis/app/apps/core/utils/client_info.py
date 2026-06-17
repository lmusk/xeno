from rest_framework.request import Request


def get_client_ip_address(request: Request):
    forwarded_addresses = request.META.get('HTTP_X_FORWARDED_FOR')
    if forwarded_addresses:
        return forwarded_addresses.split(',')[0]
    else:
        return request.META.get('REMOTE_ADDR')
