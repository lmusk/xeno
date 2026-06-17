"""back URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.conf.urls import include
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from rest_framework import routers
from . import views


schema_view = get_schema_view(
   openapi.Info(
      title="Snippets API",
      default_version='v1',
      description="Test description",
      terms_of_service="https://www.google.com/policies/terms/",
      contact=openapi.Contact(email="contact@snippets.local"),
      license=openapi.License(name="BSD License"),
   ),
   public=True,
   permission_classes=[permissions.AllowAny],
)

app_name = 'portal_api'

urlpatterns = [
    path('users/auth/signup/email_verification', views.UserAuthSignupEmailVerificationAPIView.as_view()),
    path('users/auth/signup/email', views.UserAuthSignupEmailAPIView.as_view()),
    path('users/auth/email_verification', views.UserAuthEmailVerificationAPIView.as_view()),
    path('users/auth/login/email', views.UserAuthLoginEmailAPIView.as_view()),
    path('users/auth/wallet_address_verification', views.UserAuthWalletAddressVerificationAPIView.as_view()),
    path('users/auth/login/wallet_address', views.UserAuthLoginWalletAddressAPIView.as_view()),
    path('users/auth/logout', views.UserAuthLogoutAPIView.as_view()),
    path('users/me/email_verification', views.UserMeEmailVerificationAPIView.as_view()),
    path('users/me/email', views.UserMeEmailAPIView.as_view()),
    path('users/me/wallet_address_verification', views.UserMeWalletAddressVerificationAPIView.as_view()),
    path('users/me/wallet_address', views.UserMeWalletAddressAPIView.as_view()),
    path('users/me', views.UserMeAPIView.as_view()),
    path('users/system/configs', views.SystemSettingAPIView.as_view()),  # Deprecated
    path('users/nfts', views.UserMargedNFTAPIView.as_view()),
    path('users/nfts/quantities', views.UserNFTQuantitiesAPIView.as_view()),
    path('users/nfts/withdraw', views.UserNFTWithdrawDeprecatedAPIView.as_view()),  # Deprecated
    path('users/nfts/<int:pk>/withdraw', views.UserNFTWithdrawAPIView.as_view()),
    path('users/nfts/transactions', views.UserNFTTransactionAPIView.as_view()),
    path('users/nfts/sale_purchase_histories', views.UserNFTPurchaseHistoryAPIView.as_view()),
    path('users/nfts/<int:pk>', views.UserNFTDetailAPIView.as_view()),
    path('users/nfts/openbox', views.UserNFTBoxOpenAPIView.as_view()),
    # ユーザ保有のトークン関連
    path('users/tokens', views.UserTokenAPIView.as_view()),
    path('users/token/expirations', views.UserTokenExpirationAPIView.as_view()),

    path('users/markets/transactions', views.UserMarketTransactionAPIView.as_view()),
    path('users/tokens/transactions', views.UserTokenTransactionAPIView.as_view()),
    # path('users/tokens/<int:pk>/withdraw', views.UserTokenWithdrawAPIView.as_view()),
    path('users/tokens/withdraw', views.UserTokenWithdrawAPIView.as_view()),  # Deprecated
    path('users/tokens/use', views.UserTokenUseAPIView.as_view()),
    path('users/game_entry', views.UserGameEntryAPIView.as_view()),
    path('system/configs', views.PortalSettingAPIView.as_view()),
    path('nfts/nft_types', views.NFTTypesAPIView.as_view()),
    path('nfts/<int:pk>', views.NFTDetailAPIView.as_view()),   # 廃止予定
    path('nfts', views.NFTInfoByTokenIdAPIView.as_view()),
    path('markets/nfts', views.MarketNFTListAPIView.as_view()),
    path('markets/nfts/characters', views.MarketNFTCharacterListAPIView.as_view()),
    path('markets/nfts/characters/special_skills', views.MarketNFTCharacterSpecialSkillAPIView.as_view()),
    path('markets/nfts/characters/passive_skills', views.MarketNFTCharacterPassiveSkillAPIView.as_view()),
    path('markets/nfts/weapons', views.MarketNFTWeaponListAPIView.as_view()),
    path('markets/nfts/weapons/skills', views.MarketNFTWeaponSkillAPIView.as_view()),
    path('markets/nfts/charms', views.MarketNFTCharmListAPIView.as_view()),
    path('markets/nfts/charms/series', views.MarketNFTCharmSetAPIView.as_view()),
    path('markets/nfts/arts', views.MarketNFTArtListAPIView.as_view()),
    path('markets/nfts/<int:pk>/sell', views.MarketNFTSellAPIView.as_view()),
    path('markets/nfts/<int:pk>/buy', views.MarketNFTBuyAPIView.as_view()),
    path('markets/nfts/<int:pk>', views.MarketNFTDetailAPIView.as_view()),

    # フロア価格返却
    path('markets/nfts/floor/price', views.MarketNftFloorPriceView.as_view()),

    # パックセール関連
    path('markets/nfts/package/purchase', views.MarketNftPackagePurchaseAPIView.as_view()),
    path('markets/nfts/package/price', views.MarketNftPackagePriceAPIView.as_view()),
    path('markets/nfts/package/simulation', views.MarketNftPackageSimulationAPIView.as_view()),
    path('markets/nfts/package/balance', views.MarketNftPackageContentBalanceAPIView.as_view()),
    path('markets/nfts/package/ranking', views.MarketNftPackagePurchaseRankingAPIView.as_view()),
    path('markets/nfts/package/active_sale', views.MarketNftPackageActiveSaleAPIView.as_view()),

    # チケット関連
    path('markets/nfts/ticket/use', views.MarketNftTicketUseAPIView.as_view()),
    path('markets/nfts/ticket/balance', views.MarketNftTicketBalanceAPIView.as_view()),

    # ゲーム情報
    path('game/ranking', views.GameRankingAPIView.as_view()),

    path('payments/payment', views.PaymentPaymentAPIView.as_view()),
    path('payments/3ds_callback/<str:id>', views.Payment3DSCallbackAPIView.as_view(), name='3ds_callback'),
    path('payments/cards/<str:card_id>', views.PaymentCardDetailAPIView.as_view()),
    path('payments/cards', views.PaymentCardAPIView.as_view()),
    path('currency_exchange_rate', views.SystemCurrencyExchangeRateAPIView.as_view()),  # Deprecated
    path('system/settings', views.SystemSettingAPIView.as_view()),
    path('system/currency_exchange_rate', views.SystemCurrencyExchangeRateAPIView.as_view()),
    
    # ESW セール対応
    path('esw/markets/nfts/ticket/use', views.ESWMarketNFTTicketUseAPIView.as_view()),
    path('esw/markets/nfts/package/purchase', views.ESWMarketNFTPackagePurchaseAPIView.as_view()),
    path('esw/markets/nfts/package/price', views.ESWMarketNFTPackagePriceAPIView.as_view()),
    path('esw/markets/nfts/package/simulation', views.ESWMarketNFTPackageSimulationAPIView.as_view()),
    path('esw/markets/nfts/package/balance', views.ESWMarketNFTPackageContentBalanceAPIView.as_view()),
    path('esw/markets/nfts/package/balance/single', views.ESWMarketNFTPackageContentBalanceSingleAPIView.as_view()),
    path('esw/markets/nfts/package/active_sale', views.ESWMarketNFTPackageActiveSaleAPIView.as_view()),
    path('esw/users/nfts', views.ESWUserNFTListAPIView.as_view()),
    path('esw/users/ticket/balance', views.ESWUserTicketBalanceAPIView.as_view()),
]
