from rest_framework.views import exception_handler
from rest_framework.exceptions import ValidationError
from apps.core.exceptions import XenoException
from rest_framework import status
from rest_framework.response import Response
from rest_framework.exceptions import APIException
from django.http import Http404


def api_exception_handler(exc, context):
    response = exception_handler(exc, context)

    data = {
        'errors': []
    }

    if isinstance(exc, ValidationError):
        if isinstance(exc, list):
            for error in exc.detail:
                if isinstance(error, dict):
                    for key in error.keys():
                        for detail in error[key]:
                            data['errors'].append({
                                'error_code': detail.code,
                                'error_message': f'{key}: {detail}',
                            })
                elif isinstance(error, tuple):
                    data['errors'].append({
                        'error_code': 'ERROR',
                        'error_message': str(error),
                    })
        else:
            if isinstance(exc.detail, dict):
                for key in exc.detail.keys():
                    for detail in exc.detail[key]:
                        data['errors'].append({
                            'error_code': detail.code,
                            'error_message': f'{key}: {detail}',
                        })
            elif isinstance(exc, tuple):
                data['errors'].append({
                    'error_code': 'ERROR',
                    'error_message': str(exc),
                })
    elif isinstance(exc, XenoException):
        data['errors'].append({
            'error_code': exc.code,
            'error_message': exc.detail,
        })
        response = Response(status=status.HTTP_400_BAD_REQUEST)
    elif isinstance(exc, APIException):
        data['errors'].append({
            'error_code': exc.detail.code,
            'error_message': exc.detail
        })
    elif isinstance(exc, Http404):
        data['errors'].append({
            'error_code': 'ERROR',
            'error_message': 'Not found.'
        })
        response = Response(status=status.HTTP_404_NOT_FOUND)
    else:
        data['errors'].append({
            'error_code': 'INTERNAL_SERVER_ERROR',
            'error_message': str(exc),
        })
        response = Response(status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    if response is not None:
        response.data = data

    return response
