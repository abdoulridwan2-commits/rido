from django.db.models import Q
from django_filters import rest_framework as filters

from .models import Annonce


class AnnonceFilter(filters.FilterSet):
    q = filters.CharFilter(method="filtrer_q")
    lieu = filters.CharFilter(field_name="lieu", lookup_expr="icontains")
    prix_min = filters.NumberFilter(field_name="prix", lookup_expr="gte")
    prix_max = filters.NumberFilter(field_name="prix", lookup_expr="lte")
    type_vendeur = filters.CharFilter(method="filtrer_type_vendeur")
    vendeur = filters.NumberFilter(field_name="vendeur_id")
    tri = filters.CharFilter(method="filtrer_tri")

    class Meta:
        model = Annonce
        fields = ["categorie", "statut", "a_la_une"]

    def filtrer_q(self, queryset, name, valeur):
        return queryset.filter(
            Q(titre__icontains=valeur) | Q(description__icontains=valeur)
        )

    def filtrer_type_vendeur(self, queryset, name, valeur):
        profils = [p.strip() for p in valeur.split(",") if p.strip()]
        return queryset.filter(vendeur__profil__in=profils)

    def filtrer_tri(self, queryset, name, valeur):
        ordres = {
            "recent": "-date_creation",
            "prix_asc": "prix",
            "prix_desc": "-prix",
        }
        return queryset.order_by(ordres.get(valeur, "-date_creation"))