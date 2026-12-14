from django.urls import path
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.views import TokenRefreshView

from .views import ConnexionView, InscriptionView, MoiView


class RafraichirView(TokenRefreshView):
    permission_classes = [AllowAny]


urlpatterns = [
    path("auth/inscription", InscriptionView.as_view()),
    path("auth/connexion", ConnexionView.as_view()),
    path("auth/rafraichir", RafraichirView.as_view()),
    path("moi", MoiView.as_view()),
]