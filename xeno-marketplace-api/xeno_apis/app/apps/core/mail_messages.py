from django.utils.translation import gettext as _, activate


def get_game_api_register_messages(language: str = 'en', **kwargs):
    activate(language)

    title = _('[Project XENO]Create a new account')

    message = '\n'.join([
        _('Thank you for using PROJECT XENO.'),
        _('Please enter the following authorization code directly into the screen to complete the registration process.'),
        '',
        '',
        _('[Verification Code]'),
        kwargs.get('verification_code'),
        '',
        _('Please fill out the information for registration within %(minutes)s minutes before expiring the verification code.') % {
            'minutes': kwargs.get('minutes')},
        '',
        _('If you do not recognize this email, please delete it.'),
        '',
        _('[Contact]'),
        _('Customer Center'),
        'https://market.project-xeno.com/contact-us',
    ])

    return (title, message)


def get_email_login_messages(language: str = 'en', **kwargs):
    activate(language)

    title = _('XENO login auth code')

    message = '\n'.join([
        _('Please enter the auth code to login.'),
        '',
        _('Auth code') + ':',
        kwargs.get('verification_code'),
        '',
        _('Expires at') + ':',
        kwargs.get('expires_at'),
    ])

    return (title, message)


def get_game_api_linkage_messages(language: str = 'en', **kwargs):
    activate(language)

    title = _('[Project XENO]Link date Verification Code')

    message = '\n'.join([
        _('Thank you for using PROJECT XENO.'),
        _('Please enter the following authorization code directly into the screen to complete the registration process.'),
        '',
        '',
        _('[Verification Code]'),
        kwargs.get('verification_code'),
        '',
        _('Please fill out the information for registration within %(minutes)s minutes before expiring the verification code.') % {
            'minutes': kwargs.get('minutes')},
        '',
        _('If you do not recognize this email, please delete it.'),
        '',
        _('[Contact]'),
        _('Customer Center'),
        'https://market.project-xeno.com/contact-us',
    ])

    return (title, message)


def get_email_linkage_request_messages(language: str = 'en', **kwargs):
    return get_game_api_linkage_messages(language, **kwargs)


def get_verification_code_for_email_update_messages(language: str = 'en', **kwargs):
    activate(language)

    title = _('XENO Update E-mail auth code')

    message = '\n'.join([
        _('Please enter the auth code to update your email address.'),
        '',
        _('Auth code') + ':',
        kwargs.get('verification_code'),
        '',
        _('Expires at') + ':',
        kwargs.get('expires_at'),
    ])

    return (title, message)
