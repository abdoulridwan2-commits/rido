from django.contrib import admin

from .models import Utilisateur


@admin.register(Utilisateur)
class UtilisateurAdmin(admin.ModelAdmin):
    list_display = ("telephone", "nom_complet", "ville", "profil", "date_inscription")
    search_fields = ("telephone", "nom_complet")
    list_filter = ("profil",)