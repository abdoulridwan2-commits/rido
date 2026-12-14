from django.core import serializers
from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, status
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.viewsets import ModelViewSet
from drf_spectacular.utils import extend_schema
from rest_framework import serializers

from comptes.models import Profil, Utilisateur

from .filters import AnnonceFilter
from .models import Annonce, Categorie, Favori, PhotoAnnonce, Unite
from .permissions import EstProprietaire, PeutPublier
from .serializers import (
    DetailAnnonceSerializer,
    EcritureAnnonceSerializer,
    ListeAnnonceSerializer,
    PhotoSerializer,
    VendeurSerializer,
)

NOMBRE_MAX_PHOTOS = 5


class AnnonceViewSet(ModelViewSet):
    queryset = Annonce.objects.select_related("vendeur").prefetch_related("photos")
    filterset_class = AnnonceFilter
    http_method_names = ["get", "post", "patch", "delete", "head", "options"]

    def get_serializer_class(self):
        if self.action == "list":
            return ListeAnnonceSerializer
        if self.action == "retrieve":
            return DetailAnnonceSerializer
        return EcritureAnnonceSerializer

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            classes = [permissions.AllowAny]
        elif self.action == "create":
            classes = [PeutPublier]
        elif self.action in (
            "partial_update", "destroy", "ajouter_photo", "supprimer_photo",
        ):
            classes = [permissions.IsAuthenticated, EstProprietaire]
        else:  # contact, favori
            classes = [permissions.IsAuthenticated]
        return [classe() for classe in classes]

    def _detail(self, annonce):
        return DetailAnnonceSerializer(
            annonce, context=self.get_serializer_context()
        ).data

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        annonce = serializer.save(vendeur=request.user)
        return Response(self._detail(annonce), status=status.HTTP_201_CREATED)

    def partial_update(self, request, *args, **kwargs):
        annonce = self.get_object()
        serializer = self.get_serializer(annonce, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        annonce = serializer.save()
        return Response(self._detail(annonce))

    @action(detail=True, methods=["get"], url_path="contact")
    def contact(self, request, pk=None):
        annonce = self.get_object()
        return Response({"telephone": annonce.vendeur.telephone})

    @action(
        detail=True, methods=["post"], url_path="photos",
        parser_classes=[MultiPartParser, FormParser],
    )

    @extend_schema(
        request={"multipart/form-data": PhotoSerializer},
        responses={201: PhotoSerializer},
        summary="Ajouter une photo à l'annonce",
    )
    def ajouter_photo(self, request, pk=None):
        annonce = self.get_object()
        if annonce.photos.count() >= NOMBRE_MAX_PHOTOS:
            return Response(
                {"detail": f"Maximum {NOMBRE_MAX_PHOTOS} photos par annonce."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer = PhotoSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        serializer.save(annonce=annonce)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["delete"], url_path=r"photos/(?P<photo_id>\d+)")
    def supprimer_photo(self, request, pk=None, photo_id=None):
        annonce = self.get_object()
        photo = get_object_or_404(PhotoAnnonce, pk=photo_id, annonce=annonce)
        photo.image.delete(save=False)
        photo.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=True, methods=["post", "delete"], url_path="favori")
    def favori(self, request, pk=None):
        annonce = self.get_object()
        if request.method == "POST":
            Favori.objects.get_or_create(utilisateur=request.user, annonce=annonce)
            return Response({"est_favori": True}, status=status.HTTP_201_CREATED)
        Favori.objects.filter(utilisateur=request.user, annonce=annonce).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MesAnnoncesView(generics.ListAPIView):
    serializer_class = ListeAnnonceSerializer

    def get_queryset(self):
        return (
            Annonce.objects.filter(vendeur=self.request.user)
            .select_related("vendeur")
            .prefetch_related("photos")
        )


class MesFavorisView(generics.ListAPIView):
    serializer_class = ListeAnnonceSerializer

    def get_queryset(self):
        return (
            Annonce.objects.filter(favoris__utilisateur=self.request.user)
            .select_related("vendeur")
            .prefetch_related("photos")
            .order_by("-favoris__date_ajout")
        )


class VendeurView(generics.RetrieveAPIView):
    permission_classes = [permissions.AllowAny]
    serializer_class = VendeurSerializer
    queryset = Utilisateur.objects.all()


class CategoriesView(APIView):
    permission_classes = [permissions.AllowAny]

    @extend_schema(
        responses={200: None},
        summary="Obtenir les catégories",
    )
    def get(self, request):
        return Response([{"code": c, "nom": n} for c, n in Categorie.choices])

class CodeNomSerializer(serializers.Serializer):
    code = serializers.CharField()
    nom = serializers.CharField(required=False)
    libelle = serializers.CharField(required=False)


class UnitesView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        return Response([{"code": c, "libelle": n} for c, n in Unite.choices])


class ProfilsView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        return Response([{"code": c, "libelle": n} for c, n in Profil.choices])