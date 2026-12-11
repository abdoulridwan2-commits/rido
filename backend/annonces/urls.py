from django.urls import path
from rest_framework.routers import SimpleRouter

from .views import (
    AnnonceViewSet,
    CategoriesView,
    MesAnnoncesView,
    MesFavorisView,
    ProfilsView,
    UnitesView,
    VendeurView,
)

router = SimpleRouter(trailing_slash=False)
router.register("annonces", AnnonceViewSet, basename="annonce")

urlpatterns = [
    path("categories", CategoriesView.as_view()),
    path("unites", UnitesView.as_view()),
    path("profils", ProfilsView.as_view()),
    path("moi/annonces", MesAnnoncesView.as_view()),
    path("moi/favoris", MesFavorisView.as_view()),
    path("vendeurs/<int:pk>", VendeurView.as_view()),
] + router.urls