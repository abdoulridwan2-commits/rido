from drf_spectacular.utils import extend_schema
from django.contrib.auth import authenticate
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import (
    ConnexionSerializer,
    InscriptionSerializer,
    MoiSerializer,
    UtilisateurSerializer,
)


def reponse_avec_jetons(utilisateur, code):
    refresh = RefreshToken.for_user(utilisateur)
    return Response(
        {
            "utilisateur": UtilisateurSerializer(utilisateur).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        },
        status=code,
    )


class InscriptionView(APIView):
    permission_classes = [permissions.AllowAny]

    @extend_schema(
        request=InscriptionSerializer,
        responses={201: None},
        summary="Créer un compte",
    )
    def post(self, request):
        serializer = InscriptionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        utilisateur = serializer.save()
        return reponse_avec_jetons(utilisateur, status.HTTP_201_CREATED)


class ConnexionView(APIView):
    permission_classes = [permissions.AllowAny]

    @extend_schema(
        request=ConnexionSerializer,
        responses={200: None},
        summary="Se connecter",
    )

    def post(self, request):
        serializer = ConnexionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        utilisateur = authenticate(
            request,
            username=serializer.validated_data["telephone"],
            password=serializer.validated_data["mot_de_passe"],
        )
        if utilisateur is None:
            return Response(
                {"detail": "Téléphone ou mot de passe incorrect."},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        return reponse_avec_jetons(utilisateur, status.HTTP_200_OK)


class MoiView(generics.RetrieveUpdateAPIView):
    serializer_class = MoiSerializer
    http_method_names = ["get", "patch", "head", "options"]

    def get_object(self):
        return self.request.user