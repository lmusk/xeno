from django.urls import path, re_path
from apps.game_api import views

urlpatterns = [
    path('users/temp-user', views.UserTempUserAPIView.as_view()),
    path('users/register', views.UserRegisterAPIView.as_view()),
    path('users/nfts', views.UserNFTAPIView.as_view()),
    path('users/nfts/burn', views.UserNFTBurnAPIView.as_view()),
    path('users/nfts/<int:pk>/close', views.UserNFTCloseAPIView.as_view()),
    path('users/nfts/arweave-deploy', views.UserNFTArweaveDeplopyAPIView.as_view()),
    path('users/email/verification-token', views.UserEmailVerificationTokenAPIView.as_view()),
    path('users/linkage', views.UserLinkageAPIView.as_view()),
    path('users/tokens', views.UserTokenAPIView.as_view()),
    path('users/tokens/earn', views.UserTokenEarnAPIView.as_view()),
    path('users/tokens/use', views.UserTokenUseAPIView.as_view()),
    re_path(r'^users/nfts/(?P<lock_unlock>lock|unlock)$', views.UserNFTLockUnlockAPIView.as_view()),
]
