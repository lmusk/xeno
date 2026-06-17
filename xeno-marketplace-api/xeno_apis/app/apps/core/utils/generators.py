import string
import random
import re


def make_safe_uppercase_token(length=6):
    return ''.join(random.sample(re.sub('[IO]', '', string.ascii_uppercase), length))
